// Initialise the 3D parallax effect on every Atropos card on the page.
document.querySelectorAll('.atropos').forEach((el) => {
    Atropos({ el });
});

// Scroll-triggered animations
new WOW({
    boxClass: 'wow',
    animateClass: 'animate__animated',
    offset: 0,
    mobile: true,
    live: true,
}).init();

// Custom cursor (only on devices with a real mouse)
const cursor = document.querySelector('.cursor');
const hasMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

if (cursor && hasMouse) {
    document.addEventListener('mousemove', (e) => {
        cursor.style.top = (e.pageY - 10) + 'px';
        cursor.style.left = (e.pageX - 10) + 'px';
    });

    document.addEventListener('click', () => {
        cursor.classList.add('expand');
        setTimeout(() => cursor.classList.remove('expand'), 500);
    });
} else if (cursor) {
    cursor.remove();
}

// Close the mobile menu after choosing a link
const navCollapse = document.getElementById('navbarSupportedContent');
document.querySelectorAll('#navbarSupportedContent .nav-link').forEach((link) => {
    link.addEventListener('click', () => {
        if (navCollapse.classList.contains('show')) {
            bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
        }
    });
});

// Keep the "Search" button from reloading the page
const searchForm = document.querySelector('#Nav form');
if (searchForm) {
    searchForm.addEventListener('submit', (e) => e.preventDefault());
}
