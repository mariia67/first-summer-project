/* ============================================
   FLAWLESS CHIC — JavaScript
   ============================================ */

// Enter the site from landing page
function enterSite() {
    const landing = document.getElementById('landing');
    const nav = document.getElementById('main-nav');
    const home = document.getElementById('home');
    const footer = document.getElementById('main-footer');

    landing.classList.add('fade-out');

    setTimeout(() => {
        landing.classList.add('hidden');
        nav.classList.remove('hidden');
        home.classList.remove('hidden');
        footer.classList.remove('hidden');

        // Trigger fade-in animations
        triggerFadeInAnimations();
    }, 1000);
}

// Toggle mobile menu
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

// Close mobile menu when clicking a link
function closeMenuOnClick() {
    const navLinks = document.querySelector('.nav-links');
    const links = navLinks.querySelectorAll('a');

    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}

// Smooth scroll to sections and handle fade-in
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-links a');

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            // Hide all sections first
            document.querySelectorAll('.page-section').forEach(section => {
                section.classList.add('hidden');
            });

            // Show target section
            targetSection.classList.remove('hidden');

            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });

            // Trigger fade-in animations for the new section
            setTimeout(triggerFadeInAnimations, 100);
        });
    });
}

// Intersection Observer for fade-in animations
function triggerFadeInAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    fadeElements.forEach(el => {
        observer.observe(el);
    });
}

// Show outfit detail (simple alert for now)
function showOutfitDetail(style) {
    const details = {
        'monochrome': 'Monochrome dressing is the ultimate expression of refined taste. Start with a perfectly fitted black blazer, pair it with wide-leg black trousers, and finish with a crisp white silk shirt. The key is in the textures — mix matte and shine, wool and silk, to create depth within a single palette.',
        'effortless': 'Effortless style is about pieces that feel as good as they look. A cashmere sweater in soft gray, vintage denim with the perfect fade, and leather loafers that have molded to your feet. Add a structured tote bag and you are ready for anything.',
        'evening': 'Evening elegance demands drama without excess. A floor-length column dress in midnight black, a single statement earring, and a clutch that fits only what you need. The silhouette should be clean, the fabric should move, and your posture should say you belong there.',
        'casual': 'Casual style is the hardest to master because it requires the most restraint. A white Oxford shirt, dark indigo jeans, a camel coat, and white leather sneakers. Every piece should be the best version of itself. Quality is what separates casual from sloppy.'
    };

    alert(details[style] || 'Coming soon...');
}

// Sticky nav behavior
let lastScroll = 0;
function handleScroll() {
    const nav = document.getElementById('main-nav');
    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
        nav.style.transform = 'translateY(0)';
        return;
    }

    if (currentScroll > lastScroll && currentScroll > 100) {
        // Scrolling down
        nav.style.transform = 'translateY(-100%)';
    } else {
        // Scrolling up
        nav.style.transform = 'translateY(0)';
    }

    lastScroll = currentScroll;
}

// Initialize
function init() {
    closeMenuOnClick();
    setupNavigation();

    // Only setup scroll listener after entering site
    window.addEventListener('scroll', handleScroll);
}

// Run initialization when DOM is ready
document.addEventListener('DOMContentLoaded', init);
