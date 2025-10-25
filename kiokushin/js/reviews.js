// Слайдер для отзывов
const reviewsSlider = document.querySelector('.reviews-slider');
if (reviewsSlider) {
    const track = reviewsSlider.querySelector('.reviews-track');
    const cards = track.querySelectorAll('.review-card');
    const prevBtn = reviewsSlider.querySelector('.reviews-prev');
    const nextBtn = reviewsSlider.querySelector('.reviews-next');
    let currentIndex = 0;
    let visibleCount = 3; // По умолчанию 3
    let slideWidth = (reviewsSlider.offsetWidth + 30) / visibleCount; // +gap
    let autoTimer;
    const autoInterval = 10000; // 10 сек

    function updateVisibleCount() {
        if (window.innerWidth <= 768) {
            visibleCount = 1;
        } else if (window.innerWidth <= 1024) {
            visibleCount = 2;
        } else {
            visibleCount = 3;
        }
        slideWidth = (reviewsSlider.offsetWidth + 30) / visibleCount;
        updateSlide();
    }

    function updateSlide() {
        const maxIndex = cards.length - visibleCount;
        if (currentIndex > maxIndex) currentIndex = maxIndex;
        if (currentIndex < 0) currentIndex = 0;
        track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
    }

    function nextSlide() {
        currentIndex++;
        if (currentIndex > cards.length - visibleCount) {
            currentIndex = 0;
        }
        updateSlide();
    }

    function prevSlide() {
        currentIndex--;
        if (currentIndex < 0) {
            currentIndex = cards.length - visibleCount;
        }
        updateSlide();
    }

    function startAuto() {
        autoTimer = setInterval(nextSlide, autoInterval);
    }

    function stopAuto() {
        clearInterval(autoTimer);
    }

    nextBtn.addEventListener('click', () => {
        stopAuto();
        nextSlide();
        startAuto();
    });

    prevBtn.addEventListener('click', () => {
        stopAuto();
        prevSlide();
        startAuto();
    });

    reviewsSlider.addEventListener('mouseenter', stopAuto);
    reviewsSlider.addEventListener('mouseleave', startAuto);

    window.addEventListener('resize', () => {
        updateVisibleCount();
    });

    updateVisibleCount();
    startAuto();
}

// Анимация для блока Reviews (добавь к observer, если нужно)
const reviewCards = document.querySelectorAll('.review-card');
const reviewObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

reviewCards.forEach(card => {
    card.style.opacity = 0;
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    reviewObserver.observe(card);
});