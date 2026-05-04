// Initialize AOS (Animate on Scroll)
AOS.init({
  duration: 1000,
  once: true,
  easing: 'ease-out-cubic'
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

// Mobile menu toggle (simple version)
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn) {
  mobileMenuBtn.addEventListener('click', () => {
    // In a real app we'd show a full screen menu
    alert('Menú móvil - Implementado para demostración. En producción usaría un overlay elegante.');
  });
}

// Parallax effect on Hero Image
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const heroImg = document.querySelector('.hero-img');
  if (heroImg) {
    heroImg.style.transform = `translateY(${scrolled * 0.5}px)`;
  }
});

console.log('Lamborghini Landing Page Loaded Successfully');
