// ===================================
// CONFIGURATION
// ===================================

const CONFIG = {
    typingSpeed: 100,
    typingDelay: 1000,
    particleCount: 20,
    scrollThreshold: 200,
    animationObserverThreshold: 0.1
};

// ===================================
// LOADING SCREEN
// ===================================

window.addEventListener('load', function() {
    setTimeout(() => {
        const loadingScreen = document.getElementById('loading-screen');
        if (loadingScreen) {
            loadingScreen.classList.add('hidden');
            // Initialize AOS-like animations after loading
            initScrollAnimations();
        }
    }, 1000);
});

// ===================================
// DARK MODE FUNCTIONALITY
// ===================================

function initThemeMode() {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
        document.documentElement.classList.add('dark-mode');
    }
}

function toggleDarkMode() {
    const html = document.documentElement;
    html.classList.toggle('dark-mode');
    
    const isDark = html.classList.contains('dark-mode');
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    
    // Trigger animation
    document.body.style.transition = 'background 0.7s ease';
}

window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
        if (e.matches) {
            document.documentElement.classList.add('dark-mode');
        } else {
            document.documentElement.classList.remove('dark-mode');
        }
    }
});

// ===================================
// VIBE SELECTOR (THEME SWITCHER)
// ===================================

const themes = [
    { name: 'sakura', emoji: '🌸', class: '' },
    { name: 'matcha', emoji: '🍵', class: 'theme-matcha' },
    { name: 'lavender', emoji: '💜', class: 'theme-lavender' }
];

function initVibeSelector() {
    const savedVibe = localStorage.getItem('vibe') || '0';
    const vibeIndex = parseInt(savedVibe);
    setVibe(vibeIndex);
}

function setVibe(index) {
    const html = document.documentElement;
    const theme = themes[index];
    
    themes.forEach(t => {
        if (t.class) html.classList.remove(t.class);
    });
    
    if (theme.class) {
        html.classList.add(theme.class);
    }
    
    const emojiElement = document.getElementById('vibe-emoji');
    const thumbElement = document.getElementById('vibe-thumb');
    const sliderElement = document.getElementById('vibe-slider');
    
    if (emojiElement) emojiElement.textContent = theme.emoji;
    if (thumbElement) {
        const position = (index / (themes.length - 1)) * 100;
        thumbElement.style.left = `${position}%`;
    }
    if (sliderElement) sliderElement.value = index;
    
    localStorage.setItem('vibe', index.toString());
}

// ===================================
// FLOATING PARTICLES
// ===================================

function createParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const emojis = ['🌸', '🍵', '✨', '💕', '🌿', '☕'];
    
    for (let i = 0; i < CONFIG.particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        particle.style.left = `${Math.random() * 100}%`;
        particle.style.top = `${Math.random() * 100}%`;
        particle.style.animationDelay = `${Math.random() * 6}s`;
        particle.style.animationDuration = `${6 + Math.random() * 4}s`;
        particlesContainer.appendChild(particle);
    }
}

// ===================================
// TYPING ANIMATION
// ===================================

function typeWriter() {
    const phrases = [
        'Full-stack developer',
        'Creative problem solver',
        'Matcha enthusiast',
        'Code with love 💕'
    ];
    
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingElement = document.getElementById('typing-text');
    
    if (!typingElement) return;
    
    function type() {
        const currentPhrase = phrases[phraseIndex];
        
        if (isDeleting) {
            typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let typeSpeed = CONFIG.typingSpeed;
        
        if (isDeleting) {
            typeSpeed /= 2;
        }
        
        if (!isDeleting && charIndex === currentPhrase.length) {
            typeSpeed = CONFIG.typingDelay;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typeSpeed = 500;
        }
        
        setTimeout(type, typeSpeed);
    }
    
    type();
}

// ===================================
// MASCOT INTERACTION
// ===================================

let mascotState = 'happy';
const mascotMessages = [
    "Hello! 👋",
    "Let's create magic! ✨",
    "You're awesome! 💕",
    "Keep coding! 🌱",
    "Have a cozy day! ☕"
];

function toggleMascot() {
    const mascot = document.getElementById('mascot');
    const bubble = document.getElementById('speech-bubble');
    
    if (mascot && bubble) {
        mascotState = mascotState === 'happy' ? 'excited' : 'happy';
        mascot.textContent = mascotState === 'happy' ? '🧸' : '💕';
        
        const randomMessage = mascotMessages[Math.floor(Math.random() * mascotMessages.length)];
        bubble.textContent = randomMessage;
        bubble.classList.add('show');
        
        setTimeout(() => {
            bubble.classList.remove('show');
        }, 2000);
    }
}

// ===================================
// SCROLL PROGRESS BAR
// ===================================

function updateScrollProgress() {
    const scrollProgress = document.getElementById('scroll-progress');
    if (!scrollProgress) return;
    
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight - windowHeight;
    const scrolled = window.scrollY;
    const progress = (scrolled / documentHeight);
    
    scrollProgress.style.transform = `scaleX(${progress})`;
}

// ===================================
// BACK TO TOP BUTTON
// ===================================

function updateBackToTop() {
    const backToTop = document.getElementById('back-to-top');
    if (!backToTop) return;
    
    if (window.scrollY > CONFIG.scrollThreshold) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// ===================================
// SMOOTH SCROLL FOR NAVIGATION
// ===================================

function smoothScrollToSection(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    
    if (targetId === '#home') {
        scrollToTop();
        return;
    }
    
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
        targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
    
    // Update active nav link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
    });
    this.classList.add('active');
}

// ===================================
// PARALLAX EFFECT
// ===================================

function handleParallax() {
    const parallaxItems = document.querySelectorAll('.parallax-item');
    const scrolled = window.scrollY;
    
    parallaxItems.forEach(item => {
        const speed = 0.5;
        const yPos = -(scrolled * speed);
        item.style.transform = `translateY(${yPos}px)`;
    });
}

// ===================================
// SCROLL ANIMATIONS (AOS-like)
// ===================================

let animationObserver;

function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-aos]');
    
    const observerOptions = {
        threshold: CONFIG.animationObserverThreshold,
        rootMargin: '0px 0px -100px 0px'
    };
    
    animationObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(el => {
        animationObserver.observe(el);
    });
}

// ===================================
// COUNTER ANIMATION FOR STATS
// ===================================

function animateCounters() {
    const counters = document.querySelectorAll('.stat-value[data-target]');
    
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target.toLocaleString();
            }
        };
        
        // Observe when counter comes into view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(counter);
    });
}

// ===================================
// SKILL BARS ANIMATION
// ===================================

function animateSkills() {
    const skillBars = document.querySelectorAll('.skill-progress');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.style.width;
                entry.target.style.width = '0';
                setTimeout(() => {
                    entry.target.style.width = width;
                }, 100);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    skillBars.forEach(bar => {
        observer.observe(bar);
    });
}

// ===================================
// MODAL FUNCTIONALITY
// ===================================

const modalContent = {
    about: {
        title: 'About Me 🌿',
        content: `
            <h2>About Me 🌿</h2>
            <p>Hi! I'm a full-stack developer with a passion for creating beautiful, functional web experiences. 
            My journey into coding started with curiosity and has grown into a love for bringing ideas to life.</p>
            <p>When I'm not coding, you'll find me with a matcha latte, caring for my plants, watching anime, 
            or adding to my plushie collection. I believe in creating digital spaces that feel as cozy 
            as my favorite corner of the world.</p>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1.5rem;">
                <div style="background: var(--card-bg-secondary); padding: 1.5rem; border-radius: 1rem;">
                    <h3 style="margin-bottom: 0.75rem; font-weight: 400;">What I Do</h3>
                    <ul style="list-style: none; padding: 0;">
                        <li>• Full-stack web development</li>
                        <li>• Responsive UI/UX design</li>
                        <li>• Database design & management</li>
                        <li>• Version control with Git</li>
                    </ul>
                </div>
                <div style="background: var(--card-bg-secondary); padding: 1.5rem; border-radius: 1rem;">
                    <h3 style="margin-bottom: 0.75rem; font-weight: 400;">What I Love</h3>
                    <ul style="list-style: none; padding: 0;">
                        <li>🍵 Matcha & cozy cafes</li>
                        <li>🌱 Plants & nature</li>
                        <li>🎌 Anime & manga</li>
                        <li>🧸 Cute plushies</li>
                    </ul>
                </div>
            </div>
        `
    },
    projects: {
        title: 'My Projects ✨',
        content: `
            <h2>My Projects ✨</h2>
            <p>Here are some of my favorite things I've built. Each project represents a learning journey 
            and a piece of my creative vision.</p>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 1.5rem;">
                <div style="background: var(--card-bg-secondary); padding: 1rem; border-radius: 0.75rem;">
                    <div style="background: linear-gradient(135deg, #ffe4e6, #ffc9d4); border-radius: 0.5rem; height: 8rem; display: flex; align-items: center; justify-content: center; font-size: 3rem; margin-bottom: 0.75rem;">🌸</div>
                    <h3 style="margin-bottom: 0.5rem; font-weight: 400;">Blossom Task Manager</h3>
                    <p style="font-size: 0.875rem; margin-bottom: 0.5rem;">A beautiful task management app with nature-inspired design.</p>
                    <p style="font-size: 0.75rem; color: var(--text-tertiary);">Django • PostgreSQL • Bootstrap</p>
                </div>
                <div style="background: var(--card-bg-secondary); padding: 1rem; border-radius: 0.75rem;">
                    <div style="background: linear-gradient(135deg, #d1fae5, #a7f3d0); border-radius: 0.5rem; height: 8rem; display: flex; align-items: center; justify-content: center; font-size: 3rem; margin-bottom: 0.75rem;">🍵</div>
                    <h3 style="margin-bottom: 0.5rem; font-weight: 400;">Matcha Mood Tracker</h3>
                    <p style="font-size: 0.875rem; margin-bottom: 0.5rem;">Track your daily mood with journal entries and visualizations.</p>
                    <p style="font-size: 0.75rem; color: var(--text-tertiary);">Python • JavaScript • HTML/CSS</p>
                </div>
                <div style="background: var(--card-bg-secondary); padding: 1rem; border-radius: 0.75rem;">
                    <div style="background: linear-gradient(135deg, #fed7aa, #fcd34d); border-radius: 0.5rem; height: 8rem; display: flex; align-items: center; justify-content: center; font-size: 3rem; margin-bottom: 0.75rem;">📚</div>
                    <h3 style="margin-bottom: 0.5rem; font-weight: 400;">Anime Watchlist</h3>
                    <p style="font-size: 0.875rem; margin-bottom: 0.5rem;">Keep track of your anime journey and get recommendations.</p>
                    <p style="font-size: 0.75rem; color: var(--text-tertiary);">Django • API Integration • Bootstrap</p>
                </div>
                <div style="background: var(--card-bg-secondary); padding: 1rem; border-radius: 0.75rem;">
                    <div style="background: linear-gradient(135deg, #a7f3d0, #6ee7b7); border-radius: 0.5rem; height: 8rem; display: flex; align-items: center; justify-content: center; font-size: 3rem; margin-bottom: 0.75rem;">🪴</div>
                    <h3 style="margin-bottom: 0.5rem; font-weight: 400;">Plant Care Companion</h3>
                    <p style="font-size: 0.875rem; margin-bottom: 0.5rem;">Never forget to water your plants with smart reminders.</p>
                    <p style="font-size: 0.75rem; color: var(--text-tertiary);">Python • SQLite • JavaScript</p>
                </div>
            </div>
        `
    },
    contact: {
        title: 'Let\'s Connect! 💌',
        content: `
            <h2>Let's Connect! 💌</h2>
            <p>I'd love to hear from you! Whether you have a project in mind or just want to chat about 
            code, matcha, or anime.</p>
            <form id="contact-form" style="margin-top: 1.5rem;">
                <div style="margin-bottom: 1rem;">
                    <input type="text" name="name" placeholder="Your name" required style="width: 100%; padding: 0.75rem 1rem; border-radius: 0.75rem; border: 2px solid var(--border-color); background: var(--card-bg); color: var(--text-primary);">
                </div>
                <div style="margin-bottom: 1rem;">
                    <input type="email" name="email" placeholder="Your email" required style="width: 100%; padding: 0.75rem 1rem; border-radius: 0.75rem; border: 2px solid var(--border-color); background: var(--card-bg); color: var(--text-primary);">
                </div>
                <div style="margin-bottom: 1rem;">
                    <textarea name="message" rows="5" placeholder="Your message" required style="width: 100%; padding: 0.75rem 1rem; border-radius: 0.75rem; border: 2px solid var(--border-color); background: var(--card-bg); color: var(--text-primary); resize: none;"></textarea>
                </div>
                <button type="submit" style="width: 100%; padding: 0.75rem; border-radius: 0.75rem; background: var(--accent-color); color: white; font-weight: 400; cursor: pointer; transition: all 0.3s ease;">Send Message ✨</button>
            </form>
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-top: 1.5rem;">
                <div style="background: var(--card-bg-secondary); padding: 1.5rem; border-radius: 0.75rem; text-align: center;">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin: 0 auto 0.75rem; color: var(--accent-color);">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                        <polyline points="22,6 12,13 2,6"></polyline>
                    </svg>
                    <h3 style="font-weight: 400; margin-bottom: 0.25rem;">Email</h3>
                    <p style="font-size: 0.875rem;">hello@example.com</p>
                </div>
                <div style="background: var(--card-bg-secondary); padding: 1.5rem; border-radius: 0.75rem; text-align: center;">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin: 0 auto 0.75rem; color: var(--accent-color);">
                        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                    </svg>
                    <h3 style="font-weight: 400; margin-bottom: 0.25rem;">GitHub</h3>
                    <p style="font-size: 0.875rem;">@yourusername</p>
                </div>
                <div style="background: var(--card-bg-secondary); padding: 1.5rem; border-radius: 0.75rem; text-align: center;">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin: 0 auto 0.75rem; color: var(--accent-color);">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                        <rect x="2" y="9" width="4" height="12"></rect>
                        <circle cx="4" cy="4" r="2"></circle>
                    </svg>
                    <h3 style="font-weight: 400; margin-bottom: 0.25rem;">LinkedIn</h3>
                    <p style="font-size: 0.875rem;">/in/yourname</p>
                </div>
            </div>
        `
    }
};

function openModal(type) {
    const overlay = document.getElementById('modal-overlay');
    const body = document.getElementById('modal-body');
    
    if (overlay && body && modalContent[type]) {
        body.innerHTML = modalContent[type].content;
        overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal() {
    const overlay = document.getElementById('modal-overlay');
    if (overlay) {
        overlay.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// ===================================
// SEARCH FUNCTIONALITY
// ===================================

function handleSearch(e) {
    const query = e.target.value.toLowerCase();
    
    if (query.length > 2) {
        const sections = document.querySelectorAll('.section-title, .project-title, .skill-item');
        sections.forEach(section => {
            const text = section.textContent.toLowerCase();
            if (text.includes(query)) {
                section.style.backgroundColor = 'var(--accent-color)';
                section.style.color = 'white';
                section.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else {
                section.style.backgroundColor = '';
                section.style.color = '';
            }
        });
    }
}

// ===================================
// EVENT LISTENERS
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    // Initialize features
    initThemeMode();
    initVibeSelector();
    createParticles();
    typeWriter();
    animateCounters();
    animateSkills();
    
    // Theme toggle
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleDarkMode);
    }
    
    // Vibe selector
    const vibeSlider = document.getElementById('vibe-slider');
    if (vibeSlider) {
        vibeSlider.addEventListener('input', function(e) {
            setVibe(parseInt(e.target.value));
        });
    }
    
    // Mascot
    const mascot = document.getElementById('mascot');
    if (mascot) {
        mascot.addEventListener('click', toggleMascot);
    }
    
    // Navigation links - smooth scroll
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', smoothScrollToSection);
    });
    
    // Modal buttons
    const modalButtons = document.querySelectorAll('[data-modal]');
    modalButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modalType = this.getAttribute('data-modal');
            openModal(modalType);
        });
    });
    
    // Project buttons
    const projectButtons = document.querySelectorAll('[data-project]');
    projectButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            openModal('projects');
        });
    });
    
    // Close modal
    const closeButton = document.getElementById('modal-close');
    const overlay = document.getElementById('modal-overlay');
    
    if (closeButton) {
        closeButton.addEventListener('click', closeModal);
    }
    
    if (overlay) {
        overlay.addEventListener('click', function(e) {
            if (e.target === overlay) {
                closeModal();
            }
        });
    }
    
    // Escape key to close modal
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
    
    // Back to top button
    const backToTop = document.getElementById('back-to-top');
    if (backToTop) {
        backToTop.addEventListener('click', scrollToTop);
    }
    
    // Search functionality
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        let searchTimeout;
        searchInput.addEventListener('input', function(e) {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => handleSearch(e), 300);
        });
    }
    
    // Contact form submission
    document.addEventListener('submit', function(e) {
        if (e.target.id === 'contact-form') {
            e.preventDefault();
            const formData = new FormData(e.target);
            const data = Object.fromEntries(formData);
            
            // Here you would normally send to a backend
            console.log('Form submitted:', data);
            alert('Message sent! (This is a demo - no actual message was sent)');
            closeModal();
        }
    });
});

// ===================================
// SCROLL EVENT LISTENERS
// ===================================

let scrollTimeout;
window.addEventListener('scroll', function() {
    updateScrollProgress();
    updateBackToTop();
    
    // Throttle parallax for performance
    if (!scrollTimeout) {
        scrollTimeout = setTimeout(function() {
            handleParallax();
            scrollTimeout = null;
        }, 10);
    }
});

// ===================================
// RESIZE EVENT LISTENER
// ===================================

let resizeTimeout;
window.addEventListener('resize', function() {
    if (!resizeTimeout) {
        resizeTimeout = setTimeout(function() {
            // Recalculate any position-dependent elements
            resizeTimeout = null;
        }, 250);
    }
});

// ===================================
// PAGE VISIBILITY API
// ===================================

document.addEventListener('visibilitychange', function() {
    if (document.hidden) {
        // Pause animations when tab is not visible
        console.log('Page hidden - pausing animations');
    } else {
        // Resume animations
        console.log('Page visible - resuming animations');
    }
});

// ===================================
// PERFORMANCE MONITORING
// ===================================

if ('performance' in window) {
    window.addEventListener('load', function() {
        setTimeout(function() {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log('Page Load Time:', perfData.loadEventEnd - perfData.fetchStart, 'ms');
        }, 0);
    });
}