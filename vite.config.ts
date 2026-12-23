
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { handleConsentRequest } from "./api/lib/consentRequest";

function consentEvidencePlugin(): Plugin {
  const handle = async (
    req: { method?: string; url?: string; headers: Record<string, string | string[] | undefined> },
    res: { statusCode: number; setHeader: Function; end: Function },
    next: () => void,
  ) => {
    if (!req.url?.startsWith("/api/consent")) {
      next();
      return;
    }
    const chunks: Buffer[] = [];
    for await (const chunk of req as AsyncIterable<Buffer>) {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    }
    const headers = new Headers();
    for (const [key, value] of Object.entries(req.headers)) {
      if (typeof value === "string") headers.set(key, value);
    }
    const request = new Request(`http://127.0.0.1${req.url}`, {
      method: req.method,
      headers,
      body: req.method === "GET" || req.method === "HEAD" ? undefined : Buffer.concat(chunks),
    });
    const response = await handleConsentRequest(request);
    res.statusCode = response.status;
    response.headers.forEach((value, key) => {
      res.setHeader(key, value);
    });
    res.end(await response.text());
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
