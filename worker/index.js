const FAILED = { "/terima-kasih": "/pesan-gagal", "/en/thank-you": "/en/message-failed" };
// Cloudflare mengalihkan .html ke alamat tanpa ekstensi, sedangkan Google meminta file ini apa adanya.
const GOOGLE_FILE = "/googlecc734209f2f77a32";
const LIMITS = { name: 200, email: 254, subject: 300, message: 10000 };
const MAX_BYTES = 100_000;

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === `${GOOGLE_FILE}.html`) return env.ASSETS.fetch(new URL(GOOGLE_FILE, url));

    const failed = FAILED[url.pathname];
    if (request.method !== "POST" || !failed) return env.ASSETS.fetch(request);

    const done = () => Response.redirect(new URL(url.pathname, url).href, 303);
    const fail = async (status) => {
      const page = await env.ASSETS.fetch(new URL(failed, url));
      return new Response(page.body, { status, headers: page.headers });
    };

    if (request.headers.get("Origin") !== url.origin) return fail(403);
    if (!(Number(request.headers.get("Content-Length")) <= MAX_BYTES)) return fail(413);

    let form;
    try {
      form = await request.formData();
    } catch {
      return fail(400);
    }
    if (form.get("bot-field")) return done();

    const fields = {};
    for (const [key, max] of Object.entries(LIMITS)) {
      const value = String(form.get(key) ?? "").trim();
      if (!value || value.length > max) return fail(400);
      fields[key] = key === "message" ? value : value.replace(/\s+/g, " ");
    }
    if (!/^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/.test(fields.email)) return fail(400);

    const { success } = await env.CONTACT_LIMIT.limit({ key: request.headers.get("CF-Connecting-IP") ?? "unknown" });
    if (!success) return fail(429);

    try {
      await env.EMAIL.send({
        to: env.CONTACT_TO,
        from: { email: "form@braincore.id", name: "Form Braincore.id" },
        replyTo: fields.email,
        subject: `[braincore.id] ${fields.subject}`,
        text: `Nama: ${fields.name}\nEmail: ${fields.email}\nSubjek: ${fields.subject}\nHalaman: ${url.pathname}\n\n${fields.message}\n`,
      });
    } catch (error) {
      console.error("contact form email failed", error.code ?? error.name);
      return fail(502);
    }
    return done();
  },
};
