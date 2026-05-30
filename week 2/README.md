# Historia de Usuario - Semana 2

## Descripcion

Este proyecto corresponde al ejercicio de historia de usuario de la segunda semana. Es una aplicacion web que demuestra el uso de las principales estructuras de datos en JavaScript: objetos, `Set` y `Map`, junto con distintas tecnicas de iteracion y validacion de datos. Toda la salida se visualiza en la consola del navegador.

## Estructura del proyecto

```
.
├── index.html
└── productos.js
```

### index.html

Punto de entrada de la aplicacion. Define la estructura HTML base y carga el script principal. El titulo de la pagina es `User Story - Week 2`.

### productos.js

Contiene toda la logica del ejercicio, organizada en cinco tareas:

**Tarea 1 - Catalogo de productos (Objeto)**
Se crea un objeto `catalogo` que contiene un array de productos. Cada producto tiene las propiedades `id`, `nombre` y `precio`. El catalogo y el primer producto se imprimen en consola.

**Tarea 2 - Uso de Set**
Se crea un `Set` a partir de un array con valores repetidos. El `Set` elimina automaticamente los duplicados. Se demuestran las operaciones basicas: agregar elementos con `add`, verificar existencia con `has` y eliminar con `delete`. Se recorre el `Set` con un bucle `for...of`.

**Tarea 3 - Uso de Map**
Se crea un `Map` llamado `categorias` que asocia una categoria con un producto. Se ilustra el comportamiento de sobreescritura cuando se asigna una nueva clave existente.

**Tarea 4 - Iteracion sobre estructuras de datos**
Se recorren las tres estructuras usando distintos metodos:
- `for...in` para iterar sobre las propiedades del objeto `catalogo`.
- `for...of` para recorrer los valores del `Set`.
- `forEach` para recorrer los pares clave-valor del `Map`.
- `Object.keys`, `Object.values` y `Object.entries` para inspeccionar el objeto.

**Tarea 5 - Validacion y pruebas**
Se define la funcion `validarProducto`, que verifica que cada producto tenga un `id` numerico, un `nombre` de tipo string y un `precio` numerico. Se valida cada producto del catalogo y se imprime el resultado. Finalmente, se genera un `Set` con los nombres unicos de los productos y se imprimen los resultados finales de las tres estructuras.

## Uso

1. Abrir `index.html` en cualquier navegador web moderno.
2. Abrir la consola de desarrollador (F12).
3. Observar la salida organizada por tareas en la consola.

## Requisitos

- Navegador web moderno con JavaScript habilitado (Chrome, Firefox, Edge, Safari).
- No se requieren dependencias externas ni instalaciones adicionales.

## Notas

- En el `Map` de categorias, la clave `"Perifericos"` es sobrescrita al asignarse dos veces; el valor final es `"Teclado"`.
- La funcion `validarProducto` utiliza verificacion de tipo con `typeof` para garantizar la integridad de cada campo.
- Toda la salida se dirige exclusivamente a la consola del navegador.