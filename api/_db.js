const URL_DB = process.env.PASS_DB_KV_REST_API_URL;
const TOKEN = process.env.PASS_DB_KV_REST_API_TOKEN;

export async function db(...cmd) {
  if (!URL_DB || !TOKEN) throw new Error("Falta conectar la base de datos");
  const r = await fetch(URL_DB, {
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}` },
    body: JSON.stringify(cmd)
  });
  const j = await r.json();
  if (!r.ok || j.error) throw new Error(j.error || "Error de base de datos");
  return j.result;
}
