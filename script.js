/**
 * Captain's Portfolio - JavaScript
 * Minimal Retro Theme
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initMobileMenu();
    initSmoothScroll();
    initActiveNavLink();
    initTypewriterEffect();
    initScrollAnimations();
    initSkillBars();
});

/**
 * Mobile Menu Toggle
 */
function initMobileMenu() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');

    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            
            // Animate hamburger menu
            const spans = navToggle.querySelectorAll('span');
            spans.forEach((span, index) => {
                span.style.transition = 'all 0.3s ease';
            });
        });

        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (!navToggle.contains(event.target) && !navMenu.contains(event.target)) {
                navMenu.classList.remove('active');
            }
        });
    }
}

/**
 * Smooth Scroll for Navigation Links
 */
function initSmoothScroll() {
    const navLinks = document.querySelectorAll('a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

/**
 * Active Navigation Link on Scroll
 */
function initActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    function highlightNavLink() {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLinks.forEach(link => link.classList.remove('active'));
                    navLink.classList.add('active');
                }
            }
        });
    }

    window.addEventListener('scroll', highlightNavLink);
}

/**
 * Typewriter Effect for Hero Section
 */
function initTypewriterEffect() {
    const typewriterElement = document.querySelector('.typewriter');
    
    if (typewriterElement) {
        const texts = [
            '> Hello World, I\'m Captain',
            '> Building Digital Experiences',
            '> Creating with Code'
        ];
        
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;

        function type() {
            const currentText = texts[textIndex];
            
            if (isDeleting) {
                typewriterElement.innerHTML = `<span class="prompt">></span> ${currentText.substring(0, charIndex - 1)}<span class="highlight">_</span>`;
                charIndex--;
                typingSpeed = 50;
            } else {
                typewriterElement.innerHTML = `<span class="prompt">></span> ${currentText.substring(0, charIndex + 1)}<span class="highlight">_</span>`;
                charIndex++;
                typingSpeed = 100;
            }

            if (!isDeleting && charIndex === currentText.length) {
                isDeleting = true;
                typingSpeed = 2000; // Pause at the end
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                typingSpeed = 500;
            }

            setTimeout(type, typingSpeed);
        }

        // Start typewriter effect
        type();
    }
}

/**
 * Scroll Animations with Intersection Observer
 */
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll(
        '.project-card, .skill-category, .character-card, .stats-card, .bio-card, .contact-card'
    );

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry, index) => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            entry.target.style.opacity = '1';
                            entry.target.style.transform = 'translateY(0)';
                        }, index * 100);
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        animatedElements.forEach((element, index) => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
            element.style.transition = `all 0.6s ease ${index * 0.1}s`;
            observer.observe(element);
        });
    } else {
        // Fallback for older browsers
        animatedElements.forEach(element => {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        });
    }
}

/**
 * Animate Skill Bars on Scroll
 */
function initSkillBars() {
    const skillBars = document.querySelectorAll('.progress-fill');
    
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const progress = entry.target.style.getPropertyValue('--progress');
                        entry.target.style.width = '0%';
                        setTimeout(() => {
                            entry.target.style.width = progress;
                        }, 200);
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.5
            }
        );

        skillBars.forEach(bar => {
            observer.observe(bar);
        });
    }
}

/**
 * Add hover sound effect (optional - commented out)
 * Uncomment to enable sound effects on hover
 */
// function initHoverSound() {
//     const hoverElements = document.querySelectorAll('.btn, .nav-link, .project-card, .tag, .contact-card');
//     
//     hoverElements.forEach(element => {
//         element.addEventListener('mouseenter', function() {
//             // Add sound effect logic here if needed
//         });
//     });
// }

/**
 * Current year for footer
 */
document.addEventListener('DOMContentLoaded', function() {
    const footerYear = document.querySelector('.footer p');
    if (footerYear) {
        const currentYear = new Date().getFullYear();
        footerYear.innerHTML = footerYear.innerHTML.replace('2024', currentYear);
    }
});

/**
 * Console easter egg
 */
console.log('%c Captain\'s Portfolio ', 'background: #E05D38; color: #FFF; font-size: 20px; padding: 10px;');
console.log('%c Built with ❤️ and Code ', 'background: #2C2C2C; color: #00FF00; font-size: 12px; padding: 5px;');
