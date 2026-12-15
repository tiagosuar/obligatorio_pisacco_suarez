const formulario = document.getElementById("formulario");
const usuario = document.getElementById("usuario");
const password = document.getElementById("password");
const estado = document.getElementById("estado");
const enlaceReservas = document.getElementById("enlaceReservas");

function buscarUsuario(lista, nombreUsuario, clave) {
  for (const registro of lista) {
    if (registro.usuario === nombreUsuario && registro.contraseña === clave) {
      return registro;
    }
  }
  return null;
}

async function iniciarSesion() {
  try {
    const respuesta = await fetch("../data/usuarios.json");
    if (!respuesta.ok) {
      throw new Error("No se encontró el archivo.");
    }
    const datos = await respuesta.json();
    const encontrado = buscarUsuario(datos.usuarios, usuario.value, password.value);
    if (encontrado === null) {
      estado.textContent = "Usuario o contraseña incorrectos.";
    } else {
      sessionStorage.setItem("nombre", encontrado.usuario);
      estado.classList.remove("text-warning");
      estado.textContent = "Bienvenido, " + encontrado.usuario + ".";
      enlaceReservas.classList.remove("d-none");
      actualizarMenu();
      formulario.reset();
    }
  } catch (error) {
    estado.textContent = "No se pudieron cargar los usuarios. " + error.message;
  }
}

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  estado.textContent = "";
  estado.classList.add("text-warning");
  enlaceReservas.classList.add("d-none");
  let valido = true;

  if (usuario.value === "") {
    estado.textContent = "Ingrese el usuario. ";
    valido = false;
  }

  if (password.value === "") {
    estado.textContent = estado.textContent + "Ingrese la contraseña.";
    valido = false;
  }

  if (valido) {
    iniciarSesion();
  }
});