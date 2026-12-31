import { randomUUID } from "node:crypto";
import { buscar } from "./_shopify.js";
import { db } from "./_db.js";
import { descuento } from "./_codigos.js";
import { METODOS, calcular } from "../metodos.js";
const corto = v => String(v || "").trim().slice(0, 80);
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  try {
    const b = req.body || {};
    const p = await buscar(b.producto, b.variant_id);
    if (!p || !p.disponible) return res.status(400).json({ error: "Producto no disponible" });
    if (!corto(b.nombre) || !corto(b.whatsapp) || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(corto(b.correo)) || typeof b.imagen !== "string" || !b.imagen.startsWith("/9j/") || b.imagen.length > 1500000)
      return res.status(400).json({ error: "Faltan datos o la imagen no es válida" });
    const [pais, nombreMetodo] = corto(b.metodo).split(" - ");
    const m = METODOS.find(x => x.nombre === nombreMetodo && x.datos && x.paises.includes(pais));
    if (!m) return res.status(400).json({ error: "Método de pago no disponible" });
    const total = calcular(p.precio, m.ajuste, descuento(b.codigo));
    const id = randomUUID().slice(0, 8).toUpperCase();
    const pedido = { id, fecha: new Date().toISOString(), juego: p.titulo, version: p.variante, precio: total,
      metodo: corto(b.metodo), nombre: corto(b.nombre), whatsapp: corto(b.whatsapp), correo: corto(b.correo), estado: "Pendiente" };
    await db("SET", `img:${id}`, b.imagen);
    await db("HSET", "pedidos", id, JSON.stringify(pedido));
    await avisar(pedido).catch(() => {}); // el aviso no detiene el pedido
    res.json({ ok: true, id });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: e.message });
  }
}
async function avisar(p) {
  const { TELEGRAM_TOKEN: t, TELEGRAM_CHAT_ID: c } = process.env;
  if (!t || !c) return;
  await fetch(`https://api.telegram.org/bot${t}/sendMessage`, { method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: c, text: `Pedido ${p.id}: ${p.juego} $${p.precio}\n${p.nombre} ${p.whatsapp}\nRevise el panel.` }) });
}
