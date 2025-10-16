// Mostrar y ocultar sección "Sobre mí"
document.getElementById("aboutBtn").addEventListener("click", function() {
  const aboutSection = document.getElementById("about");
  aboutSection.classList.toggle("hidden");
  aboutSection.scrollIntoView({ behavior: "smooth" });
});

