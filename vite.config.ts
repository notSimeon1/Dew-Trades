// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, cloudflare (build-only),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... } }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { mcpPlugin } from "@lovable.dev/mcp-js/stacks/tanstack/vite";

function rolldownCompatPlugin(): import("vite").Plugin {
  return {
    name: "rolldown-to-rollup-compat",
    configResolved(config) {
      for (const env of Object.values(config.environments || {})) {
        if (env.build?.rolldownOptions?.input && !env.build?.rollupOptions?.input) {
          env.build.rollupOptions.input = env.build.rolldownOptions.input;
        }
      }
    },
  };
}

function disableHmrReloadPlugin(): import("vite").Plugin {
  return {
    name: "disable-hmr-client-reload",
    apply: "serve",
    enforce: "post",
    transform(code, id) {
      if (!id.replace(/\\/g, "/").endsWith("vite/dist/client/client.mjs")) {
        return null;
      }
      return code
        .replace(
          "transport.connect(createHMRHandler(handleMessage));",
          "/* HMR WebSocket disabled in iframe preview */",
        )
        .replaceAll("location.reload()", "/* auto-reload disabled */ void 0");
    },
  };
}

// Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
// @cloudflare/vite-plugin builds from this — wrangler.jsonc main alone is insufficient.
export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
  vite: {
    server: {
      hmr: false,
      watch: {
        ignored: ["**/.tanstack/**", "**/.workspace/**", "**/.agents/**", "**/.claude/**"],
      },
    },
    plugins: [mcpPlugin(), rolldownCompatPlugin(), disableHmrReloadPlugin()],
  },
});
