// Portfolio Ultra Modern - Muhammad Sanny Ali
// Enhanced JavaScript with Modern Features

// DOM Ready Function
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Portfolio loaded successfully!');
    
    // Initialize all components
    initPreloader();
    initDarkMode();
    initParticles();
    initTypewriter();
    initNavbar();
    initScrollAnimations();
    initSkillsAnimation();
    initProjectFilter();
    initGalleryLightbox();
    initContactForm();
    initBackToTop();
    initAOS();
    initThemeToggle();
    initSocialCards();
    
    // Add loaded class after everything is ready
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 1000);
});

// ============================================
// PRELOADER
// ============================================
function initPreloader() {
    const preloader = document.querySelector('.preloader');
    const loadingProgress = document.querySelector('.loading-progress');
    
    if (!preloader) return;
    
    // Animate loading bar
    let width = 0;
    const interval = setInterval(() => {
        if (width >= 100) {
            clearInterval(interval);
            
            // Hide preloader with delay
            setTimeout(() => {
                preloader.classList.add('fade-out');
                
                // Remove from DOM after animation
                setTimeout(() => {
                    preloader.style.display = 'none';
                    console.log('✅ Preloader completed');
                }, 500);
            }, 300);
        } else {
            width += 2;
            loadingProgress.style.width = width + '%';
        }
    }, 30);
}

// ============================================
// PARTICLES BACKGROUND
// ============================================
function initParticles() {
    const canvas = document.getElementById('particlesCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    let particles = [];
    const particleCount = 50;
    
    // Particle class
    class Particle {
        constructor() {
            this.reset();
            this.y = Math.random() * canvas.height;
        }
        
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * 1 - 0.5;
            this.color = `rgba(${Math.random() * 100 + 155}, ${Math.random() * 100 + 155}, 255, 0.5)`;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            if (this.x > canvas.width) this.x = 0;
            else if (this.x < 0) this.x = canvas.width;
            
            if (this.y > canvas.height) this.y = 0;
            else if (this.y < 0) this.y = canvas.height;
        }
        
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    // Create particles
    function createParticles() {
        particles = [];
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }
    
    // Connect particles with lines
    function connectParticles() {
        const maxDistance = 100;
        
        for (let a = 0; a < particles.length; a++) {
            for (let b = a; b < particles.length; b++) {
                const dx = particles[a].x - particles[b].x;
                const dy = particles[a].y - particles[b].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < maxDistance) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(99, 102, 241, ${0.2 * (1 - distance / maxDistance)})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[a].x, particles[a].y);
                    ctx.lineTo(particles[b].x, particles[b].y);
                    ctx.stroke();
                }
            }
        }
    }
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let particle of particles) {
            particle.update();
            particle.draw();
        }
        
        connectParticles();
        requestAnimationFrame(animate);
    }
    
    // Initialize
    createParticles();
    animate();
    
    // Handle resize
    window.addEventListener('resize', function() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        createParticles();
    });
    
    console.log('✨ Particles animation initialized');
}

// ============================================
// DARK MODE
// ============================================
function initDarkMode() {
    const themeToggle = document.getElementById('themeToggle');
    const themeToggleFooter = document.getElementById('themeToggleFooter');
    const htmlElement = document.documentElement;
    const themeTextElements = document.querySelectorAll('.theme-text');
    
    // Load saved theme or detect system preference
    const savedTheme = localStorage.getItem('portfolio-theme') || 
                      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    
    // Apply theme
    htmlElement.setAttribute('data-bs-theme', savedTheme);
    updateThemeText(savedTheme);
    
    // Toggle theme function
    function toggleTheme() {
        const currentTheme = htmlElement.getAttribute('data-bs-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        // Update theme
        htmlElement.setAttribute('data-bs-theme', newTheme);
        localStorage.setItem('portfolio-theme', newTheme);
        updateThemeText(newTheme);
        
        // Add transition effect
        document.documentElement.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
        
        console.log(`🌓 Theme changed to ${newTheme} mode`);
        
        // Remove transition after animation
        setTimeout(() => {
            document.documentElement.style.transition = '';
        }, 500);
    }
    
    // Update theme text
    function updateThemeText(theme) {
        const text = theme === 'dark' ? 'Dark Mode' : 'Light Mode';
        themeTextElements.forEach(element => {
            element.textContent = text;
        });
    }
    
    // Add event listeners
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    if (themeToggleFooter) {
        themeToggleFooter.addEventListener('click', toggleTheme);
    }
    
    // Listen for system theme changes
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        if (!localStorage.getItem('portfolio-theme')) {
            const newTheme = e.matches ? 'dark' : 'light';
            htmlElement.setAttribute('data-bs-theme', newTheme);
            updateThemeText(newTheme);
        }
    });
    
    console.log('🌓 Dark mode system initialized');
}

// ============================================
// TYPERWRITER EFFECT
// ============================================
function initTypewriter() {
    const typewriterText = document.querySelector('.typewriter-text');
    if (!typewriterText) return;
    
    const texts = [
        'Web Developer',
        'Gymnastic Athlete',
        'UI/UX Designer',
        'Problem Solver',
        'Creative Thinker'
    ];
    
    let speed = 100;
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let isPaused = false;
    
    function type() {
        if (isPaused) {
            setTimeout(type, 1000);
            return;
        }
        
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            typewriterText.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            speed = 50;
        } else {
            typewriterText.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            speed = 100;
        }
        
        if (!isDeleting && charIndex === currentText.length) {
            // Pause at end of word
            isDeleting = true;
            isPaused = true;
            speed = 1500;
            
            setTimeout(() => {
                isPaused = false;
            }, 1500);
        } else if (isDeleting && charIndex === 0) {
            // Move to next text
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            speed = 500;
        }
        
        setTimeout(type, speed);
    }
    
    // Start typewriter after delay
    setTimeout(type, 1500);
    
    console.log('⌨️ Typewriter effect initialized');
}

// ============================================
// NAVIGATION
// ============================================
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Navbar scroll effect
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        // Add/remove scrolled class
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Hide/show on scroll
        if (currentScroll > lastScroll && currentScroll > 200) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScroll = currentScroll;
        
        // Update active nav link
        updateActiveNavLink();
    });
    
    // Update active nav link
    function updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.clientHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href && href.substring(1) === current) {
                link.classList.add('active');
            }
        });
    }
    
    // Smooth scroll for nav links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href && href.startsWith('#')) {
                e.preventDefault();
                
                const targetElement = document.querySelector(href);
                if (targetElement) {
                    const offset = 80;
                    const targetPosition = targetElement.offsetTop - offset;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                    
                    // Close mobile menu
                    const navbarCollapse = document.querySelector('.navbar-collapse');
                    if (navbarCollapse.classList.contains('show')) {
                        const bsCollapse = new bootstrap.Collapse(navbarCollapse);
                        bsCollapse.hide();
                    }
                    
                    // Update active link
                    navLinks.forEach(l => l.classList.remove('active'));
                    this.classList.add('active');
                }
            }
        });
    });
    
    console.log('🔗 Navigation initialized');
}

// ============================================
// SCROLL ANIMATIONS
// ============================================
function initScrollAnimations() {
    // Animate elements on scroll
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    animatedElements.forEach(element => {
        observer.observe(element);
    });
    
    console.log('🎬 Scroll animations initialized');
}

// ============================================
// SKILLS ANIMATION
// ============================================
function initSkillsAnimation() {
    const skillProgressBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBar = entry.target;
                const width = progressBar.getAttribute('data-width');
                
                // Animate progress bar
                setTimeout(() => {
                    progressBar.style.width = width + '%';
                }, 300);
                
                observer.unobserve(progressBar);
            }
        });
    }, {
        threshold: 0.5
    });
    
    skillProgressBars.forEach(bar => {
        observer.observe(bar);
    });
    
    console.log('📊 Skills animation initialized');
}

// ============================================
// PROJECT FILTER
// ============================================
function initProjectFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    if (filterButtons.length === 0) return;
    
    // Filter projects
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            // Filter project cards
            projectCards.forEach(card => {
                const cardFilter = card.getAttribute('data-filter');
                
                if (filterValue === 'all' || cardFilter === filterValue) {
                    // Show card with animation
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    card.style.display = 'block';
                    
                    setTimeout(() => {
                        card.style.transition = 'all 0.5s ease';
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    // Hide card with animation
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
            
            console.log(`🔍 Filtered projects by: ${filterValue}`);
        });
    });
    
    console.log('🗂️ Project filter initialized');
}

// ============================================
// GALLERY LIGHTBOX
// ============================================
function initGalleryLightbox() {
    const galleryButtons = document.querySelectorAll('.gallery-view-btn');
    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImage = lightboxModal.querySelector('.lightbox-image');
    const lightboxTitle = lightboxModal.querySelector('.lightbox-title');
    const lightboxDescription = lightboxModal.querySelector('.lightbox-description');
    const lightboxClose = lightboxModal.querySelector('.lightbox-close');
    const lightboxPrev = lightboxModal.querySelector('.lightbox-prev');
    const lightboxNext = lightboxModal.querySelector('.lightbox-next');
    
    let currentImageIndex = 0;
    let images = [];
    
    // Collect all gallery images
    galleryButtons.forEach((button, index) => {
        const imageSrc = button.getAttribute('data-image');
        const card = button.closest('.gallery-item');
        const title = card.querySelector('h5').textContent;
        const description = card.querySelector('p').textContent;
        
        images.push({
            src: imageSrc,
            title: title,
            description: description,
            index: index
        });
        
        button.addEventListener('click', () => {
            openLightbox(index);
        });
    });
    
    // Open lightbox
    function openLightbox(index) {
        currentImageIndex = index;
        updateLightbox();
        lightboxModal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent scrolling
    }
    
    // Close lightbox
    function closeLightbox() {
        lightboxModal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Enable scrolling
    }
    
    // Update lightbox content
    function updateLightbox() {
        const image = images[currentImageIndex];
        lightboxImage.src = image.src;
        lightboxImage.alt = image.title;
        lightboxTitle.textContent = image.title;
        lightboxDescription.textContent = image.description;
    }
    
    // Navigate to next image
    function nextImage() {
        currentImageIndex = (currentImageIndex + 1) % images.length;
        updateLightbox();
    }
    
    // Navigate to previous image
    function prevImage() {
        currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
        updateLightbox();
    }
    
    // Add event listeners
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxPrev.addEventListener('click', prevImage);
    lightboxNext.addEventListener('click', nextImage);
    
    // Close on background click
    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            closeLightbox();
        }
    });
    
    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (!lightboxModal.classList.contains('active')) return;
        
        switch(e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowRight':
                nextImage();
                break;
            case 'ArrowLeft':
                prevImage();
                break;
        }
    });
    
    console.log('🖼️ Gallery lightbox initialized');
}

// ============================================
// CONTACT FORM
// ============================================
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            subject: document.getElementById('subject').value.trim(),
            message: document.getElementById('message').value.trim()
        };
        
        // Validate form
        if (!validateForm(formData)) {
            return;
        }
        
        // Show loading state
        const submitBtn = this.querySelector('button[type="submit"]');
        const originalContent = submitBtn.innerHTML;
        
        submitBtn.innerHTML = `
            <span class="spinner-border spinner-border-sm me-2" role="status"></span>
            Sending...
        `;
        submitBtn.disabled = true;
        
        try {
            // Simulate API call
            await simulateApiCall(formData);
            
            // Show success message
            showAlert('Message sent successfully! I will get back to you soon.', 'success');
            
            // Reset form
            contactForm.reset();
            
            // Log form data
            console.log('📧 Contact form submitted:', formData);
            
        } catch (error) {
            // Show error message
            showAlert('Something went wrong. Please try again.', 'danger');
            console.error('Form submission error:', error);
        } finally {
            // Reset button state
            submitBtn.innerHTML = originalContent;
            submitBtn.disabled = false;
        }
    });
    
    // Form validation
    function validateForm(data) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!data.name || data.name.length < 2) {
            showAlert('Please enter a valid name (minimum 2 characters).', 'warning');
            return false;
        }
        
        if (!emailRegex.test(data.email)) {
            showAlert('Please enter a valid email address.', 'warning');
            return false;
        }
        
        if (!data.subject || data.subject.length < 3) {
            showAlert('Please enter a subject (minimum 3 characters).', 'warning');
            return false;
        }
        
        if (!data.message || data.message.length < 10) {
            showAlert('Please enter a message (minimum 10 characters).', 'warning');
            return false;
        }
        
        return true;
    }
    
    // Simulate API call
    function simulateApiCall(data) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Simulate 90% success rate
                if (Math.random() < 0.9) {
                    resolve(data);
                } else {
                    reject(new Error('Simulated network error'));
                }
            }, 1500);
        });
    }
    
    // Show alert
    function showAlert(message, type) {
        // Remove existing alerts
        const existingAlert = document.querySelector('.form-alert');
        if (existingAlert) {
            existingAlert.remove();
        }
        
        // Create alert element
        const alert = document.createElement('div');
        alert.className = `alert alert-${type} form-alert alert-dismissible fade show`;
        alert.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        // Insert before form
        contactForm.parentNode.insertBefore(alert, contactForm);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (alert.parentNode) {
                alert.remove();
            }
        }, 5000);
    }
    
    // Add input validation styles
    const formInputs = contactForm.querySelectorAll('.form-control');
    formInputs.forEach(input => {
        input.addEventListener('blur', function() {
            if (this.value.trim()) {
                this.classList.add('is-valid');
                this.classList.remove('is-invalid');
            } else {
                this.classList.add('is-invalid');
                this.classList.remove('is-valid');
            }
        });
        
        input.addEventListener('input', function() {
            this.classList.remove('is-valid', 'is-invalid');
        });
    });
    
    console.log('📝 Contact form initialized');
}

// ============================================
// BACK TO TOP
// ============================================
function initBackToTop() {
    const backToTopBtn = document.getElementById('backToTop');
    
    if (!backToTopBtn) return;
    
    // Show/hide button on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            backToTopBtn.classList.add('show');
        } else {
            backToTopBtn.classList.remove('show');
        }
    });
    
    // Scroll to top
    backToTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    console.log('⬆️ Back to top initialized');
}

// ============================================
// AOS (Animate On Scroll)
// ============================================
function initAOS() {
    // Initialize AOS
    AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
        delay: 100,
        easing: 'ease-out-cubic',
        mirror: false
    });
    
    console.log('🎯 AOS animations initialized');
}

// ============================================
// THEME TOGGLE ANIMATION
// ============================================
function initThemeToggle() {
    const themeToggles = document.querySelectorAll('.theme-toggle, .theme-toggle-footer');
    
    themeToggles.forEach(toggle => {
        toggle.addEventListener('click', function() {
            // Add click animation
            this.style.transform = 'scale(0.9)';
            
            setTimeout(() => {
                this.style.transform = '';
            }, 300);
        });
    });
}

// ============================================
// SOCIAL CARDS INTERACTION
// ============================================
function initSocialCards() {
    const socialCards = document.querySelectorAll('.social-card');
    
    socialCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
        
        // Track social media clicks
        card.addEventListener('click', function() {
            const platform = this.classList[1];
            const url = this.href;
            
            console.log(`📱 Social media click: ${platform} -> ${url}`);
            
            // You can add analytics tracking here
            // Example: Google Analytics event tracking
            // gtag('event', 'social_click', {
            //     'event_category': 'Social Media',
            //     'event_label': platform,
            //     'transport_type': 'beacon'
            // });
        });
    });
}

// ============================================
// PERFORMANCE OPTIMIZATION
// ============================================
// Debounce function for scroll/resize events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for continuous events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ============================================
// WINDOW LOAD EVENT
// ============================================
window.addEventListener('load', function() {
    // Update image loading
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (img.complete) {
            img.classList.add('loaded');
        } else {
            img.addEventListener('load', function() {
                this.classList.add('loaded');
            });
        }
    });
    
    // Add smooth transitions after load
    document.documentElement.style.transition = 'all 0.3s ease';
    
    // Performance logging
    const perfTiming = performance.timing;
    const loadTime = perfTiming.loadEventEnd - perfTiming.navigationStart;
    console.log(`⚡ Page loaded in ${loadTime}ms`);
});

// ============================================
// ERROR HANDLING
// ============================================
window.addEventListener('error', function(e) {
    console.error('❌ Error occurred:', e.error);
});

// ============================================
// SERVICE WORKER (PWA READY)
// ============================================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js').then(function(registration) {
            console.log('🔧 ServiceWorker registration successful:', registration.scope);
        }, function(err) {
            console.log('❌ ServiceWorker registration failed:', err);
        });
    });
}

// ============================================
// OFFLINE DETECTION
// ============================================
window.addEventListener('offline', function() {
    showOfflineNotification();
});

window.addEventListener('online', function() {
    hideOfflineNotification();
});

function showOfflineNotification() {
    const notification = document.createElement('div');
    notification.className = 'alert alert-warning alert-dismissible fade show fixed-top m-3';
    notification.innerHTML = `
        <i class="bi bi-wifi-off me-2"></i>
        You are currently offline. Some features may not be available.
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    notification.id = 'offline-notification';
    document.body.prepend(notification);
}

function hideOfflineNotification() {
    const notification = document.getElementById('offline-notification');
    if (notification) {
        notification.remove();
    }
}

// ============================================
// INITIALIZATION COMPLETE
// ============================================
console.log('🎉 Portfolio initialization complete!');
console.log('👤 Muhammad Sanny Ali - Portfolio v3.0');