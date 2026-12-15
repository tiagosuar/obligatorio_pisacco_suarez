const tabla = document.getElementById("tabla");
const cuerpo = document.getElementById("listaReservas");
const resumen = document.getElementById("resumen");
const aviso = document.getElementById("aviso");

const cliente = sessionStorage.getItem("nombre");
const reservas = cargarReservas();

function crearCelda(texto) {
  const celda = document.createElement("td");
  celda.textContent = texto;
  return celda;
}

function crearFila(reserva, numero, alCancelar) {
  const fila = document.createElement("tr");
  const celdaAccion = document.createElement("td");

  fila.appendChild(crearCelda(numero));
  fila.appendChild(crearCelda(reserva.cancha));
  fila.appendChild(crearCelda(reserva.dia));
  fila.appendChild(crearCelda(reserva.turno + ":00"));
  fila.appendChild(crearCelda("$" + reserva.precio));

  if (reserva.estado === "activa") {
    const boton = document.createElement("button");
    boton.textContent = "Cancelar";
    boton.classList.add("btn", "btn-danger", "btn-sm");
    boton.addEventListener("click", alCancelar);
    celdaAccion.appendChild(boton);
    fila.appendChild(crearCelda("Activa"));
  } else {
    fila.classList.add("text-muted");
    fila.appendChild(crearCelda("Cancelada"));
  }

  fila.appendChild(celdaAccion);
  return fila;
}

function cancelarReserva(posicion) {
  reservas[posicion].estado = "cancelada";
  guardarReservas(reservas);
  mostrarReservas();
}

function mostrarReservas() {
  let numero = 0;
  let activas = 0;
  let total = 0;

  cuerpo.innerHTML = "";

  for (let i = 0; i < reservas.length; i++) {
    if (reservas[i].cliente === cliente) {
      numero = numero + 1;
      if (reservas[i].estado === "activa") {
        activas = activas + 1;
        total = total + reservas[i].precio;
      }
      cuerpo.appendChild(crearFila(reservas[i], numero, function () {
        cancelarReserva(i);
      }));
    }
  }

  if (numero === 0) {
    tabla.classList.add("d-none");
    resumen.textContent = "";
    aviso.textContent = "No tiene reservas.";
    aviso.classList.remove("d-none");
  } else {
    tabla.classList.remove("d-none");
    aviso.classList.add("d-none");
    resumen.textContent = "Reservas activas: " + activas + ". Total a pagar: $" + total + ".";
  }
}

if (cliente === null) {
  tabla.classList.add("d-none");
  aviso.innerHTML = "";
  const enlace = document.createElement("a");
  enlace.href = "ingresar.html";
  enlace.textContent = "Ingresar";
  aviso.textContent = "Debe iniciar sesión para ver sus reservas. ";
  aviso.appendChild(enlace);
  aviso.classList.remove("d-none");
} else {
  mostrarReservas();
}