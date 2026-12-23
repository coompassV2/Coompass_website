
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { isConsentStoreConfigured, parseConsentWrite, recordConsentEvidence } from "./api/lib/consentEvidence";

function consentEvidencePlugin(): Plugin {
  const handle = async (req: { method?: string; url?: string; on: Function }, res: { statusCode: number; setHeader: Function; end: Function }, next: () => void) => {
    if (!req.url?.startsWith("/api/consent")) {
      next();
      return;
    }
    if (req.method !== "POST") {
      res.statusCode = 405;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify({ ok: false, error: "method_not_allowed" }));
      return;
    }
    if (!isConsentStoreConfigured()) {
      res.statusCode = 503;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify({ ok: false, error: "store_unavailable" }));
      return;
    }
    const chunks: Buffer[] = [];
    for await (const chunk of req as AsyncIterable<Buffer>) {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    }
    let payload: unknown = null;
    try {
      payload = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } catch {
      res.statusCode = 400;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify({ ok: false, error: "invalid_json" }));
      return;
    }
    const input = parseConsentWrite(payload);
    if (!input) {
      res.statusCode = 400;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify({ ok: false, error: "invalid_consent" }));
      return;
    }
    try {
      const record = await recordConsentEvidence(input);
      res.statusCode = 200;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.setHeader("Cache-Control", "no-store");
      res.end(
        JSON.stringify({
          ok: true,
          consentId: record.consentId,
          recordedAt: record.recordedAt,
          policyVersion: record.policyVersion,
        }),
      );
    } catch {
      res.statusCode = 503;
      res.setHeader("Content-Type", "application/json; charset=utf-8");
      res.end(JSON.stringify({ ok: false, error: "store_unavailable" }));
    }
  };

  return {
    name: "consent-evidence",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        void handle(req, res, next);
      });
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        void handle(req, res, next);
      });
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  define: {
    "import.meta.env.VITE_VERCEL_ENV": JSON.stringify(process.env.VERCEL_ENV ?? ""),
  },
  server: {
    host: true, // Allow connections from all network interfaces
    port: 8081,
    strictPort: true, // Keep standalone app on its own fixed port
    proxy: {
      "/api": {
        target: "http://localhost:3001",
        bypass(req) {
          if (req.url?.startsWith("/api/consent")) return req.url;
        },
        changeOrigin: true,
        timeout: 60000, // 60s for file uploads (mission image up to 5MB)
        configure: (proxy) => {
          proxy.on("error", (err, _req, _res) => {
            console.error("[Vite proxy] API error:", err.message);
          });
          proxy.on("proxyReq", (proxyReq, req) => {
            if (req.method === "POST" && req.url?.includes("/api/uploads/")) {
              proxyReq.setTimeout(60000);
            }
          });
        },
      },
    },
  },
  plugins: [
    react(),
    consentEvidencePlugin(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  ssr: {
    noExternal: ["react-helmet-async", "react-router-dom", "react-router"],
  },
}));
