// Image links also work without dialog support.
const viewer = document.getElementById('viewer');
if (typeof viewer.showModal === 'function') {
  const media = viewer.querySelector('.viewer-media');
  document.querySelectorAll('[data-view]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const card = link.closest('.work');
      const film = link.dataset.view === 'film';
      const title = card?.querySelector('h3').textContent;
      viewer.querySelector('strong').textContent = film ? 'EARMS — Indoor flight test' : title;
      const item = document.createElement(film ? 'video' : 'img');
      if (film) {
        item.controls = true;
        item.setAttribute('controlslist', 'nodownload');
        item.addEventListener('contextmenu', event => event.preventDefault());
        item.playsInline = true;
        item.poster = 'figures/earms.webp';
        item.setAttribute('aria-label', 'Drone flight with radio map estimates, prediction error and flight path');
      } else {
        item.alt = card.querySelector('img').alt;
      }
      item.src = film ? 'figures/earms-flight.mp4' : link.href;
      media.replaceChildren(item);
      viewer.showModal();
      if (film) item.play().catch(() => {}); // Native controls remain available.
    });
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => {
    media.querySelector('video')?.pause();
    media.replaceChildren();
  });
}
