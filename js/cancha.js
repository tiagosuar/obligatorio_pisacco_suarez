const contenedorAcordeon = document.querySelector(".accordion.accordion-flush");

function crearItemAcordeon(cancha, index) {
  const collapseId = `collapseCancha${cancha.id || index}`;
  const headingId = `headingCancha${cancha.id || index}`;
  const estadoTecho = cancha.techada ? "Techada" : "Descubierta";

  const item = document.createElement("div");
  item.className = "accordion-item";

  item.innerHTML = `
    <h2 class="accordion-header" id="${headingId}">
      <button
        class="accordion-button collapsed"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#${collapseId}"
        aria-expanded="false"
        aria-controls="${collapseId}"
      >
        ${cancha.nombre} — ${cancha.deporte} ($${cancha.precio})
      </button>
    </h2>
    <div
      id="${collapseId}"
      class="accordion-collapse collapse"
      aria-labelledby="${headingId}"
      data-bs-parent=".accordion.accordion-flush"
    >
      <div class="accordion-body">
        <p class="mb-1"><strong>Deporte:</strong> ${cancha.deporte}</p>
        <p class="mb-1"><strong>Condición:</strong> ${estadoTecho}</p>
        <p class="mb-3"><strong>Precio por turno:</strong> $${cancha.precio}</p>
        <a href="reservar.html?canchaId=${encodeURIComponent(cancha.id)}" class="btn btn-primary btn-sm">
          Reservar esta cancha
        </a>
      </div>
    </div>
  `;

  return item;
}

async function cargarCanchas() {
  if (!contenedorAcordeon) return;

  try {
    const respuesta = await fetch("../data/canchas.json");
    if (!respuesta.ok) {
      throw new Error("No se pudo cargar canchas.json");
    }

    const data = await respuesta.json();
    const canchas = data.canchas || [];

    contenedorAcordeon.innerHTML = "";

    if (canchas.length === 0) {
      contenedorAcordeon.innerHTML = '<p class="p-3">No hay canchas disponibles.</p>';
      return;
    }

    canchas.forEach((cancha, index) => {
      contenedorAcordeon.appendChild(crearItemAcordeon(cancha, index));
    });
  } catch (error) {
    console.error("Error al cargar las canchas:", error);
    contenedorAcordeon.innerHTML =
      '<p class="p-3 text-danger">Error al cargar el listado de canchas.</p>';
  }
}

document.addEventListener("DOMContentLoaded", cargarCanchas);

