// Los objetos se puede decir es la más importante de todas.

/*
 * Un array guarda una lista de valores.
 * - Un objeto, guarda pares clave - valor como una ficha con datos.*/

// Array
/*let persona = ["Carlos", 28, "Bogotá"];
console.log(persona[0]);*/

/*
// Object - clave y el valor, accedes a él por nombre.
let persona = {
  nombre: "Carlos",
  edad: 28,
  ciudad: "Bogotá",
};

console.log(persona.nombre); // "Carlos" - mucho más claro.

//Podemos agregar, modificar y eliminar propiedades de un objeto.
persona.profesion = "Desarrollador"; // Agregar una nueva propiedad.
persona.edad = 29; // Modificar una propiedad existente.
delete persona.ciudad; // Eliminar una propiedad.

// Recorrer todas las propiedades del objeto persona.
for (const clave in persona) {
  console.log(clave, ": ", persona[clave]);
}
*/

const obtenerMontos = (gastos) => {
  const montos = [];
  for (const gasto of gastos) {
    montos.push(gasto.monto);
  }

  return montos;
};

const buscarGastosPorCategoria = (gastos, categoria) => {
  const resultados = [];
  for (const gasto of gastos) {
    if (gasto.categoria === categoria) {
      resultados.push(gasto);
    }
  }
  return resultados;
};

// Va a retornar todos los gastos que pertenezcan a la categoría
/*const buscarPorCategoria2 = (pArray, pCategoria) => {
  // Proceso de la función.
  const resultados = [];
  // 1. Recorremos el Array de los gastos.
  for (const objeto of pArray) {
    // 2. Comparamos el objeto con el parámetro
    if (objeto.categoria === pCategoria) {
      resultados.push(objeto);
    }
  }
  // 3. RETORNAMOS el resultado.
  return resultados;
};*/

/*const resumenPorCategoria = (gastos) => {
  const resumen = {};
  for (const gasto of gastos) {
    let categoria = gasto.categoria;
    let suma = 0;
    if (resumen[categoria]) {
      resumen[categoria] += gasto.monto;
    } else {
      resumen[categoria] = gasto.monto;
    }
  }
  return resumen;
};*/

const resumenPorCategoria = (gastos) =>
  gastos.reduce((acumulador, gasto) => {
    const categoria = gasto.categoria;
    acumulador[categoria] = (acumulador[categoria] || 0) + gasto.monto;
    return acumulador;
  }, {});

let gastos = [
  { descripcion: "Arriendo", monto: 800000, categoria: "vivienda" },
  { descripcion: "Mercado", monto: 250000, categoria: "alimentacion" },
  { descripcion: "Tienda", monto: 50000, categoria: "alimentacion" },
  { descripcion: "Recibos", monto: 150000, categoria: "servicios" },
  { descripcion: "Luz", monto: 100000, categoria: "servicios" },
  { descripcion: "Agua", monto: 50000, categoria: "servicios" },
  { descripcion: "Gas", monto: 20000, categoria: "servicios" },
  { descripcion: "Spotify", monto: 20000, categoria: "entretenimiento" },
  { descripcion: "Internet", monto: 85000, categoria: "servicios" },
  { descripcion: "Netflix", monto: 45000, categoria: "entretenimiento" },
  { descripcion: "Transporte", monto: 120000, categoria: "transporte" },
];

console.log(obtenerMontos(gastos)); // [800000, 250000, 85000, 45000, 120000]
console.log(buscarGastosPorCategoria(gastos, "servicios"));
console.log(resumenPorCategoria(gastos));
