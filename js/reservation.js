document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    const userType = sessionStorage.getItem('userType');
    const username = sessionStorage.getItem('username');

    // If not logged in or not a customer, redirect to login page
    if (!isLoggedIn || userType !== 'customer') {
        window.location.href = 'login.html';
        return;
    }

    // Update welcome message with username
    const welcomeMessage = document.getElementById('welcome-message');
    welcomeMessage.textContent = `Welcome, ${username}`;

    // Handle logout button click
    const logoutBtn = document.getElementById('logout-btn');
    logoutBtn.addEventListener('click', function() {
        // Clear session storage
        sessionStorage.clear();
        // Redirect to login page
        window.location.href = 'login.html';
    });

    // Form elements
    const form = document.getElementById('reservation-form');
    const checkInDate = document.getElementById('check-in-date');
    const checkOutDate = document.getElementById('check-out-date');
    const roomType = document.getElementById('room-type');
    const numberOfGuests = document.getElementById('number-of-guests');
    const summaryRoomType = document.getElementById('summary-room-type');
    const summaryCheckIn = document.getElementById('summary-check-in');
    const summaryCheckOut = document.getElementById('summary-check-out');
    const summaryNights = document.getElementById('summary-nights');
    const summaryTotal = document.getElementById('summary-total');
    const reservationSuccess = document.getElementById('reservation-success');

    // Set minimum check-in date to today
    const today = new Date();
    const todayString = today.toISOString().split('T')[0];
    checkInDate.setAttribute('min', todayString);

    // Guest number validation
    numberOfGuests.addEventListener('input', function() {
        let guests = parseInt(this.value);
        if (guests > 5) {
            this.value = 5;
            showMessage('Maximum 5 guests allowed per reservation', 'warning');
        } else if (guests < 1) {
            this.value = 1;
            showMessage('Minimum 1 guest required', 'warning');
        }
    });

    // Room prices in Indian Rupees
    const roomPrices = {
        standard: 5000,
        deluxe: 8000,
        suite: 15000,
        family: 12000
    };

    // Update check-out min date when check-in date changes
    checkInDate.addEventListener('change', function() {
        if (checkInDate.value) {
            // Set minimum check-out date to day after check-in
            const minCheckOut = new Date(checkInDate.value);
            minCheckOut.setDate(minCheckOut.getDate() + 1);
            const minCheckOutString = minCheckOut.toISOString().split('T')[0];
            checkOutDate.setAttribute('min', minCheckOutString);
            
            // Reset check-out date if it's before the new minimum
            if (checkOutDate.value && checkOutDate.value < minCheckOutString) {
                checkOutDate.value = minCheckOutString;
            }
        }
        updateSummary();
    });

    // Update summary when form values change
    [checkOutDate, roomType].forEach(element => {
        element.addEventListener('change', updateSummary);
    });

    // Function to update reservation summary
    function updateSummary() {
        // Update room type
        summaryRoomType.textContent = roomType.options[roomType.selectedIndex]?.text || 'Not selected';
        
        // Update dates
        summaryCheckIn.textContent = checkInDate.value || 'Not selected';
        summaryCheckOut.textContent = checkOutDate.value || 'Not selected';
        
        // Calculate number of nights and total cost
        if (checkInDate.value && checkOutDate.value) {
            const startDate = new Date(checkInDate.value);
            const endDate = new Date(checkOutDate.value);
            const timeDiff = endDate - startDate;
            const nightCount = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
            
            summaryNights.textContent = nightCount;
            
            if (roomType.value) {
                const roomPrice = roomPrices[roomType.value];
                const total = roomPrice * nightCount;
                summaryTotal.textContent = `₹${total.toLocaleString('en-IN')}`;
            } else {
                summaryTotal.textContent = '₹0';
            }
        } else {
            summaryNights.textContent = '0';
            summaryTotal.textContent = '₹0';
        }
    }

    // Form submission
    form.addEventListener('submit', function(event) {
        event.preventDefault();

        // Validate that all required fields are filled
        const requiredFields = form.querySelectorAll('[required]');
        let formIsValid = true;
        
        requiredFields.forEach(field => {
            if (!field.value) {
                formIsValid = false;
                field.classList.add('invalid');
            } else {
                field.classList.remove('invalid');
            }
        });

        if (!formIsValid) {
            showMessage('Please fill all required fields', 'error');
            return;
        }

        // Get form data
        const formData = {
            checkInDate: checkInDate.value,
            checkOutDate: checkOutDate.value,
            numberOfGuests: document.getElementById('number-of-guests').value,
            roomType: roomType.value,
            bedType: document.getElementById('bed-type').value,
            fullName: document.getElementById('full-name').value,
            contact: document.getElementById('contact').value,
            specialNotes: document.getElementById('special-notes').value
        };

        // Generate a random booking ID
        const bookingId = 'RES' + Math.floor(100000 + Math.random() * 900000);

        // In a real application, this would be an AJAX request to the server
        // For this example, we'll simulate a successful booking

        // Store booking in session storage for demonstration
        const bookings = JSON.parse(sessionStorage.getItem('bookings') || '[]');
        const newBooking = {
            bookingId: bookingId,
            userId: sessionStorage.getItem('userId'),
            ...formData,
            status: 'Confirmed',
            bookingDate: new Date().toISOString().split('T')[0],
            totalAmount: summaryTotal.textContent
        };
        bookings.push(newBooking);
        sessionStorage.setItem('bookings', JSON.stringify(bookings));

        // Display success modal with floating box
        showSuccessModal(bookingId);

        // Reset form
        resetForm();
    });

    // Clear form button functionality
    const clearFormBtn = document.querySelector('button[type="reset"]');
    clearFormBtn.addEventListener('click', function(event) {
        event.preventDefault();
        resetForm();
        showMessage('Form cleared successfully', 'success');
    });

    // Function to reset form and summary
    function resetForm() {
        form.reset();
        // Reset guest number to default
        document.getElementById('number-of-guests').value = '2';
        // Reset check-out date min attribute
        checkOutDate.removeAttribute('min');
        // Clear any validation classes
        const invalidFields = form.querySelectorAll('.invalid');
        invalidFields.forEach(field => {
            field.classList.remove('invalid');
        });
        updateSummary();
    }

    // Success modal functions
    function showSuccessModal(bookingId) {
        const modal = document.createElement('div');
        modal.className = 'success-modal-overlay';
        modal.innerHTML = `
            <div class="success-modal">
                <div class="success-icon">✓</div>
                <h3>Reservation Confirmed!</h3>
                <p>Your booking has been successfully confirmed.</p>
                <p><strong>Booking ID: ${bookingId}</strong></p>
                <div class="modal-buttons">
                    <button class="btn btn-primary" onclick="viewBooking()">Check Booking</button>
                    <button class="btn btn-secondary" onclick="closeModal()">Continue</button>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
        
        // Add event listeners
        modal.querySelector('.btn-primary').addEventListener('click', () => {
            window.location.href = 'bookings.html';
        });
        
        modal.querySelector('.btn-secondary').addEventListener('click', () => {
            closeModal();
        });
    }

    function closeModal() {
        const modal = document.querySelector('.success-modal-overlay');
        if (modal) {
            modal.remove();
        }
    }

    // Global functions for modal buttons
    window.viewBooking = function() {
        window.location.href = 'bookings.html';
    };

    window.closeModal = closeModal;

    // Message system for user feedback
    function showMessage(message, type = 'info') {
        // Remove any existing messages
        const existingMessage = document.querySelector('.floating-message');
        if (existingMessage) {
            existingMessage.remove();
        }
        
        // Create new message element
        const messageEl = document.createElement('div');
        messageEl.className = `floating-message ${type}`;
        messageEl.textContent = message;
        
        // Style the message
        messageEl.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 16px 24px;
            border-radius: 8px;
            color: white;
            font-weight: 500;
            z-index: 10000;
            max-width: 400px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            transform: translateX(400px);
            transition: transform 0.3s ease;
        `;
        
        // Set background color based on type
        switch(type) {
            case 'success':
                messageEl.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
                break;
            case 'error':
                messageEl.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
                break;
            case 'warning':
                messageEl.style.background = 'linear-gradient(135deg, #f59e0b, #d97706)';
                break;
            default:
                messageEl.style.background = 'linear-gradient(135deg, #3b82f6, #2563eb)';
        }
        
        // Add to document
        document.body.appendChild(messageEl);
        
        // Animate in
        setTimeout(() => {
            messageEl.style.transform = 'translateX(0)';
        }, 100);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            messageEl.style.transform = 'translateX(400px)';
            setTimeout(() => messageEl.remove(), 300);
        }, 5000);
    }

    // Initialize summary
    updateSummary();
});