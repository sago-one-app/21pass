// EDITE AQUÍ los métodos de pago. Un método sin "datos" aparece como "Próximamente".
// ajuste: -10 es 10% de descuento, 5 es 5% de recargo.
const PA = ["Panamá"], TODOS = ["Panamá", "Colombia", "Venezuela"];
export const PAISES = TODOS;
export const METODOS = [
  { nombre: "ACH Express", paises: PA },
  { nombre: "Punto Pago", paises: PA },
  { nombre: "Zinli", paises: TODOS },
  { nombre: "Binance", paises: TODOS, ajuste: -10 },
  { nombre: "Banco General", paises: PA, datos: { "Titular": "Juan Diego", "Cuenta": "43543534543534" } },
  { nombre: "Yappy", paises: PA, datos: { "Usuario": "@sagopanama" } },
  { nombre: "Banistmo", paises: PA },
  { nombre: "BAC Credomatic", paises: PA, datos: { "Titular": "Juan Diego", "Cuenta": "235435435435" } },
  { nombre: "Nequi", paises: PA, datos: { "Titular": "Juan Diego", "Cuenta": "234254353453" } },
  { nombre: "Crypto (USDT)", paises: TODOS, ajuste: -10 },
  { nombre: "Wise", paises: TODOS },
  { nombre: "Tarjeta Visa / Mastercard", paises: TODOS, ajuste: 5 },
  { nombre: "PayPal", paises: TODOS, ajuste: 6.5 }
];
export const calcular = (precio, ajuste = 0, descuento = 0) =>
  (Math.round(Math.round(precio * 100) * (1 - descuento / 100) * (1 + ajuste / 100)) / 100).toFixed(2);
