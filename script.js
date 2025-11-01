const container = document.querySelector('.container');
const sections = document.querySelectorAll('.section');
const navLinks = document.querySelectorAll('.nav-links a');
let currentIndex = 0;

// Initialize sections with fade in
sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transition = 'opacity 1s ease-out';
});

// Show first section
setTimeout(() => {
    sections[0].style.opacity = '1';
}, 100);

// Navigation click handler
document.querySelectorAll('a[href^="#"]').forEach((anchor, index) => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetSection = document.getElementById(targetId);
        const targetIndex = Array.from(sections).indexOf(targetSection);
        
        // Update navigation
        navLinks.forEach(link => link.classList.remove('active'));
        this.classList.add('active');
        
        // Slide to target section
        container.style.transform = `translateX(-${targetIndex * 100}vw)`;
        
        // Fade in target section
        sections.forEach((section, idx) => {
            if (idx === targetIndex) {
                section.style.opacity = '1';
            }
        });
        
        currentIndex = targetIndex;
    });
});

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight' && currentIndex < sections.length - 1) {
        navLinks[currentIndex + 1].click();
    } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        navLinks[currentIndex - 1].click();
    }
});

// Touch/Swipe handling
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const swipeLength = touchStartX - touchEndX;
    
    if (Math.abs(swipeLength) > swipeThreshold) {
        if (swipeLength > 0 && currentIndex < sections.length - 1) {
            // Swipe left
            navLinks[currentIndex + 1].click();
        } else if (swipeLength < 0 && currentIndex > 0) {
            // Swipe right
            navLinks[currentIndex - 1].click();
        }
    }
}
