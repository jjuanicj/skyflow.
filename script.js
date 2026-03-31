/* ====== BOTÓN DEL HERO ====== */
const boton = document.getElementById("cta-btn");
const mensaje = document.getElementById("mensaje");

boton.addEventListener("click", () => {
  mensaje.textContent = "Gracias por tu interés. Pronto nos pondremos en contacto.";
  mensaje.style.display = "block";

  setTimeout(() => {
    mensaje.style.display = "none";
  }, 3000);
});

/* ====== MENÚ MÓVIL ====== */
const btnMenu = document.getElementById("btn-menu");
const menuMobile = document.getElementById("menu-mobile");

btnMenu.addEventListener("click", () => {
  menuMobile.classList.toggle("menu-mobile-visible");
});
