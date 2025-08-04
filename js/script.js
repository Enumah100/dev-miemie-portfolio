// Initialize EmailJS
(function() {
    emailjs.init("sdcRx9jgWvVhBnGuz"); // Your public key
})();

// Handle form submission
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent default form submission
    
    const submitBtn = document.getElementById('submit-btn');
    const btnText = document.querySelector('.btn-text');
    const btnLoading = document.querySelector('.btn-loading');
    const formStatus = document.getElementById('form-status');
    
    // Show loading state
    btnText.style.display = 'none';
    btnLoading.style.display = 'inline';
    submitBtn.disabled = true;
    formStatus.innerHTML = '';
    
    // Send email using EmailJS
    emailjs.sendForm('service_xxxxxxx', 'template_ar1os6f', this)
        .then(function() {
            // Success
            formStatus.innerHTML = '<div style="color: #10b981; background: rgba(16, 185, 129, 0.1); padding: 1rem; border-radius: 10px;">✅ Message sent successfully! I\'ll get back to you soon.</div>';
            document.getElementById('contact-form').reset(); // Clear form
        }, function(error) {
            // Error
            console.log('Failed to send email:', error);
            formStatus.innerHTML = '<div style="color: #ef4444; background: rgba(239, 68, 68, 0.1); padding: 1rem; border-radius: 10px;">❌ Failed to send message. Please try again or email me directly.</div>';
        })
        .finally(function() {
            // Reset button state
            btnText.style.display = 'inline';
            btnLoading.style.display = 'none';
            submitBtn.disabled = false;
        });
});

// Add some interactive particles on mouse move
document.addEventListener('mousemove', function(e) {
  if (Math.random() > 0.98) {
    createTrailParticle(e.clientX, e.clientY);
  }
});

function createTrailParticle(x, y) {
  const particle = document.createElement('div');
  particle.style.position = 'fixed';
  particle.style.left = x + 'px';
  particle.style.top = y + 'px';
  particle.style.width = '4px';
  particle.style.height = '4px';
  particle.style.backgroundColor = 'rgba(139, 92, 246, 0.6)';
  particle.style.borderRadius = '50%';
  particle.style.pointerEvents = 'none';
  particle.style.zIndex = '1000';
  particle.style.animation = 'fadeOut 2s forwards';
  
  document.body.appendChild(particle);
  
  setTimeout(() => {
    document.body.removeChild(particle);
  }, 2000);
}

const style = document.createElement('style');
style.textContent = `
  @keyframes fadeOut {
    0% { opacity: 1; transform: scale(1); }
    100% { opacity: 0; transform: scale(0); }
  }
`;
document.head.appendChild(style);

