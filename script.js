// Elements
const intro = document.getElementById('intro');
const hero = document.getElementById('hero');
const gallery = document.getElementById('gallery');
const closing = document.getElementById('closing');
const fadeElements = document.querySelectorAll('.fade');

// Intro tap event
intro.addEventListener('click', () => {
    intro.classList.add('hidden');
    setTimeout(() => { hero.classList.add('visible'); }, 500);
    setTimeout(() => { gallery.classList.add('visible'); }, 1500);
    setTimeout(() => { closing.classList.add('visible'); }, 2500);

    // Animate gallery items
    fadeElements.forEach((el, i) => {
        setTimeout(() => {
            el.classList.add('visible');
        }, 500 + i*500);
    });
});