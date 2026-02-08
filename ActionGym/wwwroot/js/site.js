// Action Gym - JS Interop Module
// All JavaScript interop functions for Blazor WASM

// ============================================
// THEME MANAGER
// ============================================
window.themeManager = {
    get: function () {
        return document.documentElement.getAttribute('data-bs-theme') || 'light';
    },

    set: function (theme) {
        document.documentElement.setAttribute('data-bs-theme', theme);
        localStorage.setItem('theme', theme);
        return theme;
    },

    getStored: function () {
        return localStorage.getItem('theme');
    },

    getPreferred: function () {
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    },

    toggle: function () {
        const currentTheme = this.get();
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        return this.set(newTheme);
    }
};

// ============================================
// LANGUAGE MANAGER
// ============================================
window.languageManager = {
    set: function (lang, dir) {
        const htmlElement = document.documentElement;
        
        // Set language and direction
        htmlElement.setAttribute('lang', lang);
        htmlElement.setAttribute('dir', dir);
        
        // Swap Bootstrap CSS for RTL/LTR
        const bootstrapLink = document.getElementById('bootstrap-css');
        if (bootstrapLink) {
            if (dir === 'rtl') {
                bootstrapLink.href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css';
            } else {
                bootstrapLink.href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css';
            }
        }
        
        // Store preference
        localStorage.setItem('lang', lang);
        localStorage.setItem('dir', dir);
        
        return { lang: lang, dir: dir };
    },

    get: function () {
        return {
            lang: localStorage.getItem('lang') || 'en',
            dir: localStorage.getItem('dir') || 'ltr'
        };
    },

    getLang: function () {
        return localStorage.getItem('lang') || 'en';
    },

    getDir: function () {
        return localStorage.getItem('dir') || 'ltr';
    }
};

// ============================================
// SCROLL MANAGER
// ============================================
window.scrollManager = {
    scrollToSection: function (id) {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            return true;
        }
        return false;
    },

    scrollToTop: function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    },

    getScrollPosition: function () {
        return window.scrollY || window.pageYOffset;
    },

    onScroll: function (dotNetHelper, methodName) {
        // Store reference for cleanup
        if (!window._scrollHandler) {
            window._scrollHandler = function () {
                const scrollY = window.scrollY || window.pageYOffset;
                dotNetHelper.invokeMethodAsync(methodName, scrollY);
            };
            window.addEventListener('scroll', window._scrollHandler, { passive: true });
        }
    },

    removeScrollListener: function () {
        if (window._scrollHandler) {
            window.removeEventListener('scroll', window._scrollHandler);
            window._scrollHandler = null;
        }
    },

    // Navbar scroll effect
    addNavbarScrollEffect: function (navId, threshold) {
        const nav = document.getElementById(navId);
        if (!nav) return;

        window.addEventListener('scroll', function () {
            if (window.scrollY > (threshold || 50)) {
                nav.classList.add('navbar-scrolled');
            } else {
                nav.classList.remove('navbar-scrolled');
            }
        }, { passive: true });
    }
};

// ============================================
// AOS (ANIMATE ON SCROLL) MANAGER
// ============================================
window.aosManager = {
    init: function (options) {
        if (typeof AOS !== 'undefined') {
            const defaultOptions = {
                duration: 800,
                easing: 'ease-in-out',
                once: true,
                offset: 100,
                delay: 0,
                disable: false
            };
            
            const finalOptions = Object.assign({}, defaultOptions, options || {});
            AOS.init(finalOptions);
            return true;
        }
        console.warn('AOS library not loaded');
        return false;
    },

    refresh: function () {
        if (typeof AOS !== 'undefined') {
            AOS.refresh();
            return true;
        }
        return false;
    },

    refreshHard: function () {
        if (typeof AOS !== 'undefined') {
            AOS.refreshHard();
            return true;
        }
        return false;
    }
};

// ============================================
// BOOTSTRAP INTEROP
// ============================================
window.bootstrapInterop = {
    // Modal methods
    showModal: function (id) {
        const element = document.getElementById(id);
        if (element && typeof bootstrap !== 'undefined') {
            const modal = new bootstrap.Modal(element);
            modal.show();
            return true;
        }
        return false;
    },

    hideModal: function (id) {
        const element = document.getElementById(id);
        if (element && typeof bootstrap !== 'undefined') {
            const modalInstance = bootstrap.Modal.getInstance(element);
            if (modalInstance) {
                modalInstance.hide();
                return true;
            }
        }
        return false;
    },

    // Tooltip methods
    initTooltips: function () {
        if (typeof bootstrap !== 'undefined') {
            const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
            tooltipTriggerList.map(function (tooltipTriggerEl) {
                return new bootstrap.Tooltip(tooltipTriggerEl);
            });
            return true;
        }
        return false;
    },

    // Carousel methods
    initCarousel: function (id, options) {
        const element = document.getElementById(id);
        if (element && typeof bootstrap !== 'undefined') {
            const defaultOptions = {
                interval: 5000,
                wrap: true,
                keyboard: true,
                pause: 'hover'
            };
            const finalOptions = Object.assign({}, defaultOptions, options || {});
            const carousel = new bootstrap.Carousel(element, finalOptions);
            return true;
        }
        return false;
    },

    // Toast methods
    showToast: function (id) {
        const element = document.getElementById(id);
        if (element && typeof bootstrap !== 'undefined') {
            const toast = new bootstrap.Toast(element);
            toast.show();
            return true;
        }
        return false;
    }
};

// ============================================
// UTILITY FUNCTIONS
// ============================================
window.utilityFunctions = {
    // Focus management
    focusElement: function (id) {
        const element = document.getElementById(id);
        if (element) {
            element.focus();
            return true;
        }
        return false;
    },

    // Copy to clipboard
    copyToClipboard: function (text) {
        if (navigator.clipboard) {
            return navigator.clipboard.writeText(text)
                .then(() => true)
                .catch(() => false);
        }
        return Promise.resolve(false);
    },

    // Get element dimensions
    getElementDimensions: function (id) {
        const element = document.getElementById(id);
        if (element) {
            const rect = element.getBoundingClientRect();
            return {
                width: rect.width,
                height: rect.height,
                top: rect.top,
                left: rect.left
            };
        }
        return null;
    },

    // Prevent body scroll (useful for modals)
    preventBodyScroll: function (prevent) {
        if (prevent) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    },

    // Detect mobile device
    isMobileDevice: function () {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    },

    // Get viewport dimensions
    getViewportDimensions: function () {
        return {
            width: window.innerWidth,
            height: window.innerHeight
        };
    },

    // Local storage helpers
    setLocalStorage: function (key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (e) {
            console.error('Error setting localStorage:', e);
            return false;
        }
    },

    getLocalStorage: function (key) {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : null;
        } catch (e) {
            console.error('Error getting localStorage:', e);
            return null;
        }
    },

    removeLocalStorage: function (key) {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (e) {
            return false;
        }
    }
};

// ============================================
// FORM HELPERS
// ============================================
window.formHelpers = {
    // Auto-resize textarea
    autoResizeTextarea: function (id) {
        const textarea = document.getElementById(id);
        if (textarea) {
            textarea.style.height = 'auto';
            textarea.style.height = textarea.scrollHeight + 'px';
        }
    },

    // Validate email
    validateEmail: function (email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    },

    // Validate phone
    validatePhone: function (phone) {
        const re = /^[\d\s\-\+\(\)]+$/;
        return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
    }
};

// ============================================
// IMAGE HELPERS
// ============================================
window.imageHelpers = {
    // Preload image
    preloadImage: function (src) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => resolve(true);
            img.onerror = () => reject(false);
            img.src = src;
        });
    },

    // Lazy load images
    initLazyLoading: function () {
        if ('loading' in HTMLImageElement.prototype) {
            const images = document.querySelectorAll('img[loading="lazy"]');
            images.forEach(img => {
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                }
            });
        } else {
            // Fallback for browsers that don't support lazy loading
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lozad.js/1.16.0/lozad.min.js';
            document.body.appendChild(script);
        }
    }
};

// ============================================
// INITIALIZATION
// ============================================
console.log('✅ Action Gym JS Interop loaded successfully');

// Auto-initialize on DOMContentLoaded if not already loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
        console.log('🏋️ Action Gym - DOM Ready');
    });
} else {
    console.log('🏋️ Action Gym - DOM Already Ready');
}
