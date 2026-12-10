async function cargarCanchas() {
  const selectElement = document.getElementById('cancha');

  try {
    const response = await fetch('./canchas.json');
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const canchas = await response.json();

    items.forEach(item => {
      // new Option(text, value) creates an <option> element
      const option = new Option(item.name, item.id);
      selectElement.appendChild(option);
    });
  } catch (error) {
    console.error('Error loading JSON:', error);
  }
}

document.addEventListener('DOMContentLoaded', loadSelectOptions);
