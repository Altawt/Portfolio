const menuToggle = document.querySelector('.menu-toggle');
const navMenu = document.querySelector('.nav-menu');

menuToggle.addEventListener('click', () => {
  navMenu.classList.toggle('open');
});

fetch('gradient.json')
  .then(response => response.json())
  .then(data => {
    document.body.style.background = `linear-gradient(135deg, ${data.colors.join(', ')})`;
  })
  .catch(error => console.error('Error loading gradient data:', error));