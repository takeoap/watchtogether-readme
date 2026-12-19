// Without JavaScript the posters and the short film open as ordinary links.
const gallery = document.querySelector('.strip');
const rooms = [...gallery.querySelectorAll('a')];
const scene = document.querySelector('#scene');
const expand = document.querySelector('.expand');
const viewer = document.querySelector('#viewer');
const preview = document.querySelector('#preview');
const caption = document.querySelector('#caption');
const video = viewer.querySelector('video');
const play = document.querySelector('#play');
let current = 0;

function selectRoom(index) {
  rooms[current].removeAttribute('aria-current');
  current = (index + rooms.length) % rooms.length;
  const selected = rooms[current];
  selected.setAttribute('aria-current', 'true');
  const title = selected.textContent.trim();
  scene.src = selected.href;
  scene.alt = 'Orbit in ' + title;
  expand.querySelector('span').textContent = title;
  document.querySelector('#count').textContent = String(current + 1).padStart(2, '0') + ' / ' + rooms.length;
  if (viewer.open) showPreview();
  const left = selected.offsetLeft;
  if (left < gallery.scrollLeft || left + selected.offsetWidth > gallery.scrollLeft + gallery.clientWidth) {
    gallery.scrollLeft = left - (gallery.clientWidth - selected.offsetWidth) / 2;
  }
}

function showPreview() {
  preview.src = scene.src;
  preview.alt = scene.alt;
  viewer.querySelector('.arrows').hidden = false;
  preview.hidden = false;
  video.hidden = true;
  caption.textContent = expand.querySelector('span').textContent;
  if (!viewer.open) viewer.showModal();
}

if (typeof viewer.showModal === 'function') {
  expand.hidden = false;
  document.querySelector('.rooms .arrows').hidden = false;
  expand.addEventListener('click', showPreview);
  rooms.forEach((link, index) => link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const alreadySelected = current === index;
    selectRoom(index);
    if (alreadySelected || scene.getBoundingClientRect().top < -scene.height / 3) showPreview();
  }));
  document.querySelectorAll('[data-step]').forEach(button => {
    button.addEventListener('click', () => {
      selectRoom(current + Number(button.dataset.step));
      if (scene.getBoundingClientRect().top < -scene.height / 3) showPreview();
    });
  });
  function step(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    selectRoom(current + (event.key === 'ArrowLeft' ? -1 : 1));
    if (!viewer.open) rooms[current].focus({ preventScroll: true });
  }
  gallery.addEventListener('keydown', step);
  viewer.addEventListener('keydown', event => { if (!preview.hidden) step(event); });
  viewer.querySelector('button[autofocus]').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener('close', () => { video.pause(); });
  play.setAttribute('aria-haspopup', 'dialog');
  play.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    viewer.querySelector('.arrows').hidden = true;
    preview.hidden = true;
    video.hidden = false;
    caption.textContent = 'Orbit · 30 seconds';
    viewer.showModal();
    video.play().catch(() => { /* Native controls remain available. */ });
  });
}
