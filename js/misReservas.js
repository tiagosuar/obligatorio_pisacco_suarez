const tbodyReservas = document.querySelector("table tbody");
const STORAGE_KEY = "reservasTinas";

function obtenerReservas() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function guardarReservas(reservas) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reservas));
}

function cancelarReserva(id) {
  const reservasActualizadas = obtenerReservas().filter(
    (reserva) => String(reserva.id) !== String(id)
  );
  guardarReservas(reservasActualizadas);
  renderizarReservas();
}

function renderizarReservas() {
  if (!tbodyReservas) return;

  const reservas = obtenerReservas();
  tbodyReservas.innerHTML = "";

  if (reservas.length === 0) {
    tbodyReservas.innerHTML = `
      <tr>
        <td colspan="6" class="text-center">No tenés reservas registradas.</td>
      </tr>
    `;
    return;
  }

  reservas.forEach((reserva, index) => {
    const fila = document.createElement("tr");

    fila.innerHTML = `
      <th scope="row">${index + 1}</th>
      <td>${reserva.canchaNombre}</td>
      <td>${reserva.dia}</td>
      <td>${reserva.hora} ($${reserva.precio})</td>
      <td>
        <button type="button" class="btn btn-danger btn-sm" data-id="${reserva.id}">
          Cancelar
        </button>
      </td>
    `;

    const botonCancelar = fila.querySelector("button[data-id]");
    botonCancelar.addEventListener("click", () => {
      cancelarReserva(reserva.id);
    });

    tbodyReservas.appendChild(fila);
  });
}

document.addEventListener("DOMContentLoaded", renderizarReservas);