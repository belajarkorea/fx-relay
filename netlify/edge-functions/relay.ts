const TARGET_URL = "https://alexisvaganza.xyz/drfile_fx/vps_command_api.php";

export default async (req: Request) => {
  if (req.method === "GET") {
    return Response.json({ ok: true, relay: "netlify-edge" });
  }
  if (req.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405 });
  }

  const body = await req.text();
  const res = await fetch(TARGET_URL, {
    method: "POST",
    headers: {
      "Content-Type": req.headers.get("Content-Type") || "application/json",
      "Accept": "application/json",
      "X-Sync-Key": req.headers.get("X-Sync-Key") || "",
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0.0.0 Safari/537.36",
    },
    body,
  });

  const text = await res.text();
  return new Response(text, {
    status: res.status,
    headers: {
      "Content-Type": res.headers.get("Content-Type") || "application/json",
    },
  });
};
