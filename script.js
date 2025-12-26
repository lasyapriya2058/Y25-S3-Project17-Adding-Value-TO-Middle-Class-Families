// Simple Scroll Reveal Effect
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('.card');
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop < window.innerHeight - 100) {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        }
    });
});

// Form Validation Alert
function showAlert(message) {
    const alertBox = document.createElement('div');
    alertBox.style.cssText = `
        position: fixed; top: 20px; right: 20px; 
        background: #5D9CEC; color: white; padding: 15px 25px;
        border-radius: 10px; box-shadow: 0 5px 15px rgba(0,0,0,0.2);
    `;
    alertBox.innerText = message;
    document.body.appendChild(alertBox);
    setTimeout(() => alertBox.remove(), 3000);
}