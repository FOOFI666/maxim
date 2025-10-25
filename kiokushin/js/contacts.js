// Toggle для popup соцсетей
function toggleSocialPopup() {
    const popup = document.getElementById('socialPopup');
    popup.classList.toggle('visible');
}

// Закрытие popup по клику вне его (добавь к существующему window.onclick)
window.onclick = function(event) {
    const modal = document.getElementById('callModal');
    const popup = document.getElementById('socialPopup');
    const btn = document.querySelector('.floating-social-btn');

    if (event.target === modal) {
        modal.style.display = 'none';
    }
    if (popup.classList.contains('visible') && !btn.contains(event.target) && !popup.contains(event.target)) {
        popup.classList.remove('visible');
    }
};