// Navbar background toggling on scroll
const navbar = document.getElementById('navbar');
function updateNavbar() {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', updateNavbar, { passive: true });
updateNavbar();

// Scroll-driven contour line: redraw path based on scroll progress
const contourPath = document.querySelector('.contour-line');
function updateContour() {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? window.scrollY / docHeight : 0;
  const amplitude = 15 + progress * 10;
  const y1 = 50;
  const y2 = 100;
  const d = `M 20 0 Q ${20 + amplitude} ${y1 * 0.5}, ${20 - amplitude} ${y1} Q ${20 - amplitude * 1.4} ${ (y1+y2) * 0.55 }, 20 ${y2}`;
  if (contourPath) contourPath.setAttribute('d', d);
}
window.addEventListener('scroll', updateContour, { passive: true });
updateContour();
