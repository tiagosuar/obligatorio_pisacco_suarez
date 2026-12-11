const selectCancha = document.getElementById("cancha");
const selectDia = document.getElementById("Dia");
const selectHora = document.getElementById("Hora");
const formReserva = document.querySelector("form");

const STORAGE_KEY = "reservasTinas";
let canchasDisponibles = [];

function obtenerReservas() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function guardarReservas(reservas) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reservas));
}

async function cargarCanchas() {
  try {
    const respuesta = await fetch("../data/canchas.json");
    if (!respuesta.ok) {
      throw new Error("No se pudo cargar canchas.json");
    }

    const data = await respuesta.json();
    canchasDisponibles = data.canchas || [];

    selectCancha.innerHTML = '<option value="">Seleccioná una cancha</option>';

    canchasDisponibles.forEach((cancha) => {
      const option = document.createElement("option");
      option.value = cancha.id;
      option.textContent = `${cancha.nombre} (${cancha.deporte}) - $${cancha.precio}`;
      selectCancha.appendChild(option);
    });
  } catch (error) {
    console.error("Error al cargar canchas:", error);
    selectCancha.innerHTML = '<option value="">Error al cargar canchas</option>';
  }
}

function manejarReserva(event) {
  event.preventDefault();

  const canchaId = selectCancha.value;
  const dia = selectDia.value;
  const hora = selectHora.value;

  if (!canchaId || !dia || !hora) {
    alert("Completá cancha, día y hora.");
    return;
  }

  const canchaSeleccionada = canchasDisponibles.find(
    (c) => String(c.id) === String(canchaId)
  );

  if (!canchaSeleccionada) {
    alert("La cancha seleccionada no es válida.");
    return;
  }

  const reservas = obtenerReservas();

  const yaReservada = reservas.some(
    (r) =>
      String(r.canchaId) === String(canchaId) &&
      r.dia === dia &&
      r.hora === hora
  );

  if (yaReservada) {
    alert(`Ya existe una reserva para ${canchaSeleccionada.nombre} el ${dia} a las ${hora}.`);
    return;
  }

  const nuevaReserva = {
    id: Date.now(),
    canchaId: canchaSeleccionada.id,
    canchaNombre: canchaSeleccionada.nombre,
    deporte: canchaSeleccionada.deporte,
    precio: canchaSeleccionada.precio,
    dia,
    hora
  };

  reservas.push(nuevaReserva);
  guardarReservas(reservas);

  alert("Reserva registrada con éxito.");
  formReserva.reset();
}

document.addEventListener("DOMContentLoaded", () => {
  cargarCanchas();
  if (formReserva) {
    formReserva.addEventListener("submit", manejarReserva);
  }
});   