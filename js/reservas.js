async function cargarCanchas() {
    try {
        const respuesta = await fetch('data/canchas.json');
        if (!respuesta.ok) {
            throw new Error('Error al cargar las canchas');
        }
    }

    const 
}