import { descuento } from "./_codigos.js";
export default function handler(req, res) { res.json({ descuento: descuento(req.query.codigo) }); }
