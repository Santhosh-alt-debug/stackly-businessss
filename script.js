// DOM Elements
const logo = document.getElementById('logo');
const footerLogo = document.getElementById('footerLogo');
const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
const navLinks = document.querySelectorAll('.nav-link');
const footerLinks = document.querySelectorAll('.footer-link');
const pageSections = document.querySelectorAll('.page-section');
const getStartedButtons = document.querySelectorAll('.get-started-btn');
const learnMoreBtn = document.getElementById('learnMoreBtn');
const socialIcons = document.querySelectorAll('.social-icon');
const featureLinks = document.querySelectorAll('.feature-link, .service-link');
const legalLinks = document.querySelectorAll('.footer-links a.fake-link');
const productsLinks = document.querySelectorAll('.products-list a');

// Current active page
let currentPage = 'home';

// Function to refresh page
function refreshPage() {
    window.location.reload();
}

// Function to navigate to a specific page
function navigateToPage(pageId) {
    // Hide all page sections
    pageSections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Show the requested page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        currentPage = pageId;
        
        // Update active navigation link
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === pageId) {
                link.classList.add('active');
            }
        });
        
        // Update active footer link
        footerLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === pageId) {
                link.classList.add('active');
            }
        });
        
        // Scroll to top of page
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// Function to show 404 page with active link underline
function show404Page(clickedPageId) {
    // Hide all page sections
    pageSections.forEach(section => {
        section.classList.remove('active');
    });
    
    // Clear any existing content in error page
    const errorPage = document.getElementById('error-page');
    
    // Create premium 404 page
    errorPage.innerHTML = `
        <div class="error-container">
            <div class="error-animation">
                <div class="error-circle error-circle-1"></div>
                <div class="error-circle error-circle-2"></div>
                <div class="error-circle error-circle-3"></div>
                <div class="error-number">404</div>
            </div>
            <h2 class="error-title">Page Not Found</h2>
            <p class="error-description">The page you're looking for doesn't exist or has been moved.</p>
            <div class="error-actions">
                <button class="back-btn" id="goBackBtn">
                    <i class="fas fa-arrow-left"></i> Go Back to Home
                </button>
            </div>
        </div>
    `;
    
    errorPage.classList.add('active');
    
    // IMPORTANT: When showing 404 page, keep the clicked link active for underline
    navLinks.forEach(link => {
        link.classList.remove('active');
        // Make the clicked fake link active (for underline)
        if (clickedPageId && link.getAttribute('data-page') === clickedPageId) {
            link.classList.add('active');
        }
    });
    
    // For footer links
    footerLinks.forEach(link => {
        link.classList.remove('active');
        if (clickedPageId && link.getAttribute('data-page') === clickedPageId) {
            link.classList.add('active');
        }
    });
    
    // Close mobile menu if open
    if (mainNav.classList.contains('active')) {
        mainNav.classList.remove('active');
        const menuIcon = menuToggle.querySelector('i');
        if (menuIcon) {
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        }
        document.body.style.overflow = 'auto';
    }
    
    // Add event listener for Go Back button
    setTimeout(() => {
        const goBackBtn = document.getElementById('goBackBtn');
        if (goBackBtn) {
            goBackBtn.addEventListener('click', function(e) {
                e.preventDefault();
                // Go back to home page
                navigateToPage('home');
            });
        }
    }, 100);
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Event Listeners
// Logo click event (refresh page)
logo.addEventListener('click', refreshPage);
footerLogo.addEventListener('click', refreshPage);

// Menu toggle for mobile
menuToggle.addEventListener('click', function() {
    mainNav.classList.toggle('active');
    
    // Change icon based on menu state
    const icon = menuToggle.querySelector('i');
    if (mainNav.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
        document.body.style.overflow = 'hidden';
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
        document.body.style.overflow = 'auto';
    }
});

// Navigation link click events
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const pageId = this.getAttribute('data-page');
        
        // Check if this is a fake link (should show 404)
        if (this.classList.contains('fake-link')) {
            show404Page(pageId);
            return;
        }
        
        // Get the page to navigate to
        if (pageId) {
            navigateToPage(pageId);
        }
        
        // Close mobile menu if open
        if (mainNav.classList.contains('active')) {
            mainNav.classList.remove('active');
            menuToggle.querySelector('i').classList.remove('fa-times');
            menuToggle.querySelector('i').classList.add('fa-bars');
            document.body.style.overflow = 'auto';
        }
    });
});

// Footer link click events
footerLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const pageId = this.getAttribute('data-page');
        
        // Check if this is a fake link (should show 404)
        if (this.classList.contains('fake-link')) {
            show404Page(pageId);
            return;
        }
        
        // Get the page to navigate to
        if (pageId) {
            navigateToPage(pageId);
        }
    });
});

// Feature and Service links (Explore Service, Learn More)
featureLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const pageId = this.getAttribute('data-page');
        show404Page(pageId);
    });
});

// Social media icon click events
socialIcons.forEach(icon => {
    icon.addEventListener('click', function(e) {
        e.preventDefault();
        const pageId = this.getAttribute('data-page');
        show404Page(pageId);
    });
});

// LEGAL LINKS - All show 404 page
if (legalLinks) {
    legalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            show404Page(pageId);
        });
    });
}

// PRODUCTS LINKS - All show 404 page
if (productsLinks) {
    productsLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const pageId = this.getAttribute('data-page');
            show404Page(pageId);
        });
    });
}

// Get Started buttons - All show 404 page
getStartedButtons.forEach(button => {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const pageId = this.getAttribute('data-page');
        show404Page(pageId);
    });
});

// Learn More button - Goes to Services page
if (learnMoreBtn) {
    learnMoreBtn.addEventListener('click', function(e) {
        e.preventDefault();
        navigateToPage('services');
    });
}

// Contact form submission
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        // Show success message
        alert(`Thank you ${name}! Your message "${subject}" has been received. We'll get back to you at ${email} within 24 hours.`);
        
        // Reset form
        contactForm.reset();
    });
}

// Close mobile menu when clicking outside
document.addEventListener('click', function(e) {
    if (!mainNav.contains(e.target) && !menuToggle.contains(e.target) && mainNav.classList.contains('active')) {
        mainNav.classList.remove('active');
        menuToggle.querySelector('i').classList.remove('fa-times');
        menuToggle.querySelector('i').classList.add('fa-bars');
        document.body.style.overflow = 'auto';
    }
});

// Initialize page - show home page by default
window.addEventListener('DOMContentLoaded', function() {
    // Make sure home page is active
    navigateToPage('home');
    
    // Close mobile menu on page load
    mainNav.classList.remove('active');
    if (menuToggle.querySelector('i')) {
        menuToggle.querySelector('i').classList.remove('fa-times');
        menuToggle.querySelector('i').classList.add('fa-bars');
    }
    
    // Add animation to elements on page load
    setTimeout(() => {
        document.querySelectorAll('.feature-card, .service-card').forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
        });
    }, 500);
});

// Make functions globally available
window.show404Page = show404Page;
window.navigateToPage = navigateToPage;