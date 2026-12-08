// Theme Toggle Functionality
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Themes cycle light -> dark -> funky -> light.
// The button shows the theme you'll switch to next.
const THEME_ORDER = ['light', 'dark', 'funky'];
const THEME_ICONS = { light: 'fa-sun', dark: 'fa-moon', funky: 'fa-palette' };


// theme.js has already applied the saved or system theme in <head>
const currentTheme = htmlElement.getAttribute('data-theme') || 'dark';
updateThemeIcon(currentTheme);

function setTheme(theme) {
    if (window.applyTheme) {
        window.applyTheme(theme);
    } else {
        htmlElement.setAttribute('data-theme', theme);
    }
    updateThemeIcon(theme);
}

function savedTheme() {
    try {
        return localStorage.getItem('theme');
    } catch (e) {
        return null;
    }
}

// Follow system theme changes until the visitor picks a theme themselves
if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
        if (savedTheme()) return;
        setTheme(e.matches ? 'light' : 'dark');
    });
}

// Theme toggle event listener
themeToggle.addEventListener('click', () => {
    const newTheme = nextTheme(htmlElement.getAttribute('data-theme'));

    setTheme(newTheme);
    try {
        localStorage.setItem('theme', newTheme);
    } catch (e) {}
    
    // Add a subtle animation
    themeToggle.style.transform = 'rotate(360deg)';
    setTimeout(() => {
        themeToggle.style.transform = 'rotate(0deg)';
    }, 300);
});

function nextTheme(theme) {
    const i = THEME_ORDER.indexOf(theme);
    return THEME_ORDER[(i + 1) % THEME_ORDER.length];
}

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    const next = nextTheme(theme);
    icon.classList.remove(...Object.values(THEME_ICONS));
    icon.classList.add(THEME_ICONS[next]);
    themeToggle.title = 'Switch to ' + next + ' theme';
    themeToggle.setAttribute('aria-label', 'Switch to ' + next + ' theme');
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background on scroll
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.boxShadow = 'var(--shadow-md)';
    } else {
        navbar.style.boxShadow = 'var(--shadow-sm)';
    }
    
    lastScroll = currentScroll;
});

// Add animation on scroll for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.publication-card, .project-card, .interest-card, .passion-card, .mosaic-card, .experience-item, .skill-row, .interest-card-compact, .hero-content').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Publications page - Filter functionality
if (document.querySelector('.filter-btn')) {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            // Here you can add filtering logic based on button text
            const filterType = button.textContent.trim();
            console.log('Filter by:', filterType);
            
            // Example: Show/hide publications based on type
            // This is a placeholder - implement based on your needs
        });
    });
}

// Add hover effect to social links
document.querySelectorAll('.social-links a').forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.1)';
    });
    
    link.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// Stats counter animation (for homepage)
function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    
    stats.forEach(stat => {
        const target = stat.textContent.replace(/[^\d]/g, ''); // Extract numbers
        if (!target) return;
        
        const targetNum = parseInt(target);
        const duration = 2000; // 2 seconds
        const increment = targetNum / (duration / 16); // 60 FPS
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < targetNum) {
                stat.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                stat.textContent = stat.textContent; // Keep original format with brackets
            }
        };
        
        // Start animation when element is visible
        const statObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    statObserver.unobserve(entry.target);
                }
            });
        });
        
        statObserver.observe(stat);
    });
}

// Initialize stats animation if on homepage
if (document.querySelector('.stat-number')) {
    animateStats();
}

// Mobile menu toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close menu when clicking on a link
    const navLinks = navMenu.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navMenu.classList.remove('active');
                const icon = hamburger.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!navMenu.contains(e.target) && !hamburger.contains(e.target) && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            const icon = hamburger.querySelector('i');
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });
}

// Typing effect for hero title
if (document.getElementById('typed-text')) {
    new Typed('#typed-text', {
        strings: ['Student Researcher', 'Computer Vision Enthusiast', 'Exploring World Models'],
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 2000,
        loop: true
    });
}

// Add parallax effect to hero section
if (document.querySelector('.hero')) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        // Disabled parallax to prevent overlay issues
        // if (hero) {
        //     hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        // }
    });
}

// Console message for developers
console.log('%c👋 Hello, curious developer!', 'color: #3b82f6; font-size: 20px; font-weight: bold;');
console.log('%cThanks for checking out my portfolio. Feel free to reach out if you want to collaborate!', 'color: #6b7280; font-size: 14px;');

// Add copy email functionality
document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
    link.addEventListener('click', (e) => {
        const email = link.getAttribute('href').replace('mailto:', '');
        
        // Try to copy to clipboard
        if (navigator.clipboard) {
            navigator.clipboard.writeText(email).then(() => {
                // Show a subtle notification
                const notification = document.createElement('div');
                notification.textContent = 'Email copied to clipboard!';
                notification.style.cssText = `
                    position: fixed;
                    bottom: 20px;
                    right: 20px;
                    background-color: var(--accent-color);
                    color: white;
                    padding: 1rem 2rem;
                    border-radius: 8px;
                    box-shadow: var(--shadow-lg);
                    z-index: 10000;
                    animation: slideIn 0.3s ease;
                `;
                
                document.body.appendChild(notification);
                
                setTimeout(() => {
                    notification.style.animation = 'slideOut 0.3s ease';
                    setTimeout(() => notification.remove(), 300);
                }, 2000);
            });
        }
    });
});

// Add CSS for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
    
    @media (max-width: 480px) {
        div[style*="position: fixed"] {
            bottom: 10px !important;
            right: 10px !important;
            left: 10px !important;
            padding: 0.75rem 1rem !important;
            font-size: 0.9rem !important;
        }
    }
`;
document.head.appendChild(style);
