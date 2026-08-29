// --- Definición de Funciones (Herramientas) ---

/**
 * Obtiene los montos de gastos para cada categoría
 * @param {string[]} categorias - Lista de categorías a preguntar
 * @returns {number[]} - Arreglo con los montos ingresados
 */
function obtenerGastos(categorias) {
  const montos = [];
  for (const categoria of categorias) {
    const monto = parseFloat(prompt(`Ingrese su gasto en ${categoria}:`));
    montos.push(monto);
  }
  return montos;
}

/**
 * Calcula la suma total de una lista de montos
 * @param {number[]} montos 
 * @returns {number}
 */
function calcularTotal(montos) {
  let suma = 0;
  for (const monto of montos) {
    suma += monto;
  }
  return suma;
}

/**
 * Determina si se ha gastado más de la mitad del presupuesto
 * @param {number} totalGastos 
 * @param {number} presupuesto 
 * @returns {boolean}
 */
function esGastoExcesivo(totalGastos, presupuesto) {
  return totalGastos > (presupuesto / 2);
}

/**
 * Muestra el informe final por consola
 * @param {string} nombre 
 * @param {number} presupuesto 
 * @param {number} total 
 * @param {boolean} esExcesivo 
 */
function mostrarInforme(nombre, presupuesto, total, esExcesivo) {
  const restante = presupuesto - total;
  
  console.log(`Hola ${nombre}, tu presupuesto es de ${presupuesto}.`);
  console.log(`Tus gastos totales son de ${total}.`);
  console.log(`Te quedan ${restante} después de tus gastos.`);
  console.log(
    esExcesivo
      ? "Has superado la mitad de tu presupuesto."
      : "Aún estás dentro de tu presupuesto."
  );
}

// --- Ejecución del Programa (Flujo Principal) ---

const CATEGORIAS_GASTOS = ["comida", "transporte", "entretenimiento"];

const nombreUsuario = prompt("Ingrese su nombre:");
const presupuestoInicial = parseFloat(prompt("Ingrese su presupuesto:"));

// Usamos nuestras funciones para procesar la lógica
const gastos = obtenerGastos(CATEGORIAS_GASTOS);
const totalGastos = calcularTotal(gastos);
const superoLaMitad = esGastoExcesivo(totalGastos, presupuestoInicial);

// Salida final
mostrarInforme(nombreUsuario, presupuestoInicial, totalGastos, superoLaMitad);
