import { buscar } from "./_shopify.js";
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const b = req.body || {};
  const p = await buscar(b.producto, b.variant_id);
  if (!p || !p.disponible || !b.nombre || !b.whatsapp || !b.imagen) return res.status(400).json({ error: "Faltan datos" });
  const texto = [
    "Pedido nuevo (PENDIENTE de verificar)",
    `${p.titulo} ${p.variante}`, `Precio: $${p.precio}`, `Pago: ${b.metodo}`,
    `Cliente: ${b.nombre}`, `WhatsApp: ${b.whatsapp}`
  ].join("\n").slice(0, 1000);
  const f = new FormData();
  f.append("chat_id", process.env.TELEGRAM_CHAT_ID);
  f.append("caption", texto);
  f.append("photo", new Blob([Buffer.from(b.imagen, "base64")], { type: "image/jpeg" }), "comprobante.jpg");
  const r = await fetch(`https://api.telegram.org/bot${process.env.TELEGRAM_TOKEN}/sendPhoto`, { method: "POST", body: f });
  r.ok ? res.json({ ok: true }) : res.status(502).json({ error: "No se pudo enviar" });
}
