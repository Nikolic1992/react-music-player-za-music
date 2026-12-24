import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import proxyHandler from "./api/proxy.ts";

const API_PROXY_ROUTE = "/api/proxy";

/** Runs the Vercel function locally, so dev and preview behave like production. */
function apiProxy(): Plugin {
  return {
    name: "api-proxy",
    configureServer(server) {
      server.middlewares.use(API_PROXY_ROUTE, (req, res) => void proxyHandler(req, res));
    },
    configurePreviewServer(server) {
      server.middlewares.use(API_PROXY_ROUTE, (req, res) => void proxyHandler(req, res));
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), apiProxy()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  server: { port: 3000 },
});
