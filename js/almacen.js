function cargarReservas() {
  return JSON.parse(localStorage.getItem("reservas")) || [];
}

function guardarReservas(lista) {
  localStorage.setItem("reservas", JSON.stringify(lista));
}