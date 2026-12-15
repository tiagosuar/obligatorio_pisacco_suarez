const itemReservar = document.getElementById("itemReservar");
const itemReservas = document.getElementById("itemReservas");
const itemIngresar = document.getElementById("itemIngresar");
const itemNombre = document.getElementById("itemNombre");
const nombreCliente = document.getElementById("nombreCliente");
const itemSalir = document.getElementById("itemSalir");
const salir = document.getElementById("salir");

function actualizarMenu() {
  const nombre = sessionStorage.getItem("nombre");
  if (nombre !== null) {
    itemReservar.classList.remove("d-none");
    itemReservas.classList.remove("d-none");
    itemIngresar.classList.add("d-none");
    nombreCliente.textContent = nombre;
    itemNombre.classList.remove("d-none");
    itemSalir.classList.remove("d-none");
  }
}

salir.addEventListener("click", function () {
  sessionStorage.removeItem("nombre");
});

actualizarMenu();