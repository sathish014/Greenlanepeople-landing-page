// Demo request endpoint. Validates the payload; wire it to your CRM / email routing before launch.
// Hardening: same-origin only, JSON only, 8 KB body cap, strict field allow-list and lengths,
// and a best-effort per-IP rate limit (in-memory: per server instance, resets on restart).

const MAX_BODY = 8 * 1024;
const LIMITS = { name: 120, email: 254, phone: 40, org: 160, role: 120, size: 80, message: 2000 } as const;
type Field = keyof typeof LIMITS;

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    // keep memory bounded: drop the oldest entries
    for (const k of [...hits.keys()].slice(0, 1000)) hits.delete(k);
  }
  return recent.length > MAX_PER_WINDOW;
}

const json = (body: unknown, status = 200, headers?: HeadersInit) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

export async function POST(req: Request) {
  // Browsers always send Origin on cross-site POSTs; reject anything not from this site.
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) return json({ ok: false, error: "Forbidden" }, 403);

  if (!(req.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json")) {
    return json({ ok: false, error: "Unsupported content type" }, 415);
  }
  if (Number(req.headers.get("content-length") ?? 0) > MAX_BODY) {
    return json({ ok: false, error: "Payload too large" }, 413);
  }

  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || req.headers.get("x-real-ip") || "unknown";
  if (rateLimited(ip)) return json({ ok: false, error: "Too many requests" }, 429, { "Retry-After": "600" });

  // Read with a hard cap even if Content-Length is missing or wrong.
  const raw = await req.text();
  if (raw.length > MAX_BODY) return json({ ok: false, error: "Payload too large" }, 413);

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "Invalid JSON" }, 400);
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) return json({ ok: false, error: "Invalid payload" }, 400);
  const b = body as Record<string, unknown>;

  if (typeof b.website === "string" && b.website.trim()) return json({ ok: true }); // honeypot: pretend success

  const data = {} as Record<Field, string>;
  const tooLong: string[] = [];
  for (const k of Object.keys(LIMITS) as Field[]) {
    const v = typeof b[k] === "string" ? (b[k] as string).trim() : "";
    if (v.length > LIMITS[k]) tooLong.push(k);
    data[k] = v;
  }
  // "demo" comes from the Book a demo dialog, "contact" from the Get started form.
  const kind = b.kind === "contact" ? "contact" : "demo";
  const required: Field[] = kind === "contact" ? ["name", "message"] : ["name", "org"];
  const missing: string[] = required.filter((k) => !data[k]);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) missing.push("email");
  const consent = b.consent === true || b.consent === "on";

  if (missing.length || tooLong.length || !consent) {
    return json({ ok: false, error: "Invalid fields", missing, tooLong }, 422);
  }

  // TODO: forward `data` to CRM / email. Do not log personal data in production.
  return json({ ok: true });
}
