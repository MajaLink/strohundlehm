const menuBtn = document.querySelector('.menu-btn');
const dropdown = document.querySelector('.dropdown');

if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    dropdown.classList.toggle('open');
  });
}

window.addEventListener('click', (event) => {
  if (!event.target.closest('.navbar')) {
    dropdown.classList.remove('open');
  }
});
