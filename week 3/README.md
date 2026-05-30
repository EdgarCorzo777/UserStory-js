# Manipulacion del DOM

## Descripcion

Este proyecto corresponde a un ejercicio practico de manipulacion del DOM con JavaScript. Implementa una lista de notas interactiva donde el usuario puede agregar y eliminar elementos en tiempo real. Las notas se persisten en el navegador mediante `localStorage`, por lo que se conservan aunque la pagina se recargue.

## Estructura del proyecto

```
.
├── manipulacion_dom.html
└── script.js
```

### manipulacion_dom.html

Define la interfaz visual de la aplicacion. Contiene los siguientes elementos:

- Un campo de texto (`input`) para escribir la nota.
- Un boton `Agregar` que dispara la accion de agregar.
- Una lista desordenada (`ul`) donde se renderizan las notas.
- Una referencia al script `script.js` al final del `body`.

### script.js

Contiene toda la logica de la aplicacion, organizada en las siguientes secciones:

**Seleccion de elementos del DOM**
Se obtienen las referencias al campo de texto, el boton y la lista usando `getElementById` y `querySelector`, cumpliendo el criterio de utilizar dos metodos distintos de seleccion.

**Carga desde localStorage**
Al iniciar, el script verifica si existen notas guardadas en `localStorage`. Si las hay, las parsea con `JSON.parse` y las renderiza llamando a la funcion `renderizarNota`. Si no hay datos guardados, inicializa un arreglo vacio.

**Agregar notas**
Al hacer clic en el boton, se valida que el campo de texto no este vacio. Si contiene texto, se crea un elemento `<li>` con el contenido ingresado, se le agrega un boton de eliminar y se inserta en la lista del DOM. La nota tambien se guarda en el arreglo en memoria y se sincroniza con `localStorage`.

**Eliminar notas**
Cada boton de eliminar escucha el evento `click`. Al activarse, remueve el `<li>` correspondiente del DOM, filtra el arreglo en memoria para excluir esa nota y actualiza `localStorage` con el nuevo estado.

**Funcion `renderizarNota`**
Funcion auxiliar utilizada exclusivamente para reconstruir en el DOM las notas que provienen de `localStorage` al cargar la pagina. Replica la estructura y los eventos del flujo de agregar notas.

## Uso

1. Abrir `manipulacion_dom.html` en cualquier navegador web moderno.
2. Escribir una nota en el campo de texto y hacer clic en `Agregar`.
3. La nota aparecera en la lista con un boton `Eliminar` a su lado.
4. Al hacer clic en `Eliminar`, la nota se elimina de la lista y del almacenamiento.
5. Al recargar la pagina, las notas guardadas se restauran automaticamente.

## Requisitos

- Navegador web moderno con JavaScript habilitado (Chrome, Firefox, Edge, Safari).
- No se requieren dependencias externas ni instalaciones adicionales.

## Notas

- La persistencia de datos depende de `localStorage`, que es propio de cada navegador y dispositivo.
- Si el usuario limpia los datos del navegador, las notas guardadas se perderan.
- Si dos notas tienen exactamente el mismo texto, al eliminar una se eliminaran todas las ocurrencias del arreglo, ya que el filtrado se basa en el valor del texto.