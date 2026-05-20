document.addEventListener('DOMContentLoaded', () => {
    gsap.registerPlugin(ScrollTrigger);

    // 1. Initialize Lenis Smooth Scroll
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        smoothTouch: false,
        touchMultiplier: 2,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // 2. Custom Cursor - Using quickTo for ultimate smoothness
    const cursor = document.querySelector('.custom-cursor');
    const follower = document.querySelector('.cursor-follower');

    const xTo = gsap.quickTo(cursor, "x", {duration: 0.4, ease: "power3"}),
          yTo = gsap.quickTo(cursor, "y", {duration: 0.4, ease: "power3"}),
          xfTo = gsap.quickTo(follower, "x", {duration: 0.8, ease: "power3"}),
          yfTo = gsap.quickTo(follower, "y", {duration: 0.8, ease: "power3"});

    window.addEventListener('mousemove', (e) => {
        xTo(e.clientX);
        yTo(e.clientY);
        xfTo(e.clientX - 15);
        yfTo(e.clientY - 15);
    });

    // Cursor Interactions
    const interactives = document.querySelectorAll('a, button, .menu-item, input, select');
    interactives.forEach(el => {
        el.addEventListener('mouseenter', () => {
            gsap.to(cursor, { scale: 3, opacity: 0.5, duration: 0.3 });
            gsap.to(follower, { scale: 1.5, borderColor: '#D4AF37', duration: 0.3 });
        });
        el.addEventListener('mouseleave', () => {
            gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.3 });
            gsap.to(follower, { scale: 1, borderColor: 'rgba(212, 175, 55, 0.3)', duration: 0.3 });
        });
    });

    // 3. Preloader & Atmospheric Particles
    const preloader = document.getElementById('preloader');
    const loaderLiquid = document.querySelector('.loader-liquid');
    const atmosphere = document.querySelector('.atmosphere');

    // Create Atmospheric Particles
    for(let i = 0; i < 50; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        atmosphere.appendChild(p);
        
        gsap.set(p, {
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            scale: Math.random() * 2
        });

        gsap.to(p, {
            y: "-=100",
            x: "+=" + (Math.random() - 0.5) * 100,
            opacity: 0,
            duration: 5 + Math.random() * 5,
            repeat: -1,
            ease: "none",
            delay: Math.random() * 5
        });
    }

    const tlLoader = gsap.timeline();

    // Steam Animation
    gsap.to('.loader-steam', {
        y: -40,
        x: (i) => (i - 1) * 10,
        opacity: (i) => 0.5 - (i * 0.1),
        duration: 2,
        repeat: -1,
        stagger: 0.5,
        ease: "power1.out"
    });

    tlLoader.to(loaderLiquid, {
        height: "100%",
        duration: 3.5,
        ease: "power1.inOut",
        onComplete: () => {
            const revealTl = gsap.timeline();
            
            revealTl.to(preloader, {
                yPercent: -100,
                duration: 1.5,
                ease: "expo.inOut"
            })
            .from('.hero-brand-lockup', {
                scale: 0.8,
                opacity: 0,
                filter: "blur(30px)",
                duration: 2.5,
                ease: "expo.out"
            }, "-=0.8")
            .from('.lockup-name', {
                y: 50,
                opacity: 0,
                letterSpacing: "40px",
                duration: 2,
                ease: "expo.out"
            }, "-=2")
            .from('.lockup-top, .lockup-bottom', {
                y: 20,
                opacity: 0,
                stagger: 0.3,
                duration: 1.5,
                ease: "power2.out"
            }, "-=1.5")
            .to('.lockup-line', {
                width: "60px",
                duration: 2,
                ease: "power4.inOut"
            }, "-=1.5")
            .from('.color-glow', {
                scale: 0.5,
                opacity: 0,
                stagger: 0.2,
                duration: 3,
                ease: "power2.out"
            }, "-=2")
            .from('.hero-bg img', {
                scale: 1.8,
                opacity: 0,
                duration: 3,
                ease: "expo.out"
            }, "-=2")
            .to('.cinematic-bar', {
                height: '40px',
                duration: 1.2,
                ease: "power3.inOut"
            }, "-=1.5");
        }
    });

    // 4. GSAP MatchMedia for Responsive Animations
    let mm = gsap.matchMedia();

    mm.add("(min-width: 769px)", () => {
        // Horizontal Scroll for Desktop/Tablet
        const slides = gsap.utils.toArray('.horizontal-slide');
        const horizontalWrapper = document.querySelector('.horizontal-wrapper');

        gsap.to(slides, {
            xPercent: -100 * (slides.length - 1),
            ease: "none",
            scrollTrigger: {
                trigger: ".horizontal-container",
                pin: true,
                scrub: 1,
                end: () => "+=" + horizontalWrapper.offsetWidth
            }
        });

        // Slide Image Parallax
        slides.forEach(slide => {
            const img = slide.querySelector('img');
            gsap.from(img, {
                xPercent: 20,
                ease: "none",
                scrollTrigger: {
                    trigger: slide,
                    start: "left right",
                    end: "right left",
                    scrub: true
                }
            });
        });
    });

    mm.add("(max-width: 768px)", () => {
        // Simple fade-in for mobile slides (no pinning)
        const slides = gsap.utils.toArray('.horizontal-slide');
        slides.forEach(slide => {
            gsap.from(slide, {
                opacity: 0,
                y: 50,
                duration: 1,
                scrollTrigger: {
                    trigger: slide,
                    start: "top 80%",
                }
            });
        });
    });

    // 5. Liquid Menu Hover
    const menuItems = document.querySelectorAll('.menu-item');
    const bgImages = document.querySelectorAll('.menu-bg-image');

    menuItems.forEach((item, index) => {
        item.addEventListener('mouseenter', () => {
            bgImages.forEach(img => img.classList.remove('active'));
            bgImages[index].classList.add('active');
            
            gsap.to(bgImages[index], {
                filter: "grayscale(0) brightness(0.5) sepia(0.2)",
                duration: 1.8,
                ease: "power2.inOut"
            });

            gsap.to(item.querySelector('h3'), {
                x: 40,
                color: '#D4AF37',
                duration: 0.8,
                ease: "power2.out"
            });
        });

        item.addEventListener('mouseleave', () => {
            gsap.to(item.querySelector('h3'), {
                x: 0,
                color: '#ffffff',
                duration: 0.8,
                ease: "power2.out"
            });
        });
    });

    // 6. Gallery Mover Parallax
    const moverRows = document.querySelectorAll('.mover-row');
    moverRows.forEach((row, index) => {
        const direction = index % 2 === 0 ? -1 : 1;
        
        gsap.to(row, {
            x: (i, target) => {
                const rowWidth = target.offsetWidth;
                return direction * (rowWidth * 0.1);
            },
            ease: "none",
            scrollTrigger: {
                trigger: "#gallery",
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });
    });

    // 7. Booking Form Focus, Particle Parallax & Scroll Progress
    const bookingMonolith = document.querySelector('.booking-monolith');
    const scrollProgress = document.querySelector('.scroll-progress');
    
    window.addEventListener('scroll', () => {
        const scrollPercent = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);
        
        // Scroll Progress Bar
        if (scrollProgress) {
            gsap.to(scrollProgress, { width: (scrollPercent * 100) + "%", duration: 0.1 });
        }

        // Monolith Rotation
        if (bookingMonolith) {
            gsap.to(bookingMonolith, {
                rotationY: (scrollPercent - 0.5) * 10,
                rotationX: (scrollPercent - 0.5) * -5,
                duration: 1,
                ease: "power2.out"
            });
        }
    });

    // 8. Magnetic Navigation & Brand Lockup
    const navLinksItems = document.querySelectorAll('.nav-link');
    const brandLockup = document.querySelector('.hero-brand-lockup');

    navLinksItems.forEach(link => {
        link.addEventListener('mousemove', (e) => {
            const rect = link.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(link, {
                x: x * 0.5,
                y: y * 0.5,
                duration: 0.4,
                ease: "power2.out"
            });
        });

        link.addEventListener('mouseleave', () => {
            gsap.to(link, {
                x: 0,
                y: 0,
                duration: 0.6,
                ease: "elastic.out(1, 0.3)"
            });
        });
    });

    if (brandLockup) {
        // New Premium Logo Animation: Floating and Subtle Scale Breathing
        gsap.to(brandLockup, {
            y: "-=20",
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

        gsap.to(brandLockup, {
            scale: 1.05,
            duration: 4,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

        // Subtle shimmer on the line
        gsap.to('.lockup-line', {
            width: "120px",
            opacity: 0.8,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "power2.inOut"
        });
    }

    // 9. Mobile Menu Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navLinksContainer = document.querySelector('.nav-links');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navLinksContainer.classList.toggle('active');
        });
    }

    navLinksItems.forEach(item => {
        item.addEventListener('click', () => {
            navLinksContainer.classList.remove('active');
        });
    });

    // 10. Booking Form Submission & Cinematic Success
    const bookingForm = document.getElementById('booking-form');
    const successOverlay = document.getElementById('reservation-success');
    const dateInput = document.querySelector('input[type="date"]');

    if (dateInput) {
        const today = new Date().toISOString().split("T")[0];
        dateInput.setAttribute('min', today);
    }

    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            successOverlay.classList.add('active');
            
            const successTl = gsap.timeline();
            successTl.from('.success-glow', {
                scale: 0, opacity: 0, duration: 2, ease: "power2.out"
            })
            .from('.success-title', {
                y: 100, opacity: 0, filter: "blur(30px)", duration: 2, ease: "expo.out"
            }, "-=1.5")
            .from('.success-subtitle', {
                y: 20, opacity: 0, duration: 1, letterSpacing: "30px", ease: "power2.out"
            }, "-=1")
            .to('.success-line', {
                width: "150px", duration: 1.5, ease: "power4.inOut"
            }, "-=0.5")
            .to(successOverlay, {
                opacity: 0, duration: 1.5, delay: 4, ease: "power2.inOut",
                onComplete: () => {
                    successOverlay.classList.remove('active');
                    gsap.set(successOverlay, { opacity: 1 });
                    bookingForm.reset();
                }
            });
        });
    }

    // Entrance Animations for all sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        gsap.from(section, {
            opacity: 0,
            y: 100,
            duration: 1.5,
            ease: "power4.out",
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
            }
        });
    });
});
