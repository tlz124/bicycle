// ==========================================================================
// Bicycle Shop Website Template - Modern Interactive Experience
// ==========================================================================

document.addEventListener('DOMContentLoaded', () => {
    initNav();
    initScrollAnimations();
    initTestimonialCarousel();
    initSmoothScroll();
    initInteractions();
});

// ==========================================================================
// Navigation
// ==========================================================================

function initNav() {
    const nav = document.getElementById('nav');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });
    
    // Mobile toggle
    const mobileToggle = document.getElementById('mobileToggle');
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            // Mobile menu would open here
        });
    }
}

// ==========================================================================
// Scroll Animations (AOS-like)
// ==========================================================================

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -80px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('[data-aos]').forEach(el => {
        observer.observe(el);
    });
}

// ==========================================================================
// Testimonial Carousel
// ==========================================================================

function initTestimonialCarousel() {
    const carousel = document.getElementById('testimonialCarousel');
    const items = carousel?.querySelectorAll('.testimonial-item');
    const dots = document.querySelectorAll('.carousel-dots .dot');
    
    if (!items || items.length === 0) return;
    
    let currentIndex = 0;
    let autoplayInterval;
    
    function showSlide(index) {
        items.forEach(item => item.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));
        
        items[index].classList.add('active');
        dots[index]?.classList.add('active');
        
        currentIndex = index;
    }
    
    function nextSlide() {
        const next = (currentIndex + 1) % items.length;
        showSlide(next);
    }
    
    function startAutoplay() {
        autoplayInterval = setInterval(nextSlide, 6000);
    }
    
    function stopAutoplay() {
        clearInterval(autoplayInterval);
    }
    
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            stopAutoplay();
            showSlide(index);
            startAutoplay();
        });
    });
    
    carousel.addEventListener('mouseenter', stopAutoplay);
    carousel.addEventListener('mouseleave', startAutoplay);
    
    startAutoplay();
}

// ==========================================================================
// Smooth Scroll
// ==========================================================================

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') {
                e.preventDefault();
                return;
            }
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 100;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==========================================================================
// Interactive Elements
// ==========================================================================

function initInteractions() {
    // Button ripple effect
    document.querySelectorAll('button, .btn-link').forEach(btn => {
        btn.addEventListener('click', function(e) {
            createRipple(e, this);
            handleButtonActions(this);
        });
    });
    
    // Gallery hover effects
    initGalleryEffects();
    
    // Service box interactions
    initServiceBoxes();
    
    // Location card hovers
    initLocationCards();
}

function createRipple(e, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.5);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

// Add ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

function handleButtonActions(button) {
    const text = button.textContent.trim().toLowerCase();
    
    if (text.includes('test ride') || text.includes('book')) {
        setTimeout(() => {
            alert('🚴 Ready to test ride?\n\nCall us or visit any of our locations to schedule your test ride today!');
        }, 100);
    } else if (text.includes('explore') || text.includes('shop') || text.includes('browse')) {
        setTimeout(() => {
            alert('🏪 Visit our showroom!\n\nHundreds of bikes in stock at all our locations.\n\nCheck our hours and find the nearest location!');
        }, 100);
    } else if (text.includes('directions')) {
        setTimeout(() => {
            const locationName = button.closest('.location-card').querySelector('h3').textContent;
            alert(`🗺️ Opening directions to ${locationName}...`);
        }, 100);
    }
}

// ==========================================================================
// Gallery Effects
// ==========================================================================

function initGalleryEffects() {
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryItems.forEach(item => {
        item.addEventListener('mousemove', (e) => {
            const rect = item.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const percentX = (x - centerX) / centerX;
            const percentY = (y - centerY) / centerY;
            
            const img = item.querySelector('img');
            if (img) {
                img.style.transform = `scale(1.05) translate(${percentX * 8}px, ${percentY * 8}px)`;
            }
        });
        
        item.addEventListener('mouseleave', () => {
            const img = item.querySelector('img');
            if (img) {
                img.style.transform = 'scale(1)';
            }
        });
    });
}

// ==========================================================================
// Service Boxes
// ==========================================================================

function initServiceBoxes() {
    const serviceBoxes = document.querySelectorAll('.service-box');
    
    serviceBoxes.forEach((box, index) => {
        box.style.animationDelay = `${index * 0.1}s`;
        
        box.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.service-icon');
            if (icon) {
                icon.style.transform = 'scale(1.2) rotate(360deg)';
                icon.style.transition = 'transform 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
            }
        });
        
        box.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.service-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
}

// ==========================================================================
// Location Cards
// ==========================================================================

function initLocationCards() {
    const locationCards = document.querySelectorAll('.location-card');
    
    locationCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-12px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// ==========================================================================
// Parallax Effect
// ==========================================================================

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    // Hero parallax
    const heroImg = document.querySelector('.hero-img');
    if (heroImg) {
        heroImg.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
    
    // Section parallax effects
    const sections = document.querySelectorAll('.award-strip, .ebikes-spotlight');
    sections.forEach(section => {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const offset = (window.innerHeight - rect.top) * 0.1;
            section.style.transform = `translateY(${offset}px)`;
        }
    });
});

// ==========================================================================
// Brand Marquee Pause on Hover
// ==========================================================================

const brandsTrack = document.querySelector('.brands-track');
if (brandsTrack) {
    brandsTrack.addEventListener('mouseenter', () => {
        brandsTrack.style.animationPlayState = 'paused';
    });
    
    brandsTrack.addEventListener('mouseleave', () => {
        brandsTrack.style.animationPlayState = 'running';
    });
}

// ==========================================================================
// Performance Optimization
// ==========================================================================

let ticking = false;

function optimizeScroll() {
    if (!ticking) {
        window.requestAnimationFrame(() => {
            // Scroll-based animations here
            ticking = false;
        });
        ticking = true;
    }
}

window.addEventListener('scroll', optimizeScroll);

// ==========================================================================
// Preload Critical Images
// ==========================================================================

function preloadImages() {
    // Images will be loaded from Unsplash/Pexels
    const criticalImages = document.querySelectorAll('img[src*="unsplash"], img[src*="pexels"]');
    criticalImages.forEach(img => {
        const newImg = new Image();
        newImg.src = img.src;
    });
}

preloadImages();

// ==========================================================================
// Console Branding
// ==========================================================================

console.log('%c🚴 BICYCLE SHOP TEMPLATE', 'font-size: 24px; font-weight: bold; color: #FF3B30;');
console.log('%cPremium Website Template', 'font-size: 14px; color: #8E8E93;');
console.log('%cModern • Responsive • Customizable', 'font-size: 12px; color: #8E8E93;');

// ==========================================================================
// Award Section Animation
// ==========================================================================

const awardStrip = document.querySelector('.award-strip');
if (awardStrip) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target.querySelector('.award-img-wrap');
                const content = entry.target.querySelector('.award-content');
                
                if (img) {
                    img.style.animation = 'slideInLeft 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
                }
                if (content) {
                    content.style.animation = 'fadeInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) 0.3s backwards';
                }
            }
        });
    }, { threshold: 0.3 });
    
    observer.observe(awardStrip);
}

// Add award animations
const awardStyle = document.createElement('style');
awardStyle.textContent = `
    @keyframes slideInLeft {
        from {
            opacity: 0;
            transform: translateX(-60px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(40px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(awardStyle);

// ==========================================================================
// Cursor Effect on Hero
// ==========================================================================

const hero = document.querySelector('.hero');
if (hero) {
    let mouseX = 0;
    let mouseY = 0;
    
    hero.addEventListener('mousemove', (e) => {
        mouseX = e.clientX / window.innerWidth;
        mouseY = e.clientY / window.innerHeight;
        
        const gradient = hero.querySelector('.hero-gradient');
        if (gradient) {
            gradient.style.background = `linear-gradient(135deg, 
                rgba(10, 10, 10, ${0.9 - mouseY * 0.1}) 0%, 
                rgba(10, 10, 10, ${0.7 - mouseY * 0.1}) 40%,
                rgba(255, 59, 48, ${0.3 + mouseX * 0.2}) 100%)`;
        }
    });
}

// ==========================================================================
// Stats Counter Animation
// ==========================================================================

function animateCounter(element, target, duration) {
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 16);
}

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNums = entry.target.querySelectorAll('.stat-num');
            statNums.forEach(stat => {
                const text = stat.textContent;
                if (text.includes('500')) {
                    animateCounter(stat, 500, 2000);
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}
