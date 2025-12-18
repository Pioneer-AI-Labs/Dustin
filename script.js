// Mobile Menu Toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');

        // Animate hamburger icon
        const spans = hamburger.querySelectorAll('span');
        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });
}

// Close mobile menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// Navbar scroll effect
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
});

// Scroll Animation Observer (AOS-like)
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
        }
    });
}, observerOptions);

// Observe all elements with data-aos attribute
const animatedElements = document.querySelectorAll('[data-aos]');
animatedElements.forEach(el => observer.observe(el));

// Add to Cart functionality
const addToCartButtons = document.querySelectorAll('.btn-add');
let cart = [];

addToCartButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();

        // Get board info
        const card = this.closest('.board-card');
        const boardName = card.querySelector('.board-name').textContent;
        const boardPrice = card.querySelector('.board-price').textContent;

        // Add to cart array
        cart.push({ name: boardName, price: boardPrice });

        // Visual feedback
        const originalText = this.textContent;
        this.textContent = 'Added!';
        this.style.background = 'linear-gradient(135deg, #10b981, #059669)';

        // Create floating notification
        const notification = document.createElement('div');
        notification.textContent = `${boardName} added to cart!`;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 20px;
            background: linear-gradient(135deg, #667eea, #764ba2);
            color: white;
            padding: 1rem 2rem;
            border-radius: 50px;
            font-weight: 600;
            box-shadow: 0 10px 30px rgba(102, 102, 255, 0.3);
            z-index: 10000;
            animation: slideInRight 0.3s ease, slideOutRight 0.3s ease 2.7s;
        `;

        document.body.appendChild(notification);

        // Reset button after 2 seconds
        setTimeout(() => {
            this.textContent = originalText;
            this.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)';
        }, 2000);

        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.remove();
        }, 3000);

        console.log('Cart:', cart);
    });
});

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Contact Form Handling
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Get form data
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);

        // Show success message
        const submitButton = this.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;

        submitButton.textContent = 'Sending...';
        submitButton.style.opacity = '0.7';

        // Simulate form submission
        setTimeout(() => {
            submitButton.textContent = 'Message Sent!';
            submitButton.style.background = 'linear-gradient(135deg, #10b981, #059669)';

            // Create success notification
            const notification = document.createElement('div');
            notification.innerHTML = `
                <div style="text-align: center;">
                    <div style="font-size: 3rem; margin-bottom: 1rem;">🎉</div>
                    <div style="font-size: 1.5rem; font-weight: 700; margin-bottom: 0.5rem;">Welcome to the crew!</div>
                    <div style="color: rgba(255,255,255,0.8);">We'll be in touch soon with your board recommendations.</div>
                </div>
            `;
            notification.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: linear-gradient(135deg, rgba(30, 41, 59, 0.98), rgba(51, 65, 85, 0.98));
                backdrop-filter: blur(20px);
                border: 2px solid rgba(102, 102, 255, 0.5);
                color: white;
                padding: 3rem;
                border-radius: 30px;
                box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
                z-index: 10001;
                min-width: 400px;
                animation: scaleIn 0.3s ease;
            `;

            // Add backdrop
            const backdrop = document.createElement('div');
            backdrop.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.7);
                z-index: 10000;
                animation: fadeIn 0.3s ease;
            `;

            document.body.appendChild(backdrop);
            document.body.appendChild(notification);

            // Reset form
            this.reset();

            // Remove notification and reset button after 4 seconds
            setTimeout(() => {
                backdrop.style.animation = 'fadeOut 0.3s ease';
                notification.style.animation = 'scaleOut 0.3s ease';

                setTimeout(() => {
                    backdrop.remove();
                    notification.remove();
                    submitButton.textContent = originalText;
                    submitButton.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)';
                    submitButton.style.opacity = '1';
                }, 300);
            }, 4000);

        }, 1500);

        console.log('Form submitted:', data);
    });
}

// Add modal animations
const modalStyle = document.createElement('style');
modalStyle.textContent = `
    @keyframes scaleIn {
        from {
            transform: translate(-50%, -50%) scale(0.7);
            opacity: 0;
        }
        to {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
    }

    @keyframes scaleOut {
        from {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
        to {
            transform: translate(-50%, -50%) scale(0.7);
            opacity: 0;
        }
    }

    @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
    }

    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(modalStyle);

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Parallax effect for hero background
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroBackground = document.querySelector('.hero-background');

    if (heroBackground) {
        heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Dynamic stats counter animation
const stats = document.querySelectorAll('.stat-number');
let statsAnimated = false;

const animateStats = () => {
    if (statsAnimated) return;

    stats.forEach(stat => {
        const text = stat.textContent;
        const hasPlus = text.includes('+');
        const hasStar = text.includes('★');
        const number = parseInt(text.replace(/[^0-9]/g, ''));

        if (!isNaN(number)) {
            let current = 0;
            const increment = number / 50;
            const timer = setInterval(() => {
                current += increment;
                if (current >= number) {
                    current = number;
                    clearInterval(timer);
                }

                let displayText = Math.floor(current).toString();
                if (hasPlus) displayText += 'K+';
                if (hasStar) displayText = number + '★';
                if (!hasPlus && !hasStar) displayText += '+';

                stat.textContent = displayText;
            }, 30);
        }
    });

    statsAnimated = true;
};

// Trigger stats animation when hero is visible
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateStats();
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    heroObserver.observe(heroStats);
}

// Easter egg: Konami code for special discount
let konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
let konamiIndex = 0;

document.addEventListener('keydown', (e) => {
    if (e.key === konamiCode[konamiIndex]) {
        konamiIndex++;
        if (konamiIndex === konamiCode.length) {
            // Show easter egg
            const easter = document.createElement('div');
            easter.innerHTML = `
                <div style="font-size: 4rem; margin-bottom: 1rem;">🎮</div>
                <div style="font-size: 2rem; font-weight: 900; margin-bottom: 1rem;">CHEAT CODE ACTIVATED!</div>
                <div style="font-size: 1.2rem; color: rgba(255,255,255,0.8);">Use code <strong style="color: #10b981;">RIDEFLOW50</strong> for 50% off!</div>
            `;
            easter.style.cssText = `
                position: fixed;
                top: 50%;
                left: 50%;
                transform: translate(-50%, -50%);
                background: linear-gradient(135deg, rgba(30, 41, 59, 0.98), rgba(51, 65, 85, 0.98));
                backdrop-filter: blur(20px);
                border: 2px solid rgba(16, 185, 129, 0.5);
                color: white;
                padding: 3rem;
                border-radius: 30px;
                box-shadow: 0 20px 60px rgba(16, 185, 129, 0.3);
                z-index: 10001;
                text-align: center;
                animation: scaleIn 0.3s ease;
            `;

            const backdrop = document.createElement('div');
            backdrop.style.cssText = `
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.8);
                z-index: 10000;
                animation: fadeIn 0.3s ease;
            `;

            backdrop.addEventListener('click', () => {
                backdrop.remove();
                easter.remove();
            });

            document.body.appendChild(backdrop);
            document.body.appendChild(easter);

            konamiIndex = 0;
        }
    } else {
        konamiIndex = 0;
    }
});

console.log('%c🛹 RIDEFLOW - Built for riders, by riders', 'font-size: 20px; font-weight: bold; background: linear-gradient(135deg, #667eea, #764ba2); color: white; padding: 10px 20px; border-radius: 10px;');
console.log('%cTip: Try the Konami code for a surprise! ↑↑↓↓←→←→BA', 'font-size: 12px; color: #667eea;');
