// --- Configuración y Variables ---
const CATEGORIAS_GASTOS = ["comida", "transporte", "entretenimiento"];
const montosIndividuales = [];
let sumaTotalGastos = 0;

// --- Entradas de Usuario ---
const nombreUsuario = prompt("Ingrese su nombre:");
const presupuestoInicial = parseFloat(prompt("Ingrese su presupuesto:"));

for (const categoria of CATEGORIAS_GASTOS) {
  const montoIngresado = parseFloat(prompt(`Ingrese su gasto en ${categoria}:`));
  montosIndividuales.push(montoIngresado);
}

// --- Procesamiento de Datos ---
for (const monto of montosIndividuales) {
  sumaTotalGastos += monto;
}

const presupuestoRestante = presupuestoInicial - sumaTotalGastos;
const superoMitadPresupuesto = presupuestoRestante < (presupuestoInicial / 2);

// --- Salida de Resultados ---
console.log(`Hola ${nombreUsuario}, tu presupuesto es de ${presupuestoInicial}.`);
console.log(`Tus gastos totales son de ${sumaTotalGastos}.`);
console.log(`Te quedan ${presupuestoRestante} después de tus gastos.`);
console.log(
  superoMitadPresupuesto
    ? "Has superado la mitad de tu presupuesto."
    : "Aún estás dentro de tu presupuesto.",
);
