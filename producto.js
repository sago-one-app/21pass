import { buscar } from "./_shopify.js";
export default async function handler(req, res) {
  const p = await buscar(req.query.producto, req.query.variant_id);
  p ? res.json(p) : res.status(404).json({ error: "Producto no disponible" });
}
