// ================================================================
// CUMILLA POLYTECHNIC INSTITUTE - MAIN APPLICATION SCRIPT
// Global utilities, sidebar toggle, animations, and interactions
// ================================================================

'use strict';

// ============================================================
// GLOBAL STATE
// ============================================================
const App = {
    sidebarCollapsed: false,
    theme: localStorage.getItem('theme') || 'light'
};

// ============================================================
// DOM READY
// ============================================================
document.addEventListener('DOMContentLoaded', function () {
    initializeTheme();
    initializeSidebar();
    initializeNavbar();
    initializeBootstrapComponents(); // Replaces manual modal/tooltip/dropdown handling
    initializeAnimatedCounters();
    initializePageAnimations();
    initializeForms();
});

// ============================================================
// THEME MANAGEMENT (Dark Mode)
// ============================================================
function initializeTheme() {
    // Apply saved theme
    document.documentElement.setAttribute('data-theme', App.theme);

    // Create or bind toggle button
    const toggleBtn = document.getElementById('theme-toggle');
    if (toggleBtn) {
        updateThemeIcon(toggleBtn);
        toggleBtn.addEventListener('click', function () {
            toggleTheme();
        });
    }
}

function toggleTheme() {
    App.theme = App.theme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', App.theme);
    localStorage.setItem('theme', App.theme);

    // Update all toggle buttons (in case there are multiple, e.g. mobile/desktop)
    const toggleBtns = document.querySelectorAll('#theme-toggle, .theme-toggle');
    toggleBtns.forEach(btn => updateThemeIcon(btn));
}

function updateThemeIcon(btn) {
    const icon = btn.querySelector('i');
    if (icon) {
        if (App.theme === 'dark') {
            icon.className = 'bi bi-sun-fill';
        } else {
            icon.className = 'bi bi-moon-stars-fill';
        }
    }
}

// ============================================================
// SIDEBAR FUNCTIONALITY
// ============================================================
function initializeSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const overlay = document.querySelector('.sidebar-overlay');

    if (!sidebar) return;

    const sidebarToggles = document.querySelectorAll('.sidebar-toggle, .sidebar-toggler');



    if (sidebarToggles.length > 0) {
        sidebarToggles.forEach(toggle => {
            toggle.addEventListener('click', toggleSidebar);
        });
    }

    if (overlay) {
        overlay.addEventListener('click', closeSidebar);
    }

    // Handle window resize
    window.addEventListener('resize', function () {
        if (window.innerWidth >= 992) {
            overlay?.classList.remove('show');
            // Reset to desktop state if needed
        }
    });
}

function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const contentWrapper = document.querySelector('.content-wrapper');
    const overlay = document.querySelector('.sidebar-overlay');

    if (window.innerWidth < 992) {
        // Mobile: show/hide sidebar
        sidebar?.classList.toggle('show');
        overlay?.classList.toggle('show');
    } else {
        // Desktop: collapse/expand sidebar
        App.sidebarCollapsed = !App.sidebarCollapsed;
        contentWrapper?.classList.toggle('sidebar-collapsed');
        document.body.classList.toggle('sidebar-collapsed');

        // Persist state if needed (optional)
    }
}

function closeSidebar() {
    const sidebar = document.querySelector('.sidebar');
    const overlay = document.querySelector('.sidebar-overlay');

    sidebar?.classList.remove('show');
    overlay?.classList.remove('show');
}

// ============================================================
// NAVBAR FUNCTIONALITY
// ============================================================
function initializeNavbar() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', function () {
        if (window.scrollY > 10) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ============================================================
// BOOTSTRAP 5 COMPONENTS
// ============================================================
function initializeBootstrapComponents() {
    // Initialize all tooltips
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Initialize all popovers
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });

    // Note: Modals and Dropdowns work automatically with data-bs-toggle attributes
    // We do NOT need to manually initialize them or add click listeners unless we need custom behavior.
}

// ============================================================
// ANIMATED COUNTERS & PAGE ANIMATIONS
// ============================================================
function initializeAnimatedCounters() {
    const counters = document.querySelectorAll('.counter');
    // Simple Intersection Observer for counters
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const duration = 2000;
                const start = 0;
                const increment = target / (duration / 16);

                let current = start;
                const update = () => {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.ceil(current).toLocaleString();
                        requestAnimationFrame(update);
                    } else {
                        counter.textContent = target.toLocaleString();
                    }
                };
                update();
                counter.classList.add('animated');
            }
        });
    });

    counters.forEach(c => observer.observe(c));
}

function initializePageAnimations() {
    document.body.classList.add('page-animate');

    // Stagger visuals
    const elements = document.querySelectorAll('.card, .stat-card, .table-wrapper');
    elements.forEach((el, index) => {
        el.style.animationDelay = `${index * 0.05}s`;
        el.classList.add('fade-in'); // Assuming fade-in CSS exists
    });
}

// ============================================================
// FORM UTILITIES
// ============================================================
function initializeForms() {
    const forms = document.querySelectorAll('.needs-validation');
    forms.forEach(form => {
        form.addEventListener('submit', event => {
            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
            }
            form.classList.add('was-validated');
        }, false);
    });
}

// ============================================================
// TOAST NOTIFICATIONS
// ============================================================
function showToast(message, type = 'info', duration = 3000) {
    // Use Bootstrap 5 Toasts if HTML structure exists, or custom fallback
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container position-fixed top-0 end-0 p-3';
        container.style.zIndex = 1100;
        document.body.appendChild(container);
    }

    const toastId = 'toast-' + Date.now();
    const bgClass = type === 'success' ? 'bg-success text-white' :
        type === 'error' ? 'bg-danger text-white' :
            type === 'warning' ? 'bg-warning text-dark' : 'bg-primary text-white';

    const html = `
        <div id="${toastId}" class="toast align-items-center ${bgClass} border-0" role="alert" aria-live="assertive" aria-atomic="true">
            <div class="d-flex">
                <div class="toast-body">
                    ${message}
                </div>
                <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button>
            </div>
        </div>
    `;

    container.insertAdjacentHTML('beforeend', html);
    const toastEl = document.getElementById(toastId);
    const toast = new bootstrap.Toast(toastEl, { delay: duration });
    toast.show();

    toastEl.addEventListener('hidden.bs.toast', () => {
        toastEl.remove();
    });
}

// ============================================================
// UTILITIES
// ============================================================
window.confirm = function (message, onConfirm) {
    // We can replace window.confirm with a nice Bootstrap modal if desired
    // For now, let's stick to native strictly or a simple custom one. 
    // To minimize complexity, we'll use a custom one that mimics Bootstrap.

    const modalHtml = `
    <div class="modal fade" id="confirmModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Confirm Action</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <p>${message}</p>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                    <button type="button" class="btn btn-primary" id="confirmBtn">Confirm</button>
                </div>
            </div>
        </div>
    </div>`;

    // Remove existing if any
    const existing = document.getElementById('confirmModal');
    if (existing) existing.remove();

    document.body.insertAdjacentHTML('beforeend', modalHtml);
    const modalEl = document.getElementById('confirmModal');
    const modal = new bootstrap.Modal(modalEl);

    document.getElementById('confirmBtn').onclick = () => {
        if (onConfirm) onConfirm();
        modal.hide();
    };

    modal.show();
};

window.App = App;

