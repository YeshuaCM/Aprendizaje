// Funcion tradiciocal
/*function sumar(a, b) {
  return a + b;
}

// Arrow function - exactamente igual, pero más corta
const sumar = (a, b) => {
  return a + b;
};

// si solo hay una línea, se puede omitir el return y las llaves
const sumar = (a, b) => a + b;
*/

const calcularTotal = (gastos) => {
  let suma = 0;
  for (const gasto of gastos) {
    suma += gasto;
  }
  return suma;
};

const calcularPromedio = (gastos) => calcularTotal(gastos) / gastos.length;

const clasificarGasto = (costo) => {
  if (costo < 10000) {
    return "Gasto pequeño";
  } else if (costo >= 10000 && costo < 50000) {
    return "Gasto mediano";
  } else {
    return "Gasto grande";
  }
};

const misGastos = [100, 200, 300];

console.log(calcularTotal(misGastos)); // 600
console.log(calcularPromedio(misGastos)); // 200
console.log(clasificarGasto(5000)); // Gasto pequeño
