// Слайдер для галереи в блоке About (multi-item)
const gallerySlider = document.querySelector('.gallery-slider');
if (gallerySlider) {
    const track = gallerySlider.querySelector('.gallery-track');
    const imgs = track.querySelectorAll('.gallery-img');
    const prevBtn = gallerySlider.querySelector('.gallery-prev');
    const nextBtn = gallerySlider.querySelector('.gallery-next');
    let currentIndex = 0;
    let visibleCount = 4; // По умолчанию 4
    let slideWidth = window.innerWidth / visibleCount;
    let autoTimer;
    const autoInterval = 12000; // 12 сек

    function updateVisibleCount() {
        if (window.innerWidth <= 480) {
            visibleCount = 1;
        } else if (window.innerWidth <= 768) {
            visibleCount = 2;
        } else if (window.innerWidth <= 1024) {
            visibleCount = 3;
        } else {
            visibleCount = 4;
        }
        slideWidth = window.innerWidth / visibleCount;
        updateSlide();
    }

    function updateSlide() {
        const maxIndex = imgs.length - visibleCount;
        if (currentIndex > maxIndex) currentIndex = maxIndex;
        if (currentIndex < 0) currentIndex = 0;
        track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;
    }

    function nextSlide() {
        currentIndex++;
        if (currentIndex > imgs.length - visibleCount) {
            currentIndex = 0; // Looping to start
        }
        updateSlide();
    }

    function prevSlide() {
        currentIndex--;
        if (currentIndex < 0) {
            currentIndex = imgs.length - visibleCount; // Looping to end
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

    gallerySlider.addEventListener('mouseenter', stopAuto);
    gallerySlider.addEventListener('mouseleave', startAuto);

    window.addEventListener('resize', () => {
        updateVisibleCount();
    });

    updateVisibleCount(); // Инициализация
    startAuto(); // Запуск авто
}