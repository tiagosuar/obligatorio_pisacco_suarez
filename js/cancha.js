const cancha = document.getElementById("cancha");
const turno = document.getElementById("turno");
const dia = document.getElementById("dia");

let registros = JSON.parse(localStorage.getItem("registros")) || [];

async function cargarCanchas() {
    try {
        const respuesta = await fetch('data/canchas.json');
        if (!respuesta.ok) {
            throw new Error('Error al cargar las canchas');
        }
    }

    const 
}


