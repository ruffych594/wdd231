export function initNav() {
  const menuBtn = document.querySelector('#menu-btn');
  const nav = document.querySelector('#main-nav');

  menuBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', isOpen);
    menuBtn.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  document.querySelector('#year').textContent = new Date().getFullYear();
  document.querySelector('#last-modified').textContent = document.lastModified;
}
