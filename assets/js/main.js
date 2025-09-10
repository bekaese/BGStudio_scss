// Toggle menú móvil
document.addEventListener('click', (e) => {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.querySelector('.menu');
  if (e.target === toggle) {
    menu?.classList.toggle('menu-activo');
  }
});

// Modal para .galeria-item
(function () {
  const modal = document.getElementById('imageModal');
  if (!modal) return;

  const modalImage = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalExtra = document.getElementById('modalExtra');
  const modalClose = document.getElementById('modalClose');

  document.querySelectorAll('.galeria-item').forEach(item => {
    item.addEventListener('click', () => {
      modalImage.src = item.src;
      modalImage.alt = item.alt || '';
      modalTitle.textContent = item.dataset.title || '';
      modalDesc.textContent = item.dataset.desc || '';
      modalExtra.textContent = item.dataset.extra || '';
      modal.classList.add('activo');
    });
  });

  modalClose?.addEventListener('click', () => modal.classList.remove('activo'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('activo');
  });
})();
