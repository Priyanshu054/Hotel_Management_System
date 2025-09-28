document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in as admin
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    const userType = sessionStorage.getItem('userType');
    const username = sessionStorage.getItem('username');

    // If not logged in or not an admin, redirect to login page
    if (!isLoggedIn || userType !== 'admin') {
        window.location.href = 'login.html';
        return;
    }

    // Update welcome message with admin name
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
    
    // Get references to DOM elements
    const updateStatusBtn = document.getElementById('update-status-btn');
    const searchBookingBtn = document.getElementById('search-booking-btn');
    const bookingIdSearch = document.getElementById('booking-id-search');
    const checkInDetails = document.getElementById('check-in-details');
    const checkInBtn = document.getElementById('check-in-btn');
    const cancelCheckInBtn = document.getElementById('cancel-check-in-btn');
    
    // Demo reservations data
    const demoReservations = [
        {
            bookingId: 'RES123456',
            userId: 'USER789012',
            guestName: 'John Smith',
            roomType: 'Deluxe Room',
            checkIn: '2025-08-20',
            checkOut: '2025-08-25',
            nights: 5,
            guests: 2,
            amount: '₹62,500',
            status: 'pending'
        },
        {
            bookingId: 'RES789012',
            userId: 'USER345678',
            guestName: 'Jane Doe',
            roomType: 'Standard Room',
            checkIn: '2025-08-22',
            checkOut: '2025-08-24',
            nights: 2,
            guests: 1,
            amount: '₹16,700',
            status: 'pending'
        }
    ];
    
    // Update reservation status
    updateStatusBtn.addEventListener('click', function() {
        const statusSelects = document.querySelectorAll('.status-select');
        let updatedCount = 0;
        
        statusSelects.forEach(select => {
            const newStatus = select.value;
            if (newStatus !== 'pending') {
                // Get the row and booking ID
                const row = select.closest('tr');
                const bookingId = row.cells[0].textContent;
                
                // In a real application, make an API call to update status
                console.log(`Updating booking ${bookingId} to status: ${newStatus}`);
                
                // For demo, remove the row from the table
                row.remove();
                updatedCount++;
            }
        });
        
        if (updatedCount > 0) {
            showMessage(`${updatedCount} reservation(s) updated successfully.`, 'success');
        } else {
            showMessage('No status changes to update.', 'warning');
        }
    });
    
    // Search for a booking
    searchBookingBtn.addEventListener('click', function() {
        const bookingId = bookingIdSearch.value.trim();
        
        if (!bookingId) {
            showMessage('Please enter a booking ID.', 'error');
            return;
        }
        
        // Find the reservation (in a real app, this would be an API call)
        const reservation = demoReservations.find(res => res.bookingId === bookingId);
        
        if (reservation) {
            // Populate the check-in details
            document.getElementById('detail-booking-id').textContent = reservation.bookingId;
            document.getElementById('detail-user-id').textContent = reservation.userId;
            document.getElementById('detail-guest-name').textContent = reservation.guestName;
            document.getElementById('detail-check-in').textContent = reservation.checkIn;
            document.getElementById('detail-check-out').textContent = reservation.checkOut;
            document.getElementById('detail-nights').textContent = reservation.nights;
            document.getElementById('detail-room-type').textContent = reservation.roomType;
            document.getElementById('detail-guests').textContent = reservation.guests;
            document.getElementById('detail-amount').textContent = reservation.amount;
            
            // Show the check-in details section
            checkInDetails.classList.remove('hidden');
        } else {
            showMessage('Booking ID not found. Please check and try again.', 'error');
            checkInDetails.classList.add('hidden');
        }
    });
    
    // Handle check-in completion
    checkInBtn.addEventListener('click', function() {
        const roomNumber = document.getElementById('room-number').value;
        
        if (!roomNumber) {
            showMessage('Please select a room number.', 'error');
            return;
        }
        
        const bookingId = document.getElementById('detail-booking-id').textContent;
        
        // In a real application, make an API call to complete check-in
        showMessage(`Check-in completed successfully for booking ${bookingId}. Room ${roomNumber} assigned.`, 'success');
        
        // Reset the form
        bookingIdSearch.value = '';
        checkInDetails.classList.add('hidden');
    });
    
    // Handle check-in cancellation
    cancelCheckInBtn.addEventListener('click', function() {
        // Reset the form
        bookingIdSearch.value = '';
        checkInDetails.classList.add('hidden');
    });
    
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
});