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
const form = document.getElementById("formulario");
const mensaje = document.getElementById("mensaje");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();

  if (nombre === "" || correo === "") {
    mensaje.textContent = "Por favor completa todos los campos.";
    mensaje.style.color = "red";
  } else {
    mensaje.textContent = "Formulario enviado correctamente.";
    mensaje.style.color = "green";
    form.reset();
  }
});