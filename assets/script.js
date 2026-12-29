
// Contact Form

// copy button

function copyToClipboard(elementId, buttonElement) {
    const source = document.getElementById(elementId);
    const textToCopy = source.textContent.trim();

    writeToClipboard(textToCopy).then(() => {
        showCopyResult(buttonElement, 'fa-check', 'Copied');
    }).catch((err) => {
        console.error('Could not copy text: ', err);
        // Select the text so the visitor can still copy it by hand
        window.getSelection().selectAllChildren(source);
        showCopyResult(buttonElement, 'fa-xmark', 'Copy failed');
    });
}

// The Clipboard API is missing on non-HTTPS pages and in some in-app browsers,
// and can be blocked by permissions, so fall back to the older copy command.
async function writeToClipboard(text) {
    if (navigator.clipboard) {
        try {
            await navigator.clipboard.writeText(text);
            return;
        } catch (err) {
            // Blocked: try the fallback below
        }
    }
    if (!copyWithTextarea(text)) {
        throw new Error('Copying is not available in this browser');
    }
}

function copyWithTextarea(text) {
    const previousFocus = document.activeElement;
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.readOnly = true; // Keeps the phone keyboard closed
    textarea.style.cssText = 'position:fixed;top:0;left:0;opacity:0;font-size:16px;';
    document.body.appendChild(textarea);
    textarea.focus({ preventScroll: true });
    textarea.setSelectionRange(0, text.length);
    try {
        return document.execCommand('copy');
    } catch (err) {
        return false;
    } finally {
        textarea.remove();
        if (previousFocus) previousFocus.focus({ preventScroll: true });
    }
}

function showCopyResult(buttonElement, icon, label) {
    buttonElement.innerHTML = `<i class="fa-solid ${icon}"></i> ${label}`;

    // Revert button text to "Copy" after 10 seconds, counted from the last click
    clearTimeout(buttonElement.copyResetTimer);
    buttonElement.copyResetTimer = setTimeout(() => {
        buttonElement.innerHTML = '<i class="fa-solid fa-copy"></i> Copy';
    }, 10000);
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
