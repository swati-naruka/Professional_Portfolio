/* =============================================
   SWATI PORTFOLIO — ANIMATIONS & INTERACTIONS
   ============================================= */

(function () {
    'use strict';

    // ---- Typewriter Effect ----
    const typewriterEl = document.getElementById('typewriter');
    const phrases = [
        'Web Developer (MERN)',
        'Frontend Developer',
        'Backend Developer',
        'Full-Stack Engineer',
        'UI Enthusiast'
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect() {
        const current = phrases[phraseIndex];

        if (isDeleting) {
            typewriterEl.textContent = current.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typewriterEl.textContent = current.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = isDeleting ? 40 : 80;

        if (!isDeleting && charIndex === current.length) {
            speed = 2000; // pause at end
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            speed = 400;
        }

        setTimeout(typeEffect, speed);
    }

    if (typewriterEl) {
        typeEffect();
    }

    // ---- Cursor Glow Follow ----
    const cursorGlow = document.getElementById('cursorGlow');
    if (cursorGlow) {
        document.addEventListener('mousemove', function (e) {
            cursorGlow.style.left = e.clientX + 'px';
            cursorGlow.style.top = e.clientY + 'px';
        });
    }

    // ---- 3D Tilt on Hero Image ----
    const heroImage = document.getElementById('heroImage');
    if (heroImage) {
        const heroSection = document.querySelector('.hero');
        heroSection.addEventListener('mousemove', function (e) {
            const rect = heroImage.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            const rotateY = ((e.clientX - centerX) / rect.width) * 20;
            const rotateX = ((centerY - e.clientY) / rect.height) * 20;
            heroImage.style.transform =
                'rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg)';
        });

        heroSection.addEventListener('mouseleave', function () {
            heroImage.style.transform = 'rotateX(0deg) rotateY(0deg)';
        });
    }

    // ---- 3D Tilt on Cards ----
    function addTilt(selector) {
        document.querySelectorAll(selector).forEach(function (card) {
            card.addEventListener('mousemove', function (e) {
                var rect = card.getBoundingClientRect();
                var x = e.clientX - rect.left;
                var y = e.clientY - rect.top;
                var centerX = rect.width / 2;
                var centerY = rect.height / 2;
                var rotateX = ((centerY - y) / centerY) * 8;
                var rotateY = ((x - centerX) / centerX) * 8;
                card.style.transform =
                    'perspective(1000px) rotateX(' +
                    rotateX +
                    'deg) rotateY(' +
                    rotateY +
                    'deg) translateY(-10px)';
            });
            card.addEventListener('mouseleave', function () {
                card.style.transform =
                    'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
            });
        });
    }

    addTilt('.service-card');
    addTilt('.project-card');
    addTilt('.cert-card');

    // ---- Scroll Reveal (Intersection Observer) ----
    var reveals = document.querySelectorAll('.reveal');
    if (reveals.length) {
        var observer = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                    }
                });
            },
            { threshold: 0.15 }
        );
        reveals.forEach(function (el) {
            observer.observe(el);
        });
    }

    // ---- Navbar scroll effect ----
    var navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // ---- Navbar active link on scroll ----
    var sections = document.querySelectorAll('section[id]');
    var navLinks = document.querySelectorAll('.nav-link');
    window.addEventListener('scroll', function () {
        var scrollPos = window.scrollY + 150;
        sections.forEach(function (section) {
            var top = section.offsetTop;
            var height = section.offsetHeight;
            var id = section.getAttribute('id');
            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(function (link) {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });

    // ---- Mobile nav toggle ----
    var navToggle = document.getElementById('navToggle');
    var navLinksContainer = document.querySelector('.nav-links');
    if (navToggle && navLinksContainer) {
        navToggle.addEventListener('click', function () {
            navLinksContainer.classList.toggle('open');
        });
        // close menu on link click
        navLinksContainer.querySelectorAll('.nav-link').forEach(function (link) {
            link.addEventListener('click', function () {
                navLinksContainer.classList.remove('open');
            });
        });
    }

    // ---- Skill items stagger animation ----
    var skillItems = document.querySelectorAll('.skill-item');
    if (skillItems.length) {
        var skillObserver = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        var items =
                            entry.target.querySelectorAll('.skill-item');
                        items.forEach(function (item, i) {
                            setTimeout(function () {
                                item.style.opacity = '1';
                                item.style.transform = 'translateY(0)';
                            }, i * 80);
                        });
                        skillObserver.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.2 }
        );
        var skillOrbit = document.querySelector('.skills-orbit');
        if (skillOrbit) {
            // Set initial hidden state
            skillItems.forEach(function (item) {
                item.style.opacity = '0';
                item.style.transform = 'translateY(30px)';
                item.style.transition =
                    'opacity 0.5s cubic-bezier(0.4,0,0.2,1), transform 0.5s cubic-bezier(0.4,0,0.2,1)';
            });
            skillObserver.observe(skillOrbit);
        }
    }
})();
