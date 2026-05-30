# Gestion de Productos con API

## Descripcion

Este proyecto es una aplicacion web de gestion de productos que combina manipulacion del DOM, persistencia local con `localStorage` y consumo de una API REST externa. Permite al usuario agregar, editar y eliminar productos desde la interfaz, manteniendo los datos sincronizados en el navegador entre sesiones. Adicionalmente, expone funciones para interactuar con la API publica `JSONPlaceholder` mediante los metodos HTTP `GET`, `POST`, `PUT` y `DELETE`.

## Estructura del proyecto

```
.
├── index.html
└── app.js
```

### index.html

Define la interfaz de la aplicacion. Contiene:

- Dos campos de texto para ingresar el nombre y el precio del producto.
- Un boton `Agregar` para crear un nuevo producto.
- Un boton `Sincronizar API` para realizar una consulta `GET` a la API externa.
- Un parrafo para mostrar mensajes de exito o error al usuario.
- Una lista desordenada donde se renderizan los productos.

Los estilos estan definidos directamente en el `<head>` con clases `.error` y `.exito` para la retroalimentacion visual.

### app.js

Contiene toda la logica de la aplicacion, organizada en las siguientes secciones:

**Seleccion de elementos y estado inicial**
Se obtienen las referencias a los elementos del DOM y se inicializa el arreglo `productos` en memoria. Al cargar la pagina, si existen datos en `localStorage`, se parsean y se renderizan automaticamente.

**`mostrarMensaje(texto, tipo)`**
Muestra un mensaje temporal en la interfaz durante 3 segundos. El tipo puede ser `"error"` o `"exito"`, lo que aplica la clase CSS correspondiente.

**`guardarEnStorage()`**
Serializa el arreglo `productos` con `JSON.stringify` y lo guarda en `localStorage` bajo la clave `"productos"`.

**`renderizarProducto(producto)`**
Crea un elemento `<li>` con el nombre y el precio del producto, y le adjunta los botones `Editar` y `Eliminar` con sus respectivos eventos.

**`editarProducto(producto, li)`**
Solicita al usuario un nuevo nombre y precio mediante `prompt`. Valida que los datos no esten vacios y que el precio sea un numero. Si son validos, actualiza el objeto en memoria, refleja el cambio en el DOM y guarda en `localStorage`.

**`eliminarProducto(id, li)`**
Remueve el elemento `<li>` del DOM, filtra el arreglo para excluir el producto por `id` y actualiza `localStorage`.

**Evento del boton `Agregar`**
Valida que el nombre no este vacio y que el precio sea un numero mayor a cero. Si pasa la validacion, crea un nuevo objeto producto con `id` generado por `Date.now()`, lo agrega al arreglo, lo renderiza y lo guarda en `localStorage`.

**Evento del boton `Sincronizar API`**
Llama a `obtenerProductosAPI` de forma asincrona al hacer clic.

**Funciones de API (asincrona)**

| Funcion | Metodo HTTP | Descripcion |
|---|---|---|
| `obtenerProductosAPI` | GET | Obtiene los primeros 3 posts de JSONPlaceholder y muestra cuantos se recibieron. |
| `postProductoAPI` | POST | Envia un producto nuevo a la API. |
| `putProductoAPI` | PUT | Actualiza un producto existente en la API por su `id`. |
| `deleteProductoAPI` | DELETE | Elimina un producto de la API por su `id`. |

Todas las funciones de API usan `async/await` con bloque `try/catch` para manejar errores de red.

## Uso

1. Abrir `index.html` en cualquier navegador web moderno.
2. Ingresar el nombre y el precio de un producto y hacer clic en `Agregar`.
3. Para editar un producto, hacer clic en el boton `Editar` del elemento correspondiente.
4. Para eliminar un producto, hacer clic en el boton `Eliminar`.
5. Para probar la conexion con la API externa, hacer clic en `Sincronizar API`.
6. Al recargar la pagina, los productos creados localmente se restauran automaticamente.

## Requisitos

- Navegador web moderno con JavaScript habilitado (Chrome, Firefox, Edge, Safari).
- Conexion a internet para usar el boton `Sincronizar API`.
- No se requieren dependencias externas ni instalaciones adicionales.

## Notas

- La API utilizada es `JSONPlaceholder` (`https://jsonplaceholder.typicode.com/posts`), una API publica de pruebas. Los datos enviados mediante `POST`, `PUT` o `DELETE` no se persisten realmente en el servidor.
- El `id` de cada producto local se genera con `Date.now()`, lo que garantiza unicidad siempre que no se creen dos productos en el mismo milisegundo.
- La persistencia depende de `localStorage` del navegador; limpiar los datos del sitio eliminara los productos guardados.