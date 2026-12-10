function mostrarSeccion(id, btnElement) {
  const seccionActiva = document.getElementById(id);
  if (!seccionActiva) return;

  // Ocultar todas las secciones y quitar animación
  const secciones = document.querySelectorAll(".seccion");
  secciones.forEach(sec => {
    sec.classList.remove("activa");
    sec.classList.remove("fade-in");
  });

  // Mostrar la nueva sección
  seccionActiva.classList.add("activa");
  
  // Forzar reflow para reiniciar la animación
  void seccionActiva.offsetWidth;
  seccionActiva.classList.add("fade-in");

  // Actualizar el estado visual del botón seleccionado
  const botones = document.querySelectorAll(".glass-nav .btn");
  const botonObjetivo = btnElement || Array.from(botones).find(btn => {
    const handler = btn.getAttribute("onclick") || "";
    return handler.includes(`'${id}'`) || handler.includes(`"${id}"`);
  });

  if (botonObjetivo) {
    botones.forEach(btn => btn.classList.remove("activa-btn"));
    botonObjetivo.classList.add("activa-btn");
  }
}
