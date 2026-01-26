// ===============================
// ARRAY DE USUARIOS
// ===============================
const arrayUsuarios = [];

// ===============================
// ELEMENTOS DEL FORMULARIO
// ===============================
const form = document.querySelector("#contacto form");
const inputNombre = document.getElementById("nombre");
const inputEmail = document.getElementById("email");
const generoFav = document.getElementById("generoFav");
const checkboxNews = document.getElementById("news");

// ===============================
// TOASTS
// ===============================
const toastLimpiar = new bootstrap.Toast(
  document.getElementById("toastLimpiar")
);
const toastExito = new bootstrap.Toast(
  document.getElementById("toastExito")
);

// ===============================
// BOTÓN LIMPIAR FORMULARIO
// ===============================
document.getElementById("btnLimpiar").addEventListener("click", () => {
  form.reset();
  toastLimpiar.show();
});

// ===============================
// ENVÍO DEL FORMULARIO
// ===============================
form.addEventListener("submit", function (event) {
     //debugger; // ← breakpoint forzado

  // ===============================
  // VALIDACIÓN 1: Nombre solo letras
  // ===============================
  const nombreRegex = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;

  if (!nombreRegex.test(inputNombre.value)) {
    alert("El nombre no puede contener números ni caracteres especiales.");
    event.preventDefault();
    return;
  }

  // ===============================
  // VALIDACIÓN 2: Checkbox obligatorio
  // ===============================
  if (!checkboxNews.checked) {
    alert("Debes aceptar recibir novedades.");
    event.preventDefault();
    return;
  }

  // ===============================
  // TODO CORRECTO → CREAR USUARIO
  // ===============================
  event.preventDefault(); // evitamos recarga

  const usuario = {
    nombre: inputNombre.value,
    email: inputEmail.value,
    genero: generoFav.value,
    aceptaNovedades: checkboxNews.checked
  };

  arrayUsuarios.push(usuario);
  console.table(arrayUsuarios);

  toastExito.show();
  form.reset();
});
