// The mascot looks at the pointer.
const pal = document.querySelector('.pal');
if (pal && matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) {
  const eye = pal.querySelector('.eye');
  addEventListener('pointermove', (e) => {
    const b = pal.getBoundingClientRect();
    const x = e.clientX - (b.left + b.width / 2), y = e.clientY - (b.top + b.height / 2);
    const d = Math.hypot(x, y) || 1, k = Math.min(5, d / 40);
    eye.style.transform = `translate(${(x / d) * k}px, ${(y / d) * k}px)`;
  }, { passive: true });
}
