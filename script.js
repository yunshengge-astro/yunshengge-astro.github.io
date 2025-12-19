// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    // Function to show a specific section
    function showSection(targetId) {
        // Hide all sections
        sections.forEach(section => {
            section.classList.remove('active');
        });

        // Remove active class from all nav links
        navLinks.forEach(link => {
            link.classList.remove('active');
        });

        // Show target section
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            targetSection.classList.add('active');
        }

        // Add active class to corresponding nav link
        const activeLink = document.querySelector(`a[href="${targetId}"]`);
        if (activeLink) {
            activeLink.classList.add('active');
        }
    }

    // Add click event listeners to navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            showSection(targetId);
            
            // Update URL hash without scrolling
            history.pushState(null, null, targetId);
        });
    });

    // Handle browser back/forward buttons
    window.addEventListener('popstate', function() {
        const hash = window.location.hash || '#home';
        showSection(hash);
    });

    // Show initial section based on URL hash
    const initialHash = window.location.hash || '#home';
    showSection(initialHash);

    // Smooth scrolling for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            
            // Only prevent default for section navigation, not for other anchors
            if (href === '#home' || href === '#cv' || href === '#research') {
                e.preventDefault();
                showSection(href);
                history.pushState(null, null, href);
            }
        });
    });

    // Add scroll effect to navbar
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', function() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });

    // Add animation on scroll for elements
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.cv-item, .paper, .project');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Utility function to add new sections easily
function addSection(sectionId, title, content) {
    // Add navigation item
    const navMenu = document.querySelector('.nav-menu');
    const newNavItem = document.createElement('li');
    newNavItem.className = 'nav-item';
    newNavItem.innerHTML = `<a href="#${sectionId}" class="nav-link">${title}</a>`;
    navMenu.appendChild(newNavItem);

    // Add section content
    const main = document.querySelector('main');
    const newSection = document.createElement('section');
    newSection.id = sectionId;
    newSection.className = 'section';
    newSection.innerHTML = `
        <div class="container">
            <h2 class="section-title">${title}</h2>
            ${content}
        </div>
    `;
    main.appendChild(newSection);

    // Re-initialize navigation for new section
    const newNavLink = newNavItem.querySelector('.nav-link');
    newNavLink.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        
        // Hide all sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });

        // Remove active class from all nav links
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });

        // Show target section and activate nav link
        document.querySelector(targetId).classList.add('active');
        this.classList.add('active');
        
        history.pushState(null, null, targetId);
    });
}

// Example usage of addSection function:
// addSection('teaching', 'Teaching', '<p>Your teaching content here...</p>');
// addSection('awards', 'Awards', '<p>Your awards content here...</p>');