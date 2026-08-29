let misGastos = [15000, 8500, 32000, 4200, 19800];
let otrosGastos = [5000, 2000];
// Con función: lo escribes una vez, lo usas siempre
function calcularTotal(gastos) {
  let total = 0;
  for (let i = 0; i < gastos.length; i++) {
    total = total + gastos[i];
  }
  return total; // ← entrega el resultado hacia afuera
}

function calcularPromedio(gastos) {
  let suma = calcularTotal(gastos);
  return suma / gastos.length;
}

function gastoMasAlto(gastos) {
  let masAlto = gastos[0];
  for (const gasto of gastos) {
    if (gasto > masAlto) {
      masAlto = gasto;
    }
  }
  return masAlto;
}

function calcularDescuento(precio, descuento) {
  let descuentoCalculado = (precio * descuento) / 100;
  let totalConDescuento = precio - descuentoCalculado;

  let resultado =
    "Precio original: " +
    precio +
    " | Descuento: " +
    descuentoCalculado +
    " = " +
    descuento +
    "% | Total con descuento: " +
    totalConDescuento;

  return resultado;
}

function clasificarGasto(costo) {
  let resultado = "";
  if (costo < 10000) {
    resultado = "Gasto pequeño";
  } else if (costo >= 10000 && costo < 50000) {
    resultado = "Gasto mediano";
  } else {
    resultado = "Gasto grande";
  }
  return resultado;
}

function resumenGastos(gastos) {
  let masAlto = gastoMasAlto(gastos);
  console.log("\nResumen de gastos:");
  console.log("Total: $", calcularTotal(gastos));
  console.log("Promedio: $", calcularPromedio(gastos));
  console.log("Gasto más alto: $", masAlto);
  console.log("Clasificación del más alto: ", clasificarGasto(masAlto));
}

console.log("Total:", calcularTotal(misGastos));
console.log("Total otros gastos:", calcularTotal(otrosGastos));
console.log("Promedio:", calcularPromedio(misGastos));
console.log("Más alto:", gastoMasAlto(misGastos));
console.log(calcularDescuento(150000, 20));
console.log(clasificarGasto(150000));
console.log(resumenGastos(misGastos));
