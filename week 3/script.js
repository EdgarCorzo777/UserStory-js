// ---- TASK 2: Seleccionar elementos del DOM ----

const input = document.getElementById('input');
const boton = document.getElementById('btn');
const lista = document.querySelector('#listaNotas'); // usando querySelector para cumplir el criterio de dos metodos

// Verificar que los elementos existen
console.log("input:", input);
console.log("boton:", boton);
console.log("lista:", lista);


// ---- TASK 5: Arreglo en memoria para guardar las notas ----

// Si ya hay notas guardadas en localStorage las cargamos, si no, empezamos con un arreglo vacio
let notas = [];

if (localStorage.getItem("notas") !== null) {
    // Recuperar las notas guardadas y convertirlas de texto a arreglo
    notas = JSON.parse(localStorage.getItem("notas"));
    console.log("Notas cargadas desde localStorage:", notas.length);

    // Renderizar cada nota guardada
    for (let i = 0; i < notas.length; i++) {
        renderizarNota(notas[i]);
    }
} else {
    console.log("No hay notas guardadas todavia");
}


// ---- TASK 3: Agregar notas al DOM ----

boton.addEventListener('click', function() {

    // Validar que el input no este vacio
    if (input.value === '') {
        console.log('El input esta vacio, escribe algo primero');
        alert('Por favor escribe algo antes de agregar');
    } else {

        // Guardar el texto antes de limpiar el input
        let textoNota = input.value;

        // Crear el elemento <li>
        let nuevaNota = document.createElement('li');

        // Asignar el texto al <li>
        nuevaNota.textContent = textoNota;

        // Crear el boton de eliminar
        let btnEliminar = document.createElement('button');
        btnEliminar.textContent = 'Eliminar';

        // ---- TASK 4: Eliminar notas del DOM ----

        btnEliminar.addEventListener('click', function() {
            // Remover el <li> de la <ul>
            lista.removeChild(nuevaNota);
            console.log('Nota eliminada:', textoNota);

            // Actualizar el arreglo y guardar en localStorage
            notas = notas.filter(function(n) {
                return n !== textoNota;
            });
            localStorage.setItem("notas", JSON.stringify(notas));
            console.log('Notas guardadas en localStorage:', notas);
        });

        // Agregar el boton eliminar dentro del <li>
        nuevaNota.appendChild(btnEliminar);

        // Agregar el <li> a la <ul>
        lista.appendChild(nuevaNota);

        // Guardar la nota en el arreglo y en localStorage
        notas.push(textoNota);
        localStorage.setItem("notas", JSON.stringify(notas));
        console.log('Nota agregada:', textoNota);
        console.log('Notas guardadas en localStorage:', notas);

        // Limpiar el input y devolver el foco
        input.value = '';
        input.focus();
    }
});


// ---- Funcion para renderizar una nota (usada al cargar desde localStorage) ----

function renderizarNota(texto) {
    // Crear el <li>
    let nuevaNota = document.createElement('li');
    nuevaNota.textContent = texto;

    // Crear el boton eliminar
    let btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar';

    btnEliminar.addEventListener('click', function() {
        lista.removeChild(nuevaNota);
        console.log('Nota eliminada:', texto);

        // Actualizar el arreglo y guardar en localStorage
        notas = notas.filter(function(n) {
            return n !== texto;
        });
        localStorage.setItem("notas", JSON.stringify(notas));
        console.log('Notas guardadas en localStorage:', notas);
    });

    nuevaNota.appendChild(btnEliminar);
    lista.appendChild(nuevaNota);
}