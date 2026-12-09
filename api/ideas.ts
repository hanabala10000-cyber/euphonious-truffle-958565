import netlifyHandler from "../netlify/server/index.ts";

export default async function handler(req: any, res: any) {
  try {
    const method = String(req.method || "GET").toUpperCase();
    const headers = new Headers();
    for (const [name, value] of Object.entries(req.headers || {})) {
      if (typeof value === "string") headers.set(name, value);
      else if (Array.isArray(value)) headers.set(name, value.join(", "));
    }
    const host = headers.get("host") || process.env.VERCEL_URL || "localhost";
    const id = Array.isArray(req.query?.id) ? req.query.id[0] : req.query?.id;
    const action = Array.isArray(req.query?.action) ? req.query.action[0] : req.query?.action;
    const path = action === "support" ? `/api/ideas/${id}/support` : id ? `/api/ideas/${id}` : "/api/ideas";
    const body = method === "GET" || method === "HEAD"
      ? undefined
      : typeof req.body === "string" ? req.body : JSON.stringify(req.body ?? {});
    const request = new Request(`https://${host}${path}`, { method, headers, body });
    const context = {
      ip: headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown",
      site: { id: process.env.VERCEL_URL || "vercel" },
    };
    const response = await netlifyHandler(request, context as any);
    res.status(response.status);
    response.headers.forEach((value, name) => res.setHeader(name, value));
    res.send(await response.text());
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Diçka shkoi keq. Provo përsëri." });
  }
}
