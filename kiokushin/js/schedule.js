// Анимация для блока Schedule
const scheduleRows = document.querySelectorAll('.schedule-table tbody tr');
const scheduleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = 1;
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

scheduleRows.forEach(row => {
    row.style.opacity = 0;
    row.style.transform = 'translateY(20px)';
    row.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    scheduleObserver.observe(row);
});