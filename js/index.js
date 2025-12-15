document.addEventListener('DOMContentLoaded', function () {
    // ================== Language Toggle Functionality ==================
    const langToggleButton = document.getElementById('lang-toggle-button');
    const htmlElement = document.documentElement;
    const langTextSpan = langToggleButton?.querySelector('.lang-text');

    function setLanguage(lang) {
        if (lang === 'ar') {
            htmlElement.dir = 'rtl';
            document.body.classList.add('rtl');
            if (langTextSpan) langTextSpan.textContent = 'EN';
        } else { // lang === 'en'
            htmlElement.dir = 'ltr';
            document.body.classList.remove('rtl');
            if (langTextSpan) langTextSpan.textContent = 'AR';
        }
        langToggleButton?.setAttribute('data-current-lang', lang);
        localStorage.setItem('preferredLang', lang);
    }

    // Initialize language
    const storedLang = localStorage.getItem('preferredLang') || 'en';
    setLanguage(storedLang);

    // Toggle language on button click
    langToggleButton?.addEventListener('click', function () {
        const currentLang = this.getAttribute('data-current-lang');
        setLanguage(currentLang === 'en' ? 'ar' : 'en');
    });

    // ================== Navigation Active State Management ==================
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const dropdownToggles = document.querySelectorAll('.nav-item.dropdown > .nav-link.dropdown-toggle');

    function clearActiveClass() {
        navLinks.forEach(link => link.classList.remove('active'));
    }

    // Set initial active state
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    navLinks.forEach(link => {
        if (!link.classList.contains('dropdown-toggle')) {
            const linkPath = link.href.split('/').pop() || 'index.html';
            if (linkPath === currentPath) {
                clearActiveClass();
                link.classList.add('active');
            }
        }
    });

    // Handle nav link clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            if (!this.classList.contains('dropdown-toggle')) {
                clearActiveClass();
                this.classList.add('active');
            }
        });
    });

    // Handle dropdown menus
    dropdownToggles.forEach(toggle => {
        const parentNavItem = toggle.closest('.nav-item.dropdown');
        if (!parentNavItem) return;

        parentNavItem.addEventListener('show.bs.dropdown', function () {
            clearActiveClass();
            toggle.classList.add('active');
        });

        parentNavItem.addEventListener('hide.bs.dropdown', function () {
            toggle.classList.remove('active');
            // Re-check active state after dropdown closes
            navLinks.forEach(link => {
                if (!link.classList.contains('dropdown-toggle')) {
                    const linkPath = link.href.split('/').pop() || 'index.html';
                    if (linkPath === currentPath) link.classList.add('active');
                }
            });
        });

        // Handle dropdown items
        const dropdownItems = parentNavItem.querySelectorAll('.dropdown-item');
        dropdownItems.forEach(item => {
            item.addEventListener('click', clearActiveClass);
        });
    });

    // ================== Stats Counter Animation ==================
    function initStats() {
        const counters = document.querySelectorAll('.stat-number');
        const speed = 200;

        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-count');
                const count = +counter.innerText;
                const increment = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + increment);
                    setTimeout(updateCount, 10);
                } else {
                    counter.innerText = target;
                }
            };

            const observer = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    updateCount();
                    observer.unobserve(counter);
                }
            });

            observer.observe(counter);
        });
    }

    // ================== Like Button Functionality ==================
    
    function setupLikeButtons() {
        const likeButtons = document.querySelectorAll('.like-btn');

        likeButtons.forEach(button => {
            button.addEventListener('click', function () {
                const icon = this.querySelector('i');
                if (icon.classList.contains('far')) {
                    icon.classList.remove('far');
                    icon.classList.add('fas');
                } else {
                    icon.classList.remove('fas');
                    icon.classList.add('far');
                }
            });
        });
    }

    // ================== Scroll Effects ==================
    window.addEventListener('scroll', function () {
        // Navbar effect
        const navbar = document.querySelector('.navbar');
        if (navbar) {
            navbar.style.backgroundColor = window.scrollY > 50
                ? 'var(--navbar-color-down)'
                : 'var(--navbar-color-up)';
            navbar.style.boxShadow = window.scrollY > 50
                ? '0 5px 20px rgba(0, 0, 0, 0.1)'
                : 'none';
            navbar.style.padding = '10px 0';
        }

        // Scroll-to-top button
        const scrollTopBtn = document.querySelector('.scroll-top');
        if (scrollTopBtn) {
            scrollTopBtn.classList.toggle('visible', window.scrollY > 300);
        }
    });

    // ================== Carousel Initialization ==================
    document.querySelectorAll('.carousel').forEach(carousel => {
        new bootstrap.Carousel(carousel, {
            interval: 5000,
            wrap: true
        });
    });

    
    const mainCarousel = document.querySelector('#mainCarousel');
    if (mainCarousel) {
        mainCarousel.addEventListener('slide.bs.carousel', function (e) {
            const caption = e.relatedTarget.querySelector('.carousel-caption');
            if (caption) {
                caption.style.transform = 'translateY(50px)';
                caption.style.opacity = '0';
                setTimeout(() => {
                    caption.style.transform = 'translateY(0)';
                    caption.style.opacity = '1';
                }, 300);
            }
        });
    }

    // ================== Notification Badges ==================
    document.querySelectorAll('.notification-badge').forEach(badge => {
        badge.addEventListener('click', function (e) {
            e.stopPropagation();
            this.textContent = '0';
            this.style.backgroundColor = '#2ecc71';
            setTimeout(() => this.style.display = 'none', 1000);
        });
    });

    // ================== Scroll-to-Top Button ==================
    document.querySelector('.scroll-top')?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ================== Animation on Scroll ==================
    function animateOnScroll() {
        document.querySelectorAll('.section-title, .stat-item, .news-card, .team-member-card-2, .testimonial-card, .partner-logo')
            .forEach(element => {
                const isVisible = element.getBoundingClientRect().top < window.innerHeight / 1.3;
                element.classList.toggle('animated', isVisible);
            });
    }

    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Run once on load

    // ================== Dynamic Content Loading ==================
    async function loadSection(id, file) {
        try {
            const response = await fetch(file);
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            const content = await response.text();
            const element = document.getElementById(id);
            if (element) {
                element.innerHTML = content;
                if (id === 'stats') {
                    initStats();
                }
                if (id === 'news') {
                    // هنا يتم استدعاء الوظيفة الجديدة بعد تحميل قسم الأخبار
                    setupLikeButtons();
                }
            }
        } catch (err) {
            console.error(`Error loading ${file}:`, err);
            const element = document.getElementById(id);
            if (element) element.innerHTML = `<p class="error">Error loading content</p>`;
        }
    }

    function includeHTML() {
        loadSection('hero', 'section/hero.html');
        loadSection('stats', 'section/stats.html');
        loadSection('news', 'section/news.html');
        loadSection('Experts', 'section/Experts.html');
        loadSection('Testimonials', 'section/Testimonials.html');
        loadSection('Partners', 'section/Partners.html');
    }

    // Start loading sections
    includeHTML();
});