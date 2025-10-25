// Toggle для мобильного меню
function toggleMobileMenu() {
    const mobileNav = document.querySelector('.mobile-nav');
    const burger = document.querySelector('.burger-menu');
    mobileNav.classList.toggle('visible');
    burger.classList.toggle('active');
}