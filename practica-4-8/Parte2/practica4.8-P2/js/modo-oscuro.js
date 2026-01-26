const btnModo = document.getElementById("btnModo");
const body = document.body;

// Cargar preferencia guardada
if (localStorage.getItem("modo") === "oscuro") {
  activarModoOscuro();
}

btnModo.addEventListener("click", () => {
  if (body.classList.contains("dark-mode")) {
    activarModoClaro();
    localStorage.setItem("modo", "claro");
  } else {
    activarModoOscuro();
    localStorage.setItem("modo", "oscuro");
  }
});

function activarModoOscuro() {
  body.classList.add("dark-mode");
  btnModo.textContent = "Modo Claro";
  btnModo.classList.remove("btn-outline-light");
  btnModo.classList.add("btn-outline-warning");
}

function activarModoClaro() {
  body.classList.remove("dark-mode");
  btnModo.textContent = "Modo Oscuro";
  btnModo.classList.remove("btn-outline-warning");
  btnModo.classList.add("btn-outline-light");
}
