// TASK 1: Creacion del objeto de productos
// Usamos un objeto principal que contiene una lista (array) de productos

const catalogo = {
    producto: [
        { id: 1, nombre: "Resident Evil 4", precio: 999.99 },
        { id: 2, nombre: "God of War Ragnarok", precio: 25.50 },
        { id: 3, nombre: "Red Dead Redemption 2", precio: 45.00 }
    ]
};

console.log('=== TASK 1: Catalogo de Productos ===');
console.log(catalogo);
console.log('Primero producto:', catalogo.producto[0]);

// TASK 2: Uso de set en JavaScript
// Set elimina automáticamente los números repetidos
const numeros = new Set([1, 2, 2, 3, 3, 3, 4, 5]);

console.log("\n=== TASK 2: SET ===");
console.log("Set sin duplicados:", numeros); // {1, 2, 3, 4, 5}

numeros.add(6);                    // Agregar
console.log("¿Existe el 3?", numeros.has(3)); // Verificar: true
numeros.delete(2);                 // Eliminar
console.log("Después de eliminar el 2:", numeros);

// Recorrer Set con for...of
console.log("Recorriendo el Set:");
for (let num of numeros) {
  console.log("  Número:", num);
}

// Task 3: Creacion de un Map
// Un Map relaciona una clave (categoría) con un valor (producto)
const categorias = new Map();

categorias.set("Electrónica", "Laptop");
categorias.set("Periféricos", "Mouse");
categorias.set("Periféricos", "Teclado"); // Sobrescribe a "Mouse"
categorias.set("Pantallas", "Monitor");

console.log("\n=== TASK 3: MAP ===");
console.log(categorias);

// Task 4: Iteración sobre las estructuras de datos
console.log("\n=== TASK 4: ITERACIONES ===");

// 4.1 - for...in para recorrer el objeto catalogo
console.log("\n--- for...in en objeto ---");
for (let propiedad in catalogo) {
  console.log(`Propiedad: ${propiedad} →`, catalogo[propiedad]);
}

// 4.2 - for...of para recorrer el Set (ya lo hicimos arriba, pero lo repetimos)
console.log("\n--- for...of en Set ---");
for (let num of numeros) {
  console.log(`Número: ${num}`);
}

// 4.3 - forEach para recorrer el Map
console.log("\n--- forEach en Map ---");
categorias.forEach((producto, categoria) => {
  console.log(`Categoría "${categoria}" tiene el producto: ${producto}`);
});

// Métodos adicionales de objetos (requeridos)
console.log("\n--- Métodos Object.keys/values/entries ---");
console.log("Claves del objeto:", Object.keys(catalogo));
console.log("Valores:", Object.values(catalogo));
console.log("Pares clave-valor:", Object.entries(catalogo));

// TASK 5: Validación y pruebas
console.log("\n=== TASK 5: VALIDACIONES ===");

// Función para validar un producto
function validarProducto(producto) {
  if (!producto.id || typeof producto.id !== "number") return false;
  if (!producto.nombre || typeof producto.nombre !== "string") return false;
  if (!producto.precio || typeof producto.precio !== "number") return false;
  return true;
}

// Validar cada producto del catálogo
catalogo.producto.forEach((producto, i) => {
  const valido = validarProducto(producto);
  console.log(`Producto ${i + 1} (${producto.nombre}): ${valido ? "Válido" : "Inválido"}`);
});

// Crear un Set con nombres únicos de productos
const nombresUnicos = new Set(catalogo.producto.map(p => p.nombre));

// PRUEBAS FINALES (lo que pide el criterio de aceptación)
console.log("\n=== PRUEBAS FINALES ===");
console.log("1. Lista completa de productos (objeto):", catalogo);
console.log("2. Lista de productos únicos (Set):", nombresUnicos);
console.log("3. Categorías y productos (Map):");
categorias.forEach((prod, cat) => console.log(`   ${cat} → ${prod}`));






