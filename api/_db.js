// Acepta las variables con cualquier prefijo que ponga Vercel.
const buscarVar = re => process.env[Object.keys(process.env).find(k => re.test(k))];
const URL_DB = buscarVar(/(REST_API_URL|REDIS_REST_URL)$/);
const TOKEN = buscarVar(/(REST_API_TOKEN|REDIS_REST_TOKEN)$/);
export async function db(...cmd) {
  if (!URL_DB || !TOKEN) throw new Error("Falta conectar la base de datos");
  const r = await fetch(URL_DB, { method: "POST", headers: { Authorization: `Bearer ${TOKEN}` }, body: JSON.stringify(cmd) });
  const j = await r.json();
  if (!r.ok || j.error) throw new Error(j.error || "Error de base de datos");
  return j.result;
}
