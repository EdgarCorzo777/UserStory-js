const API_URL = "https://jsonplaceholder.typicode.com/posts";

const inputNombre = document.getElementById("inputNombre");
const inputPrecio = document.getElementById("inputPrecio");
const btnAgregar = document.getElementById("btnAgregar");
const btnSincronizar = document.getElementById("btnSincronizar");
const listaProductos = document.getElementById("listaProductos");
const mensaje = document.getElementById("mensaje");

let productos = [];

function mostrarMensaje(texto, tipo) {
  mensaje.textContent = texto;
  mensaje.className = tipo;
  setTimeout(() => (mensaje.textContent = ""), 3000);
}

function guardarEnStorage() {
  localStorage.setItem("productos", JSON.stringify(productos));
}

function renderizarProducto(producto) {
  const li = document.createElement("li");
  li.textContent = `${producto.nombre} - $${producto.precio}`;
  li.setAttribute("data-id", producto.id);

  const btnEditar = document.createElement("button");
  btnEditar.textContent = "Editar";
  btnEditar.addEventListener("click", () => editarProducto(producto, li));

  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "Eliminar";
  btnEliminar.addEventListener("click", () => eliminarProducto(producto.id, li));

  li.appendChild(btnEditar);
  li.appendChild(btnEliminar);
  listaProductos.appendChild(li);
}

function editarProducto(producto, li) {
  const nuevoNombre = prompt("Nuevo nombre:", producto.nombre);
  const nuevoPrecio = prompt("Nuevo precio:", producto.precio);

  if (!nuevoNombre || !nuevoPrecio || isNaN(Number(nuevoPrecio))) {
    mostrarMensaje("Datos inválidos para editar.", "error");
    return;
  }

  producto.nombre = nuevoNombre.trim();
  producto.precio = Number(nuevoPrecio);

  li.childNodes[0].textContent = `${producto.nombre} - $${producto.precio}`;
  guardarEnStorage();
  console.log("Producto editado:", producto);
  mostrarMensaje("Producto actualizado.", "exito");
}

function eliminarProducto(id, li) {
  listaProductos.removeChild(li);
  productos = productos.filter((p) => p.id !== id);
  guardarEnStorage();
  console.log(`Producto eliminado con id: ${id}`);
  mostrarMensaje("Producto eliminado.", "exito");
}

btnAgregar.addEventListener("click", () => {
  const nombre = inputNombre.value.trim();
  const precio = Number(inputPrecio.value);

  if (!nombre || !precio || precio <= 0) {
    mostrarMensaje("Por favor ingresa un nombre y precio válidos.", "error");
    return;
  }

  const nuevoProducto = { id: Date.now(), nombre, precio };
  productos.push(nuevoProducto);
  renderizarProducto(nuevoProducto);
  guardarEnStorage();
  console.log("Producto agregado:", nuevoProducto);
  mostrarMensaje("Producto agregado correctamente.", "exito");

  inputNombre.value = "";
  inputPrecio.value = "";
  inputNombre.focus();
});

btnSincronizar.addEventListener("click", async () => {
  await obtenerProductosAPI();
});

async function obtenerProductosAPI() {
  try {
    const response = await fetch(`${API_URL}?_limit=3`);
    if (!response.ok) throw new Error("Error al obtener datos");
    const data = await response.json();
    console.log("GET - Datos recibidos:", data);
    mostrarMensaje(`${data.length} productos obtenidos de la API.`, "exito");
  } catch (error) {
    console.error("Error GET:", error);
    mostrarMensaje("Error al conectar con la API.", "error");
  }
}

async function postProductoAPI(producto) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(producto),
    });
    const data = await response.json();
    console.log("POST - Producto enviado:", data);
  } catch (error) {
    console.error("Error POST:", error);
  }
}

async function putProductoAPI(id, producto) {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(producto),
    });
    const data = await response.json();
    console.log("PUT - Producto actualizado:", data);
  } catch (error) {
    console.error("Error PUT:", error);
  }
}

async function deleteProductoAPI(id) {
  try {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    console.log(`DELETE - Producto ${id} eliminado de la API.`);
  } catch (error) {
    console.error("Error DELETE:", error);
  }
}

const productosGuardados = localStorage.getItem("productos");
if (productosGuardados) {
  productos = JSON.parse(productosGuardados);
  console.log(`${productos.length} productos cargados desde Local Storage.`);
  productos.forEach((p) => renderizarProducto(p));
}