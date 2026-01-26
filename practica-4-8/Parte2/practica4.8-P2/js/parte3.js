// ===============================
// 1️⃣ RELOJ DIGITAL
// ===============================
const reloj = document.getElementById("reloj");

if (reloj) {
  function actualizarReloj() {
    const ahora = new Date();
    const h = String(ahora.getHours()).padStart(2, "0");
    const m = String(ahora.getMinutes()).padStart(2, "0");
    const s = String(ahora.getSeconds()).padStart(2, "0");

    reloj.textContent = `🕒 ${h}:${m}:${s}`;
  }

  setInterval(actualizarReloj, 1000);
  actualizarReloj();
}

// ===============================
// 2️⃣ CONTADOR DEL CARRUSEL
// ===============================
const contadorCarrusel = document.getElementById("contadorCarrusel");
const carrusel = document.getElementById("carouselPosters");
let contador = 0;

if (carrusel && contadorCarrusel) {
  carrusel.addEventListener("slid.bs.carousel", () => {
    contador++;
    contadorCarrusel.textContent =
      `🖱️ Interacciones con el carrusel: ${contador}`;
  });
}

// ===============================
// 3️⃣ SELECTOR DE COLOR → FONDO DE LA PÁGINA
// (simple, SIN localStorage, como pedías)
// ===============================
const selectorColor = document.getElementById("colorTabla");

if (selectorColor) {
  selectorColor.addEventListener("input", () => {
    document.body.style.backgroundColor = selectorColor.value;
  });
}
