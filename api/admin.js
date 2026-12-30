import { timingSafeEqual, createHash } from "node:crypto";
import { db } from "./_db.js";
const h = s => createHash("sha256").update(String(s)).digest();
export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const clave = process.env.ADMIN_CLAVE;
  const { clave: dada, accion, id, estado } = req.body || {};
  if (req.method !== "POST" || !clave || !timingSafeEqual(h(dada), h(clave))) return res.status(401).json({ error: "Clave incorrecta" });
  try {
    if (accion === "imagen") return res.json({ imagen: await db("GET", `img:${id}`) });
    if (accion === "estado" && ["Pendiente", "Pagado", "Entregado", "Rechazado"].includes(estado)) {
      const p = JSON.parse(await db("HGET", "pedidos", id));
      await db("HSET", "pedidos", id, JSON.stringify({ ...p, estado }));
    }
    const todo = await db("HGETALL", "pedidos");
    const pedidos = todo.filter((_, i) => i % 2).map(x => JSON.parse(x)).sort((a, b) => b.fecha.localeCompare(a.fecha));
    res.json({ pedidos });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
