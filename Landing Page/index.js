
function descargarApp() {
    window.open("https://www.figma.com/proto/Ac5KKZrGD9NpcaUONCuetF/Untitled?node-id=46-1352&t=awbVwRjpYYKpbMkr-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=46%3A1352", "_blank");
}

// Efecto de scroll suave para los enlaces de navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// === RACHA INTERACTIVA ===
document.querySelectorAll('.day-dot').forEach((dot, index, dots) => {
  dot.addEventListener('click', () => {
    // Activa hasta el día clickeado
    dots.forEach((d, i) => {
      d.classList.toggle('active', i <= index);
    });
    // Actualiza el contador
    const count = index + 1;
    document.getElementById('streak-number').textContent = count;
    // Pequeña animación de celebración
    if (count === 7) {
      document.getElementById('streak-number').closest('.streak-count').innerHTML = 
        `<span id="streak-number">7</span> días seguidos 🎉🔥`;
    } else {
      document.getElementById('streak-number').closest('.streak-count').innerHTML = 
        `<span id="streak-number">${count}</span> día${count > 1 ? 's' : ''} seguido${count > 1 ? 's' : ''} 🔥`;
    }
  });
});