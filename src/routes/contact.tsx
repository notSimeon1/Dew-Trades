import { createFileRoute } from "@tanstack/react-router";
import { ContactSupportContent } from "@/routes/support";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact Us — DewTrades" },
      {
        name: "description",
        content:
          "Contact DewTrades (operated by Dew Corp, Illinois, USA) at support@dewtrades.com or +1 954 230 0011. Verify official channels and support hours.",
      },
      { property: "og:title", content: "Contact Us — DewTrades" },
      { property: "og:type", content: "website" },
    ],
  }),
});

function ContactPage() {
  return <ContactSupportContent />;
}
