// Declaramos un Array que contenga objetos de gastos
const misGastos = [
  { categoria: "comida", monto: 150 },
  { categoria: "ropa", monto: 200 },
  { categoria: "tecnologia", monto: 300 },
  { categoria: "transporte", monto: 100 },
  { categoria: "entretenimiento", monto: 250 },
  { categoria: "salud", monto: 180 },
];

let sumaGastos = 0;

for (const gasto of misGastos) {
  //Sumamos el monto de cada gasto a la variable sumaGastos
  sumaGastos += gasto.monto;
}

// Asignamos el primer gasto del array a la variable gastoMasCaro
let gastoMasCaro = misGastos[0];
for (const gasto of misGastos) {
  // Si el monto del gasto actual es mayor que el monto del gastoMasCaro, entonces asignamos el gasto actual a gastoMasCaro
  if (gasto.monto > gastoMasCaro.monto) {
    gastoMasCaro = gasto;
  }
}

console.log(
  "El gasto más caro es: ",
  gastoMasCaro.categoria,
  "con un monto de: ",
  gastoMasCaro.monto,
);

console.log("La suma total de gastos es: ", sumaGastos);
