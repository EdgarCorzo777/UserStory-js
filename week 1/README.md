# Historia de Usuario - Semana 1

## Descripcion

Este proyecto corresponde al ejercicio de historia de usuario de la primera semana. Es una aplicacion web interactiva sencilla que solicita el nombre y la edad del usuario mediante ventanas emergentes del navegador, y luego muestra un mensaje personalizado en la consola segun si el usuario es mayor o menor de edad.

## Estructura del proyecto

```
.
├── index.html
└── sistema_interactivo.js
```

### index.html

Punto de entrada principal de la aplicacion. Define la estructura HTML base y carga el script interactivo. El titulo de la pagina refleja el contexto del ejercicio: `User Story - Week 1`.

### sistema_interactivo.js

Contiene toda la logica de la aplicacion. El script realiza los siguientes pasos:

1. Solicita al usuario que ingrese su nombre.
2. Solicita al usuario que ingrese su edad, convirtiendo el valor a numero.
3. Valida que la edad sea un valor numerico mediante `isNaN`.
4. Muestra un mensaje personalizado en la consola segun el resultado:
   - Si el valor ingresado no es un numero, se muestra un error.
   - Si la edad es mayor o igual a 18, se da la bienvenida al usuario como adulto.
   - Si la edad es menor de 18, se muestra un mensaje de aliento para el usuario menor de edad.

## Uso

1. Abrir `index.html` en cualquier navegador web moderno.
2. Seguir las indicaciones para ingresar el nombre y la edad.
3. Abrir la consola de desarrollador del navegador (F12) para ver el mensaje resultante.

## Requisitos

- Navegador web moderno con JavaScript habilitado (Chrome, Firefox, Edge, Safari).
- No se requieren dependencias externas ni instalaciones adicionales.

## Notas

- El valor ingresado como edad se convierte a numero mediante el operador unario `+` antes de la validacion.
- Toda la salida se dirige a la consola del navegador, no a la pagina HTML.