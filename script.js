// Time (Epoch in Millimetres)
function updateTime() {
    const timeContainer = document.querySelector('[data-testid="test-user-time"] p');
    
    if (timeContainer) {
        timeContainer.textContent = Date.now();
    }
}

// Run immediately on load
updateTime();

// Update every second (1000ms)
setInterval(updateTime, 1000);


//  Accessibility(Keyboard + Focus for Social Links) 
const socialLinks = document.querySelectorAll('[data-testid="test-user-social-links"] a');

socialLinks.forEach((link, index) => {
    // Ensure links are keyboard focusable (anchors already are, but we enforce it)
    link.setAttribute('tabindex', '0');

    // Improve accessibility with labels
    const platformNames = ['Facebook', 'LinkedIn', 'Instagram', 'X', 'Other'];
    link.setAttribute('aria-label', platformNames[index] || 'Social link');

    // Ensure links open securely in new tab
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener noreferrer');

    // Allow "Enter" and "Space" to activate link (extra accessibility)
    link.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            link.click();
        }
    });
});