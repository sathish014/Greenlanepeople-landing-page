// Demo request endpoint. Validates the payload; wire it to your CRM / email routing before launch.
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }
  const str = (k: string) => (typeof body[k] === "string" ? (body[k] as string).trim() : "");
  if (str("website")) return Response.json({ ok: true }); // honeypot: pretend success
  const missing = ["name", "org", "country"].filter((k) => !str(k));
  if (!/^\S+@\S+\.\S+$/.test(str("email"))) missing.push("email");
  if (missing.length || !body.consent) {
    return Response.json({ ok: false, error: "Missing required fields", missing }, { status: 422 });
  }
  // TODO: forward to CRM / email. Do not log personal data in production.
  return Response.json({ ok: true });
}
