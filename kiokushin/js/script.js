// Динамика: fade-in для текста в интро
document.addEventListener('DOMContentLoaded', () => {
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach((el, index) => {
        setTimeout(() => {
            el.classList.add('visible');
        }, index * 500); // Задержка для последовательного появления
    });
});

// Изменение header при скролле
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Простая анимация для кнопки signup (пульсация)
const signupBtn = document.querySelector('.signup-btn');
setInterval(() => {
    signupBtn.style.transform = 'scale(1.02)';
    setTimeout(() => {
        signupBtn.style.transform = 'scale(1)';
    }, 300);
}, 2000);

// Динамический padding для body под fixed header
window.addEventListener('load', () => {
    const header = document.querySelector('header');
    document.body.style.paddingTop = `${header.offsetHeight}px`;
});

window.addEventListener('resize', () => {
    const header = document.querySelector('header');
    document.body.style.paddingTop = `${header.offsetHeight}px`;
});

// Динамический vh для мобильных
function setDynamicVH() {
    let vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);
}
window.addEventListener('resize', setDynamicVH);
setDynamicVH();

// Плавный скролл к верху
function scrollToTop() {
    event.preventDefault(); /* Отмена default anchor */
    window.scrollTo({
        top: 0,
        behavior: 'smooth' /* Плавно */
    });
}

// Fallback для smooth scroll если CSS не поддерживается
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});