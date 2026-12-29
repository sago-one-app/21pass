// El precio siempre se consulta en la tienda, nunca se toma de la dirección.
export async function buscar(handle, variantId) {
  if (!/^[a-z0-9-]+$/i.test(handle || "")) return null;
  const r = await fetch(`https://21pass.com/products/${handle}.js`);
  if (!r.ok) return null;
  const p = await r.json();
  const v = p.variants.find(x => String(x.id) === String(variantId));
  if (!v || !v.available) return null;
  return { titulo: p.title, variante: v.title === "Default Title" ? "" : v.title, precio: (v.price / 100).toFixed(2) };
}
