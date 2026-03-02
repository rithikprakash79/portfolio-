// Fade-in on scroll
const faders = document.querySelectorAll('.fade-in');
window.addEventListener('scroll', () => {
    faders.forEach(fader => {
        const top = fader.getBoundingClientRect().top;
        const trigger = window.innerHeight - 100;
        if(top < trigger) fader.classList.add('visible');
    });
});

// Form submission alert
document.querySelector("form").addEventListener("submit", function(e){
    e.preventDefault();
    alert("Thank you! Our team will contact you soon.");
});

// Mobile hamburger menu
const hamburger = document.getElementById('hamburger');
const navUl = document.querySelector('nav ul');
hamburger.addEventListener('click', () => { navUl.classList.toggle('show'); });