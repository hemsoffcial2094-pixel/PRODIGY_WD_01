// ==========================================
// 1. SCROLL INTERACTION
// ==========================================
// Target the navigation bar
const navbar = document.getElementById('navbar');

// Listen for window scroll to toggle the "scrolled" style class
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// ==========================================
// 2. MOBILE HAMBURGER MENU INTERACTION
// ==========================================
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

// Toggle active CSS classes when hamburger icon is clicked
menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  navLinks.classList.toggle('active');
});

// Close the mobile menu drawer automatically after clicking a link
const links = document.querySelectorAll('.nav-links a');
links.forEach(link => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    navLinks.classList.remove('active');
  });
});