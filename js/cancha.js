const lista = document.getElementById("listaCanchas");
const estado = document.getElementById("estado");
const contador = document.getElementById("contador");
const zonaFiltro = document.getElementById("zonaFiltro");
const filtro = document.getElementById("filtro");

let canchas = [];

function crearParrafo(texto) {
  const parrafo = document.createElement("p");
  parrafo.textContent = texto;
  return parrafo;
}

function crearTarjeta(cancha) {
  const tarjeta = document.createElement("article");
  const titulo = document.createElement("h3");
  const enlace = document.createElement("a");
  let textoTechada = "No";

  if (cancha.techada) {
    textoTechada = "Sí";
  }

  tarjeta.classList.add("tarjeta");
  titulo.textContent = cancha.nombre;
  enlace.textContent = "Reservar";

  if (sessionStorage.getItem("nombre") !== null) {
    enlace.href = "reservar.html";
  } else {
    enlace.href = "ingresar.html";
  }

  tarjeta.appendChild(titulo);
  tarjeta.appendChild(crearParrafo("Deporte: " + cancha.deporte));
  tarjeta.appendChild(crearParrafo("Precio por hora: $" + cancha.precio));
  tarjeta.appendChild(crearParrafo("Techada: " + textoTechada));
  tarjeta.appendChild(enlace);
  return tarjeta;
}

function cargarFiltro() {
  const deportes = [];

  for (const cancha of canchas) {
    if (!deportes.includes(cancha.deporte)) {
      deportes.push(cancha.deporte);
    }
  }

  for (const deporte of deportes) {
    const opcion = document.createElement("option");
    opcion.value = deporte;
    opcion.textContent = deporte;
    filtro.appendChild(opcion);
  }
}

function mostrarCanchas() {
  const elegido = filtro.value;
  let cantidad = 0;

  lista.innerHTML = "";

  for (const cancha of canchas) {
    if (elegido === "todos" || cancha.deporte === elegido) {
      lista.appendChild(crearTarjeta(cancha));
      cantidad = cantidad + 1;
    }
  }

  contador.textContent = "Mostrando " + cantidad + " de " + canchas.length + " canchas.";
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
    cargarFiltro();
    zonaFiltro.classList.remove("d-none");
    mostrarCanchas();
  } catch (error) {
    estado.classList.add("text-warning");
    estado.textContent = "No se pudieron cargar las canchas. Intente nuevamente más tarde.";
  }
}

filtro.addEventListener("change", function () {
  mostrarCanchas();
});

cargarCanchas();