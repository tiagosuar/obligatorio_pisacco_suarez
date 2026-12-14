const itemReservas = document.getElementById("itemReservas");
const itemCerrarSesion = document.getElementById("itemCerrarSesion");
const cerrarSesion = document.getElementById("cerrarSesion");

function actualizarMenu() {
  if (sessionStorage.getItem("nombre") !== null) {
    if (itemReservas !== null) {
      itemReservas.classList.remove("d-none");
    }
    if (itemCerrarSesion !== null) {
      itemCerrarSesion.classList.remove("d-none");
    }
  }
}

if (cerrarSesion !== null) {
  cerrarSesion.addEventListener("click", function () {
    sessionStorage.removeItem("nombre");
  });
}

actualizarMenu();