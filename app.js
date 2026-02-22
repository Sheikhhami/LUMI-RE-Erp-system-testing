document.addEventListener('DOMContentLoaded', () => {
    const navItems = document.querySelectorAll('.nav-item[data-module]');
    const views = document.querySelectorAll('.view');
    const searchInput = document.querySelector('.search-bar input');

    // Live Production Simulation (Atelier Pulse)
    const simulateProduction = () => {
        const activeTags = document.querySelectorAll('.status-tag.pulse-green');
        activeTags.forEach(tag => {
            // Add a subtle ripple effect to 'Active' tags
            tag.style.boxShadow = `0 0 0 ${Math.random() * 10}px rgba(34, 197, 94, 0.2)`;
        });

        // Update efficiency for LM-01
        const efficiencyCell = document.querySelector('td:last-child'); // First machine efficiency
        if (efficiencyCell) {
            let currentEff = parseFloat(efficiencyCell.textContent);
            let drift = (Math.random() - 0.5) * 0.5;
            efficiencyCell.textContent = Math.min(100, Math.max(90, currentEff + drift)).toFixed(1) + '%';
        }
    };

    setInterval(simulateProduction, 3000);

    // Module Switching Logic
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            const moduleName = item.getAttribute('data-module');

            // Update Active Nav Item
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Show Target View
            views.forEach(view => {
                if (view.id === `${moduleName}-view`) {
                    view.classList.remove('hidden');
                } else {
                    view.classList.add('hidden');
                }
            });

            // Re-initialize icons just in case (though usually not needed if only toggling visibility)
            if (window.lucide) {
                lucide.createIcons();
            }
        });
    });

    // Mock Search Functionality
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        console.log(`Searching for: ${query}`);
        // Future: Filter table rows or card data
    });

    // Luxury Entry Animation logic handled by CSS classes (.view rendered with fadeInUp)

    // Magnetic Buttons (Atelier Style)
    const magneticBtns = document.querySelectorAll('.primary-btn, .icon-btn, .nav-item');

    function initMagneticButtons(buttons) {
        buttons.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;

                btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
            });

            btn.addEventListener('mouseleave', () => {
                btn.style.transform = 'translate(0, 0)';
            });
        });
    }

    initMagneticButtons(magneticBtns);

    // Initial Icon Load
    if (window.lucide) lucide.createIcons();
});
