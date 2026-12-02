export const config = {
  runtime: "edge",
};

export default async function handler(req) {
  const url = new URL(req.url);
  const isCompiler = url.searchParams.get("target") === "compiler" || url.pathname.includes("vps_compiler.php");
  const hasAction = !isCompiler && (url.searchParams.has("action") || url.pathname.includes("live_bridge.php"));

  if (req.method === "GET" && !hasAction && !isCompiler) {
    return new Response(JSON.stringify({ ok: true, relay: "vercel-edge" }), {
      headers: { "Content-Type": "application/json" },
    });
  }

  const targetUrl = isCompiler
    ? `https://alexisvaganza.xyz/drfile_fx/vps_compiler.php${url.search}`
    : hasAction
      ? `https://alexisvaganza.xyz/drfile_fx/live_bridge.php${url.search}`
      : "https://alexisvaganza.xyz/drfile_fx/vps_command_api.php";

  const init = {
    method: req.method,
    headers: {
      "Content-Type": req.headers.get("Content-Type") || "application/json",
      "Accept": req.headers.get("Accept") || "application/json",
      "X-Sync-Key": req.headers.get("X-Sync-Key") || "",
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
    },
  };
  if (req.method !== "GET" && req.method !== "HEAD") {
    init.body = await req.text();
  }

  const res = await fetch(targetUrl, init);
  const text = await res.text();
  return new Response(text, {
    status: res.status,
    headers: {
      "Content-Type": res.headers.get("Content-Type") || "application/json",
    },
  });
}
