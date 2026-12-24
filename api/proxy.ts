import type { IncomingMessage, ServerResponse } from "node:http";

const DEEZER_API_URL = "https://api.deezer.com";
const UPSTREAM_TIMEOUT_MS = 10_000;

/** Vercel function that forwards `?url=/path` to the Deezer API, which doesn't allow CORS. */
export default async function handler(req: IncomingMessage, res: ServerResponse) {
  const path = new URL(req.url ?? "/", "http://localhost").searchParams.get("url");
  if (!path) {
    sendJson(res, 400, { error: "Missing url param" });
    return;
  }

  try {
    const response = await fetch(`${DEEZER_API_URL}${path.startsWith("/") ? path : `/${path}`}`, {
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });
    const data: unknown = await response.json();
    sendJson(res, response.status, data);
  } catch {
    sendJson(res, 502, { error: "Proxy error" });
  }
}

function sendJson(res: ServerResponse, status: number, body: unknown) {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.end(JSON.stringify(body));
}
