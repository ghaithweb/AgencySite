/* about.js */
(function () {
  const fills = document.querySelectorAll('.skill-fill[data-width]');
  if (!fills.length) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.width = e.target.dataset.width + '%';
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.4 });
  fills.forEach(f => io.observe(f));
})();
