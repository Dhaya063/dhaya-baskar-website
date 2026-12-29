
// Contact Form

// copy button

function copyToClipboard(elementId, buttonElement) {
    var textToCopy = document.getElementById(elementId).innerText;
    navigator.clipboard.writeText(textToCopy).then(function() {
        // Change button text to "Copied"
        buttonElement.innerHTML = '<i class="fa-solid fa-check"></i> Copied';
        
        // Revert button text to "Copy" after 10 seconds
        setTimeout(function() {
            buttonElement.innerHTML = '<i class="fa-solid fa-copy"></i> Copy';
        }, 10000);
    }, function(err) {
        console.error('Could not copy text: ', err);
    });
}


// Scroll animation

document.addEventListener('DOMContentLoaded', function() {
    const animateElements = document.querySelectorAll('.animate-on-scroll');

    // Reveal as soon as an element enters the screen. A percentage threshold can
    // never be reached by sections much taller than the screen.
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            } 
        });
    }, { rootMargin: '0px 0px -10% 0px' });

    animateElements.forEach(element => {
        observer.observe(element);
    });
});


// burger menu

const burgerMenu = document.querySelector('.burger-menu');
const navLinks = document.querySelector('.nav-links');
const burgerIcon = burgerMenu.querySelector('i');

function setMenuOpen(isOpen) {
    navLinks.classList.toggle('active', isOpen);
    burgerIcon.classList.toggle('fa-times', isOpen);
    burgerIcon.classList.toggle('fa-bars', !isOpen);
    burgerMenu.setAttribute('aria-expanded', String(isOpen));
}

burgerMenu.addEventListener('click', () => {
    setMenuOpen(!navLinks.classList.contains('active'));
});

navLinks.addEventListener('click', () => setMenuOpen(false));

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navLinks.classList.contains('active')) {
        setMenuOpen(false);
        burgerMenu.focus();
    }
});
