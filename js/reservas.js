const formulario = document.getElementById("formReserva");
const selectCancha = document.getElementById("cancha");
const selectDia = document.getElementById("dia");
const selectTurno = document.getElementById("turno");
const errorCancha = document.getElementById("errorCancha");
const errorDia = document.getElementById("errorDia");
const errorTurno = document.getElementById("errorTurno");
const precioTexto = document.getElementById("precio");
const confirmacion = document.getElementById("confirmacion");
const estado = document.getElementById("estado");
const avisoIngreso = document.getElementById("avisoIngreso");

const cliente = sessionStorage.getItem("nombre");
const reservas = cargarReservas();
let canchas = [];

function calcularPrecio(precioHora, hora) {
  if (hora >= 19) {
    return precioHora + precioHora * 20 / 100;
  }
  return precioHora;
}

function buscarCancha(lista, id) {
  for (const cancha of lista) {
    if (cancha.id === id) {
      return cancha;
    }
  }
  return null;
}

function canchaOcupada(idCancha, dia, hora) {
  for (const reserva of reservas) {
    if (reserva.estado === "activa" && reserva.canchaId === idCancha && reserva.dia === dia && reserva.turno === hora) {
      return true;
    }
  }
  return false;
}

function clienteOcupado(nombreCliente, dia, hora) {
  for (const reserva of reservas) {
    if (reserva.estado === "activa" && reserva.cliente === nombreCliente && reserva.dia === dia && reserva.turno === hora) {
      return true;
    }
  }
  return false;
}

function crearOpcion(valor, texto) {
  const opcion = document.createElement("option");
  opcion.value = valor;
  opcion.textContent = texto;
  return opcion;
}

function limpiarErrores() {
  errorCancha.textContent = "";
  errorDia.textContent = "";
  errorTurno.textContent = "";
}

function marcarError(span, texto) {
  span.textContent = texto;
}

function validarFormulario() {
  let valido = true;
  limpiarErrores();

  if (selectCancha.value === "") {
    marcarError(errorCancha, "Elija una cancha.");
    valido = false;
  }
  if (selectDia.value === "") {
    marcarError(errorDia, "Elija un día.");
    valido = false;
  }
  if (selectTurno.value === "") {
    marcarError(errorTurno, "Elija un turno.");
    valido = false;
  }

  if (valido) {
    const hora = Number(selectTurno.value);

    if (canchaOcupada(Number(selectCancha.value), selectDia.value, hora)) {
      marcarError(errorTurno, "Esa cancha ya está reservada el " + selectDia.value + " a las " + hora + ":00. Elija otro turno u otra cancha.");
      valido = false;
    } else if (clienteOcupado(cliente, selectDia.value, hora)) {
      marcarError(errorTurno, "Usted ya tiene una reserva activa el " + selectDia.value + " a las " + hora + ":00 (en otra cancha).");
      valido = false;
    }
  }

  return valido;
}

function mostrarPrecio() {
  if (selectCancha.value === "" || selectTurno.value === "") {
    precioTexto.textContent = "";
  } else {
    const cancha = buscarCancha(canchas, Number(selectCancha.value));
    const hora = Number(selectTurno.value);
    let texto = "Precio: $" + calcularPrecio(cancha.precio, hora);
    if (hora >= 19) {
      texto = texto + " (incluye recargo nocturno del 20 %)";
    }
    precioTexto.textContent = texto;
  }
}

function registrarReserva() {
  const cancha = buscarCancha(canchas, Number(selectCancha.value));
  const dia = selectDia.value;
  const hora = Number(selectTurno.value);
  const precioFinal = calcularPrecio(cancha.precio, hora);

  reservas.push({
    cliente: cliente,
    canchaId: cancha.id,
    cancha: cancha.nombre,
    dia: dia,
    turno: hora,
    precio: precioFinal,
    estado: "activa"
  });
  guardarReservas(reservas);

  formulario.reset();
  mostrarPrecio();
  confirmacion.textContent = "Reserva confirmada. Cancha: " + cancha.nombre + ". Día: " + dia + ". Turno: " + hora + ":00. Precio final: $" + precioFinal + ".";
}

async function cargarCanchas() {
  estado.textContent = "Cargando canchas...";
  try {
    const respuesta = await fetch("../data/canchas.json");
    if (!respuesta.ok) {
      throw new Error("No se encontró el archivo (código " + respuesta.status + ").");
    }
    const datos = await respuesta.json();
    canchas = datos.canchas;
    estado.textContent = "";
    for (const cancha of canchas) {
      selectCancha.appendChild(crearOpcion(cancha.id, cancha.nombre + " (" + cancha.deporte + ")"));
    }
  } catch (error) {
    estado.classList.add("text-warning");
    estado.textContent = "No se pudieron cargar las canchas. " + error.message;
  }
}

selectCancha.addEventListener("change", function () {
  limpiarErrores();
  mostrarPrecio();
});

selectDia.addEventListener("change", function () {
  limpiarErrores();
});

selectTurno.addEventListener("change", function () {
  limpiarErrores();
  mostrarPrecio();
});

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  confirmacion.textContent = "";
  if (validarFormulario()) {
    registrarReserva();
  }
});

if (cliente === null) {
  formulario.classList.add("d-none");
  avisoIngreso.classList.remove("d-none");
} else {
  cargarCanchas();
}