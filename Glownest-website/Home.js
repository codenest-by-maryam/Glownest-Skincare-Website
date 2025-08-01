const menuToggle= document.getElementById('menu-toggle');
const navMenu = document.querySelector('.navigation ul');

menuToggle.addEventListener('click', () => {
navMenu.classList.toggle('active');
});