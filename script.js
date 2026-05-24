/* ============================================
   BABY SHOWER INVITATION - JAVASCRIPT
   GSAP Animations & Interactive Elements
   ============================================ */

// Register ScrollTrigger with GSAP
gsap.registerPlugin(ScrollTrigger);

// ============================================
// SPLASH SCREEN SEQUENCE
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const splashScreen = document.getElementById('splash-screen');
    const splashVideo = document.getElementById('splash-video');
    const mainContent = document.getElementById('main-content');

    // Handle video end or timeout
    function hideSplashScreen() {
        const tl = gsap.timeline();
        
        tl.to(splashScreen, {
            opacity: 0,
            duration: 1.5,
            ease: 'power2.inOut',
            onComplete: function() {
                splashScreen.style.display = 'none';
                splashScreen.style.pointerEvents = 'none';
            }
        });

        // Fade in main content
        tl.to(mainContent, {
            opacity: 1,
            duration: 1.5,
            ease: 'power2.inOut'
        }, 0); // Start at the same time as splash fade out

        // Trigger entrance animations after splash screen fades
        initializeEntranceAnimations();
    }

    // Video end event
    if (splashVideo) {
        splashVideo.addEventListener('ended', hideSplashScreen);
        
        // Fallback timeout (4 seconds)
        setTimeout(function() {
            if (splashScreen.style.display !== 'none') {
                hideSplashScreen();
            }
        }, 4000);

        // Attempt to play video
        splashVideo.play().catch(function(error) {
            console.warn('Video autoplay failed, showing splash screen for 4 seconds:', error);
        });
    }
});

// ============================================
// ENTRANCE ANIMATIONS
// ============================================

function initializeEntranceAnimations() {
    const tl = gsap.timeline();
    
    // Stagger in the hero section
    const heroElements = document.querySelectorAll('.section-hero .please-join, .section-hero .main-title, .section-hero .divider-horizontal, .section-hero .honoree-container');
    
    tl.to(heroElements, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        stagger: 0.1
    }, 0);

    // Carriage entrance with subtle upward drift
    const carriageContainer = document.querySelector('.carriage-container');
    if (carriageContainer) {
        tl.fromTo(carriageContainer,
            {
                opacity: 0,
                y: 30
            },
            {
                opacity: 1,
                y: 0,
                duration: 1.2,
                ease: 'power2.out'
            },
            0.3
        );
    }

    // Tagline and info cards
    const tagline = document.querySelector('.tagline');
    const infoCards = document.querySelectorAll('.info-card');
    
    tl.to(tagline, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out'
    }, 0.5);

    tl.to(infoCards, {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power2.out',
        stagger: 0.1
    }, 0.7);

    // Initialize scroll animations after entrance is complete
    setTimeout(initializeScrollAnimations, tl.duration() * 1000);
}

// Set initial state for entrance animations
gsap.set('.section-hero .please-join, .section-hero .main-title, .section-hero .divider-horizontal, .section-hero .honoree-container, .tagline, .info-card', {
    opacity: 0,
    y: 20
});

// ============================================
// SCROLL ANIMATIONS
// ============================================

function initializeScrollAnimations() {
    // Ribbon Divider fade in
    gsap.to('.ribbon-divider', {
        opacity: 1,
        y: 0,
        scrollTrigger: {
            trigger: '.ribbon-divider',
            start: 'top 80%',
            toggleActions: 'play none none none',
            once: true
        },
        duration: 1,
        ease: 'power2.out'
    });

    // Details Section
    gsap.set('.section-details', { opacity: 0, y: 30 });
    gsap.to('.section-details', {
        opacity: 1,
        y: 0,
        scrollTrigger: {
            trigger: '.section-details',
            start: 'top 80%',
            toggleActions: 'play none none none',
            once: true
        },
        duration: 1,
        ease: 'power2.out'
    });

    // Stagger detail items
    const detailItems = document.querySelectorAll('.detail-item');
    gsap.set(detailItems, { opacity: 0, y: 20 });
    gsap.to(detailItems, {
        opacity: 1,
        y: 0,
        scrollTrigger: {
            trigger: '.details-content',
            start: 'top 75%',
            toggleActions: 'play none none none',
            once: true
        },
        duration: 0.8,
        ease: 'power2.out',
        stagger: 0.15
    });

    // Gifts Section
    gsap.set('.section-gifts', { opacity: 0, y: 30 });
    gsap.to('.section-gifts', {
        opacity: 1,
        y: 0,
        scrollTrigger: {
            trigger: '.section-gifts',
            start: 'top 80%',
            toggleActions: 'play none none none',
            once: true
        },
        duration: 1,
        ease: 'power2.out'
    });

    // Gifts header and text
    const giftsHeader = document.querySelector('.gifts-header');
    const giftsText = document.querySelector('.gifts-text');
    gsap.set([giftsHeader, giftsText], { opacity: 0, y: 15 });
    
    gsap.to(giftsHeader, {
        opacity: 1,
        y: 0,
        scrollTrigger: {
            trigger: '.gifts-header',
            start: 'top 75%',
            toggleActions: 'play none none none',
            once: true
        },
        duration: 0.8,
        ease: 'power2.out'
    });

    gsap.to(giftsText, {
        opacity: 1,
        y: 0,
        scrollTrigger: {
            trigger: '.gifts-text',
            start: 'top 75%',
            toggleActions: 'play none none none',
            once: true
        },
        duration: 0.8,
        ease: 'power2.out',
        delay: 0.15
    });

    // Cards Section
    gsap.set('.section-cards', { opacity: 0, y: 30 });
    gsap.to('.section-cards', {
        opacity: 1,
        y: 0,
        scrollTrigger: {
            trigger: '.section-cards',
            start: 'top 80%',
            toggleActions: 'play none none none',
            once: true
        },
        duration: 1,
        ease: 'power2.out'
    });

    // Stagger card entrance
    const cards = document.querySelectorAll('.card');
    gsap.set(cards, { opacity: 0, y: 25 });
    gsap.to(cards, {
        opacity: 1,
        y: 0,
        scrollTrigger: {
            trigger: '.cards-container',
            start: 'top 75%',
            toggleActions: 'play none none none',
            once: true
        },
        duration: 0.8,
        ease: 'power2.out',
        stagger: 0.15
    });

    // Floating animation for all bows (continuous)
    const bows = document.querySelectorAll('.bow-image, .ribbon-bow-image');
    bows.forEach(function(bow) {
        // Already handled by CSS animation, but can enhance with GSAP if needed
        gsap.to(bow, {
            y: -8,
            duration: 3,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut'
        });
    });
}

// ============================================
// RIBBON DIVIDER INITIAL STATE
// ============================================
gsap.set('.ribbon-divider', { opacity: 0, y: 20 });

// ============================================
// SMOOTH SCROLL ENHANCEMENTS
// ============================================

// Add subtle parallax to carriage on scroll
gsap.to('.carriage-container', {
    y: -50,
    scrollTrigger: {
        trigger: '.section-hero',
        start: 'top top',
        end: 'bottom center',
        scrub: 0.5,
        markers: false
    },
    ease: 'none'
});

// ============================================
// RSVP FORM INTERACTIONS
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    const formInputs = document.querySelectorAll('.rsvp-form input, .form-field label');
    
    formInputs.forEach(function(input) {
        input.addEventListener('focus', function() {
            if (this.tagName === 'INPUT') {
                gsap.to(this, {
                    boxShadow: '0 0 0 3px rgba(26, 26, 26, 0.1)',
                    duration: 0.3
                });
            }
        });

        input.addEventListener('blur', function() {
            if (this.tagName === 'INPUT') {
                gsap.to(this, {
                    boxShadow: 'none',
                    duration: 0.3
                });
            }
        });
    });
});

// ============================================
// WINDOW RESIZE HANDLER (ScrollTrigger refresh)
// ============================================

window.addEventListener('resize', function() {
    ScrollTrigger.getAll().forEach(function(trigger) {
        trigger.refresh();
    });
});

// ============================================
// HANDLE MOBILE INTERACTIONS
// ============================================

// Prevent double-tap zoom on form elements
const formElements = document.querySelectorAll('input, textarea, label');
formElements.forEach(function(element) {
    element.addEventListener('touchend', function(e) {
        e.preventDefault();
    }, false);
});

// ============================================
// ACCESSIBILITY: PREFERS-REDUCED-MOTION
// ============================================

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (prefersReducedMotion.matches) {
    // Reduce all animation durations to near-instant
    gsap.globalTimeline.timeScale(10);
    
    // Kill scroll-based animations
    ScrollTrigger.getAll().forEach(function(trigger) {
        trigger.disable();
    });
}

// ============================================
// PAGE LOAD LOGGING
// ============================================

console.log('Baby Shower Invitation loaded successfully');
console.log('Assets expected: video.mp4, carriage.png, bow_1.png, bow_2.png, logo.png');