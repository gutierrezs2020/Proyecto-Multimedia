+function mostrarSeccion(id, btnElement) {
  // Ocultar todas las secciones y quitar animación
  const secciones = document.querySelectorAll(".seccion");
  secciones.forEach(sec => {
    sec.classList.remove("activa");
    sec.classList.remove("fade-in");
  });

  // Mostrar la nueva sección
  const seccionActiva = document.getElementById(id);
  seccionActiva.classList.add("activa");
  
  // Forzar reflow para reiniciar la animación
  void seccionActiva.offsetWidth;
  seccionActiva.classList.add("fade-in");

  // Actualizar el estado visual del botón seleccionado
  if (btnElement) {
    const botones = document.querySelectorAll(".glass-nav .btn");
    botones.forEach(btn => btn.classList.remove("activa-btn"));
    btnElement.classList.add("activa-btn");
  }
}
