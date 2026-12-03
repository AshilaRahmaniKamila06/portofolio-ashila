
// Menutup navbar setelah menu diklik
const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
const navbarCollapse = document.querySelector('.navbar-collapse');

navLinks.forEach(function(link) {
    link.addEventListener('click', function() {
        if (navbarCollapse.classList.contains('show')) {
            bootstrap.Collapse.getOrCreateInstance(navbarCollapse).hide();
        }
    });
});

// Animasi sederhana saat elemen terlihat
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show-content');
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll(
    '.feature-card, .portfolio-card, .testimonial-card'
).forEach(element => {
    element.classList.add('hidden-content');
    observer.observe(element);
});