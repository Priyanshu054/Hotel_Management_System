document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contact-form');
    
    contactForm.addEventListener('submit', function(event) {
        event.preventDefault();
        
        // Get form data
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        // Generate ticket ID
        const ticketId = 'TKT' + Math.floor(100000 + Math.random() * 900000);
        
        // Show success modal
        const modalHtml = `
            <div class="success-modal" id="success-modal">
                <div class="success-modal-content">
                    <div class="success-icon">✓</div>
                    <h3>Message Sent Successfully!</h3>
                    <p>Thank you for contacting us, ${name}!</p>
                    <p><strong>Ticket ID:</strong> ${ticketId}</p>
                    <p>We will respond to your inquiry within 24 hours.</p>
                    <div class="btn-group">
                        <button onclick="closeModal()" class="btn">Close</button>
                    </div>
                </div>
            </div>
        `;
        document.body.insertAdjacentHTML('beforeend', modalHtml);
        
        // Reset form
        contactForm.reset();
    });
    
    // Global function for modal
    window.closeModal = function() {
        const modal = document.getElementById('success-modal');
        if (modal) {
            modal.remove();
        }
    };
});
