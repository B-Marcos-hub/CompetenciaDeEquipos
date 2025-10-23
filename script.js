console.log("Script cargado correctamente");
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");
  if (window.scrollY > 50) {
    header.style.backgroundColor = "#084298";
  } else {
    header.style.backgroundColor = "#0b6efd";
  }
});
const boton = document.getElementById("btnAccion");
boton.addEventListener("click", () => {
  boton.textContent = "¡Gracias por hacer clic!";
  alert("¡Botón presionado!");
});