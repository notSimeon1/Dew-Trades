import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth-context";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ShieldCheck,
  Loader as Loader2,
  CloudUpload as UploadCloud,
  CircleCheck as CheckCircle2,
  Circle as XCircle,
  Clock,
} from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";

export const Route = createFileRoute("/_authenticated/kyc")({
  component: KycPage,
});

function KycPage() {
  const { user } = useAuth();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [dob, setDob] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [docType, setDocType] = useState("passport");
  const [frontFile, setFrontFile] = useState<File | null>(null);
  const [backFile, setBackFile] = useState<File | null>(null);
  const [selfieFile, setSelfieFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const prefilledRef = useRef(false);

  const { data: profile, refetch: refetchProfile } = useQuery({
    queryKey: ["profile_kyc", user?.id],
    queryFn: async () => {
      const { data } = await supabase
        .from("profiles")
        .select("kyc_status, full_name")
        .eq("id", user!.id)
        .maybeSingle();
      return data;
    },
    enabled: !!user,
  });

  useEffect(() => {
    if (prefilledRef.current) return;
    if (!profile && !user) return;
    const rawName = (profile?.full_name || "").trim();
    if (rawName) {
      const parts = rawName.split(/\s+/);
      if (!firstName && parts[0]) setFirstName(parts[0]);
      if (!lastName && parts.length > 1) setLastName(parts.slice(1).join(" "));
    }
    const rawCountry = (user?.user_metadata as any)?.country || "";
    if (rawCountry && !country) {
      setCountry(String(rawCountry));
    }
    if (profile) {
      prefilledRef.current = true;
    }
  }, [profile, user, firstName, lastName, country]);

  const { data: submissions, refetch } = useQuery({
    queryKey: ["my_kyc", user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("kyc_submissions")
        .select("*")
        .eq("user_id", user!.id)
        .order("submitted_at", { ascending: false });
      if (error) {
        console.error("[kyc] fetch submissions failed:", error.message);
        return [];
      }
      return data ?? [];
    },
    enabled: !!user,
  });

  const uploadKycFile = async (f: File, kind: "front" | "back" | "selfie"): Promise<string> => {
    const ext = f.name.split(".").pop()?.toLowerCase() ?? "bin";
    const safeExt = /^[a-z0-9]{1,8}$/.test(ext) ? ext : "bin";
    const unique = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const path = `${user!.id}/${kind}-${unique}.${safeExt}`;
    const { error: upErr } = await supabase.storage.from("kyc-documents").upload(path, f, {
      upsert: true,
      contentType: f.type || undefined,
    });
    if (upErr) throw upErr;
    return path;
  };

  const submit = async () => {
    if (!firstName.trim()) return toast.error("First name is required");
    if (!lastName.trim()) return toast.error("Last name is required");
    if (!dob.trim()) return toast.error("Date of birth is required");
    if (!address.trim()) return toast.error("Street address is required");
    if (!city.trim()) return toast.error("City is required");
    if (!country.trim()) return toast.error("Country is required");
    if (!frontFile) return toast.error("Upload the front of your ID document");
    if (!selfieFile) return toast.error("Upload a clear selfie photo");

    const maxBytes = 8 * 1024 * 1024;
    if (frontFile.size > maxBytes) return toast.error("ID front file must be under 8MB");
    if (backFile && backFile.size > maxBytes) return toast.error("ID back file must be under 8MB");
    if (selfieFile.size > maxBytes) return toast.error("Selfie file must be under 8MB");

    setBusy(true);
    try {
      const [frontPath, selfiePath, backPath] = await Promise.all([
        uploadKycFile(frontFile, "front"),
        uploadKycFile(selfieFile, "selfie"),
        backFile ? uploadKycFile(backFile, "back") : Promise.resolve(null),
      ]);

      const { error } = await supabase.from("kyc_submissions").insert({
        user_id: user!.id,
        first_name: firstName.trim(),
        last_name: lastName.trim(),
        date_of_birth: dob.trim(),
        address: address.trim(),
        city: city.trim(),
        country: country.trim(),
        document_type: docType,
        document_front_url: frontPath,
        document_back_url: backPath,
        selfie_url: selfiePath,
        status: "pending",
      });
      if (error) throw error;

      // Update profile kyc_status directly (submit_kyc_pending RPC is not deployed on this DB)
      const { error: profErr } = await supabase
        .from("profiles")
        .update({ kyc_status: "pending", updated_at: new Date().toISOString() })
        .eq("id", user!.id)
        .in("kyc_status", ["none", "rejected"]);
      if (profErr) {
        console.warn("[kyc] profile status update warning:", profErr.message);
      }

      toast.success("KYC submitted — under review");
      setFrontFile(null);
      setBackFile(null);
      setSelfieFile(null);
      setDob("");
      setAddress("");
      setCity("");
      refetch();
      refetchProfile();
    } catch (err: any) {
      toast.error(err?.message ?? "Submission failed");
    } finally {
      setBusy(false);
    }
  };

  const status = profile?.kyc_status ?? "none";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="mx-auto max-w-3xl space-y-6"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-hero shadow-glow">
          <ShieldCheck className="h-5 w-5 text-primary-foreground" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Identity verification</h1>
          <p className="text-sm text-muted-foreground">
            Required before you can withdraw funds. Approved within 24h.
          </p>
        </div>
      </div>

      <Card className="p-4 flex items-center justify-between">
        <span className="text-sm">Current status</span>
        <StatusBadge status={status} />
      </Card>

      {status === "approved" ? (
        <Card className="p-6 bg-success/10 border-success/40">
          <p className="font-semibold text-success">Verified ✓ Withdrawals unlocked.</p>
        </Card>
      ) : (
        <Card className="p-6 space-y-4 bg-morph">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="kyc-first-name">First name</Label>
              <Input
                id="kyc-first-name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                maxLength={60}
                placeholder="Adam"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="kyc-last-name">Last name</Label>
              <Input
                id="kyc-last-name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                maxLength={60}
                placeholder="Miller"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="kyc-dob">Date of birth</Label>
              <Input
                id="kyc-dob"
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label>Document type</Label>
              <Select value={docType} onValueChange={setDocType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="passport">Passport</SelectItem>
                  <SelectItem value="national_id">National ID</SelectItem>
                  <SelectItem value="driver_license">Driver license</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="kyc-address">Street address</Label>
              <Input
                id="kyc-address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                maxLength={180}
                placeholder="123 Main St"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="kyc-city">City</Label>
              <Input
                id="kyc-city"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                maxLength={80}
                placeholder="Chicago"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="kyc-country">Country</Label>
              <Input
                id="kyc-country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                maxLength={60}
                placeholder="United States"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label>
                ID document front <span className="text-destructive">*</span>
              </Label>
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-border bg-surface px-4 py-5 hover:border-primary transition-colors">
                <UploadCloud className="h-5 w-5 shrink-0 text-primary" />
                <span className="text-xs sm:text-sm truncate">
                  {frontFile ? frontFile.name : "Upload front (image/PDF, max 8MB)"}
                </span>
                <input
                  type="file"
                  accept="image/*,application/pdf"
                  hidden
                  onChange={(e) => setFrontFile(e.target.files?.[0] ?? null)}
                />
              </label>
            </div>

            <div className="space-y-2">
              <Label>ID document back (optional)</Label>
              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-border bg-surface px-4 py-5 hover:border-primary transition-colors">
                <UploadCloud className="h-5 w-5 shrink-0 text-primary" />
                <span className="text-xs sm:text-sm truncate">
                  {backFile ? backFile.name : "Upload back if applicable"}
                </span>
                <input
                  type="file"
                  accept="image/*,application/pdf"
                  hidden
                  onChange={(e) => setBackFile(e.target.files?.[0] ?? null)}
                />
              </label>
            </div>
          </div>

          <div className="space-y-2">
            <Label>
              Selfie photo <span className="text-destructive">*</span>
            </Label>
            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-border bg-surface px-4 py-5 hover:border-primary transition-colors">
              <UploadCloud className="h-5 w-5 shrink-0 text-primary" />
              <span className="text-xs sm:text-sm truncate">
                {selfieFile ? selfieFile.name : "Upload a clear selfie photo (image, max 8MB)"}
              </span>
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => setSelfieFile(e.target.files?.[0] ?? null)}
              />
            </label>
          </div>

          <Button onClick={submit} disabled={busy} className="w-full">
            {busy && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Submit for review
          </Button>
        </Card>
      )}

      <Card className="p-6">
        <h2 className="mb-3 text-lg font-semibold">Submission history</h2>
        {!submissions?.length ? (
          <p className="text-sm text-muted-foreground">No submissions yet.</p>
        ) : (
          <div className="space-y-2">
            {submissions.map((s) => {
              const displayName = `${s.first_name} ${s.last_name}`.trim();
              return (
                <div
                  key={s.id}
                  className="flex items-center justify-between rounded-lg border border-border bg-surface px-4 py-3 text-sm"
                >
                  <div>
                    <div className="font-medium">
                      {displayName} · {s.document_type}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {new Date(s.submitted_at).toLocaleString()}
                    </div>
                    {s.admin_notes && (
                      <div className="mt-1 text-xs text-muted-foreground">
                        Note: {s.admin_notes}
                      </div>
                    )}
                  </div>
                  <StatusBadge status={s.status} />
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </motion.div>
  );
}

function StatusBadge({ status }: { status: string }) {
  if (status === "approved")
    return (
      <Badge className="bg-success text-success-foreground">
        <CheckCircle2 className="mr-1 h-3 w-3" /> Approved
      </Badge>
    );
  if (status === "rejected")
    return (
      <Badge variant="destructive">
        <XCircle className="mr-1 h-3 w-3" /> Rejected
      </Badge>
    );
  if (status === "pending")
    return (
      <Badge variant="secondary">
        <Clock className="mr-1 h-3 w-3" /> Pending
      </Badge>
    );
  return <Badge variant="outline">Not submitted</Badge>;
}
