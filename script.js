// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// HERO SECTION ANIMATION
gsap.to(".hero-content", {
    opacity: 1,
    y: 0,
    duration: 1,
    ease: "power3.out"
});

gsap.to(".hero-buttons", {
    opacity: 1,
    y: 0,
    duration: 1,
    delay: 0.4,
    ease: "power3.out"
});

gsap.to(".hero-visual", {
    opacity: 1,
    y: 0,
    duration: 1,
    delay: 0.6,
    ease: "power3.out"
});

// ABOUT SECTION ANIMATION
gsap.to(".about-content", {
    scrollTrigger: {
        trigger: ".about",
        start: "top 70%",
    },
    opacity: 1,
    x: 0,
    duration: 1,
    ease: "power3.out"
});

gsap.to(".about-image", {
    scrollTrigger: {
        trigger: ".about",
        start: "top 70%",
    },
    opacity: 1,
    x: 0,
    duration: 1,
    delay: 0.2,
    ease: "power3.out"
});

// SKILLS CARDS STAGGER
gsap.from(".skill-card", {
    scrollTrigger: {
        trigger: ".skills",
        start: "top 70%",
    },
    opacity: 0,
    y: 40,
    duration: 0.8,
    stagger: 0.2,
    ease: "power3.out"
});

// PROJECTS CARDS STAGGER
gsap.from(".project-card", {
    scrollTrigger: {
        trigger: ".projects",
        start: "top 70%",
    },
    opacity: 0,
    y: 50,
    duration: 0.8,
    stagger: 0.2,
    ease: "power3.out"
});
// Handle cross-page scrolling
window.addEventListener('load', () => {
    if (window.location.hash) {
        const target = document.querySelector(window.location.hash);
        if (target) {
            setTimeout(() => {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                window.scrollTo({
                    top: target.offsetTop - navHeight,
                    behavior: 'smooth'
                });
            }, 100);
        }
    }
});
// Add this to your script.js
document.addEventListener('DOMContentLoaded', () => {
    // Check if we came from work.html with a hash (e.g., #skills)
    if (window.location.hash) {
        setTimeout(() => {
            const id = window.location.hash;
            const element = document.querySelector(id);
            if (element) {
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const pos = element.getBoundingClientRect().top + window.pageYOffset - navHeight;
                window.scrollTo({ top: pos, behavior: 'smooth' });
            }
        }, 300);
    }
});
// CONTACT SECTION
gsap.from(".contact-form", {
    scrollTrigger: {
        trigger: ".contact",
        start: "top 75%",
    },
    opacity: 0,
    y: 40,
    duration: 1,
    ease: "power3.out"
});
