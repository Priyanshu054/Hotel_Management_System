document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    const userType = sessionStorage.getItem('userType');
    const username = sessionStorage.getItem('username');
    const userId = sessionStorage.getItem('userId');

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

    // Elements
    const tabButtons = document.querySelectorAll('.tab-btn');
    const bookingContainers = document.querySelectorAll('.booking-container');
    const upcomingBookingsContainer = document.getElementById('upcoming-bookings');
    const currentBookingsContainer = document.getElementById('current-bookings');
    const noBookingsMessages = document.querySelectorAll('.no-bookings-message');
    
    // Modal elements
    const bookingModal = document.getElementById('booking-modal');
    const closeBookingModal = bookingModal.querySelector('.close-modal');
    const cancelBookingBtn = document.getElementById('cancel-booking-btn');
    const modifyBookingBtn = document.getElementById('modify-booking-btn');
    const viewBillLink = document.getElementById('view-bill-link');
    
    // Cancel modal elements
    const cancelModal = document.getElementById('cancel-modal');
    const closeCancelModal = cancelModal.querySelector('.close-modal');
    const confirmCancelBtn = document.getElementById('confirm-cancel-btn');
    const backBtn = document.getElementById('back-btn');
    
    // Success modal elements
    const successModal = document.getElementById('success-modal');
    const okBtn = document.getElementById('ok-btn');

    // Demo bookings data
    const demoBookings = [
        {
            id: 'RES123456',
            roomType: 'Deluxe Room',
            roomNumber: '205',
            roomRate: 150,
            checkIn: '2025-08-25',
            checkOut: '2025-08-30',
            guestName: username,
            guestCount: 2,
            bookingDate: '2025-08-01',
            totalPrice: 750,
            specialRequests: 'Non-smoking room with a view if possible.',
            status: 'confirmed'
        },
        {
            id: 'RES789012',
            roomType: 'Standard Room',
            roomNumber: '101',
            roomRate: 100,
            checkIn: '2025-09-15',
            checkOut: '2025-09-18',
            guestName: username,
            guestCount: 1,
            bookingDate: '2025-08-10',
            totalPrice: 300,
            specialRequests: '',
            status: 'confirmed'
        },
        {
            id: 'RES345678',
            roomType: 'Executive Suite',
            roomNumber: '301',
            roomRate: 250,
            checkIn: '2025-08-20',
            checkOut: '2025-08-22',
            guestName: username,
            guestCount: 2,
            bookingDate: '2025-08-05',
            totalPrice: 500,
            specialRequests: 'Early check-in requested.',
            status: 'confirmed'
        }
    ];

    // Current booking for the active user
    let currentBooking = null;

    // Tab click event
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remove active class from all buttons and containers
            tabButtons.forEach(btn => btn.classList.remove('active'));
            bookingContainers.forEach(container => container.classList.remove('active'));
            
            // Add active class to clicked button and corresponding container
            this.classList.add('active');
            document.getElementById(`${tabId}-bookings`).classList.add('active');
            
            // Load bookings for the selected tab
            if (tabId === 'upcoming') {
                loadUpcomingBookings();
            } else if (tabId === 'current') {
                loadCurrentBookings();
            }
        });
    });

    // Load upcoming bookings
    function loadUpcomingBookings() {
        const today = new Date();
        const bookingsList = upcomingBookingsContainer.querySelector('.bookings-list');
        const noBookingsMessage = upcomingBookingsContainer.querySelector('.no-bookings-message');
        
        // Filter upcoming bookings
        const upcomingBookings = demoBookings.filter(booking => {
            const checkInDate = new Date(booking.checkIn);
            return checkInDate > today;
        });
        
        if (upcomingBookings.length > 0) {
            bookingsList.innerHTML = '';
            noBookingsMessage.classList.add('hidden');
            
            // Sort by check-in date (closest first)
            upcomingBookings.sort((a, b) => new Date(a.checkIn) - new Date(b.checkIn));
            
            upcomingBookings.forEach(booking => {
                const card = createBookingCard(booking);
                bookingsList.appendChild(card);
            });
        } else {
            bookingsList.innerHTML = '';
            noBookingsMessage.classList.remove('hidden');
        }
    }

    // Load current bookings
    function loadCurrentBookings() {
        const today = new Date();
        const bookingsList = currentBookingsContainer.querySelector('.bookings-list');
        const noBookingsMessage = currentBookingsContainer.querySelector('.no-bookings-message');
        
        // Filter current bookings
        const currentBookings = demoBookings.filter(booking => {
            const checkInDate = new Date(booking.checkIn);
            const checkOutDate = new Date(booking.checkOut);
            return checkInDate <= today && checkOutDate >= today;
        });
        
        if (currentBookings.length > 0) {
            bookingsList.innerHTML = '';
            noBookingsMessage.classList.add('hidden');
            
            currentBookings.forEach(booking => {
                const card = createBookingCard(booking, true);
                bookingsList.appendChild(card);
            });
        } else {
            bookingsList.innerHTML = '';
            noBookingsMessage.classList.remove('hidden');
        }
    }

    // Create booking card
    function createBookingCard(booking, isCurrent = false) {
        const card = document.createElement('div');
        card.className = 'booking-card';
        
        // Calculate nights
        const checkIn = new Date(booking.checkIn);
        const checkOut = new Date(booking.checkOut);
        const nights = Math.round((checkOut - checkIn) / (1000 * 60 * 60 * 24));
        
        // Format dates
        const checkInFormatted = formatDate(booking.checkIn);
        const checkOutFormatted = formatDate(booking.checkOut);
        
        card.innerHTML = `
            <div class="card-header">
                <div class="booking-id">Reservation #${booking.id}</div>
                <div class="booking-date">Booked on ${formatDate(booking.bookingDate)}</div>
            </div>
            <div class="card-body">
                <div class="room-info">
                    <div class="room-type">${booking.roomType}</div>
                    <div class="room-number">Room ${booking.roomNumber}</div>
                </div>
                <div class="stay-dates">
                    <div><span class="date-label">Check-in:</span> <span class="date-value">${checkInFormatted}</span></div>
                    <div><span class="date-label">Check-out:</span> <span class="date-value">${checkOutFormatted}</span></div>
                    <div class="nights-count">${nights} ${nights === 1 ? 'night' : 'nights'}</div>
                </div>
            </div>
            <div class="card-footer">
                <div>
                    <div class="price">$${booking.totalPrice}</div>
                    <div class="price-details">$${booking.roomRate}/night</div>
                </div>
                <div class="action-buttons">
                    <button class="btn view-details-btn">View Details</button>
                    ${isCurrent ? '<a href="billing.html" class="btn">View Bill</a>' : ''}
                </div>
            </div>
        `;
        
        // Add click event to view details button
        const viewBtn = card.querySelector('.view-details-btn');
        viewBtn.addEventListener('click', function() {
            showBookingDetails(booking);
        });
        
        return card;
    }

    // Show booking details in modal
    function showBookingDetails(booking) {
        currentBooking = booking;
        
        document.getElementById('booking-id').textContent = booking.id;
        document.getElementById('booking-status').textContent = capitalizeFirst(booking.status);
        document.getElementById('booking-status').className = `booking-status ${booking.status}`;
        
        document.getElementById('room-type').textContent = booking.roomType;
        document.getElementById('room-number').textContent = booking.roomNumber;
        document.getElementById('room-rate').textContent = `$${booking.roomRate}/night`;
        
        document.getElementById('check-in').textContent = formatDate(booking.checkIn);
        document.getElementById('check-out').textContent = formatDate(booking.checkOut);
        
        // Calculate nights
        const checkIn = new Date(booking.checkIn);
        const checkOut = new Date(booking.checkOut);
        const nights = Math.round((checkOut - checkIn) / (1000 * 60 * 60 * 24));
        document.getElementById('nights').textContent = `${nights} ${nights === 1 ? 'night' : 'nights'}`;
        
        document.getElementById('guest-name').textContent = booking.guestName;
        document.getElementById('guest-count').textContent = booking.guestCount;
        
        // Set link for view bill button
        viewBillLink.href = `billing.html?booking=${booking.id}`;
        
        // Show/hide buttons based on booking status
        const today = new Date();
        const checkInDate = new Date(booking.checkIn);
        
        if (checkInDate <= today) {
            // Can't cancel or modify if already started
            cancelBookingBtn.classList.add('hidden');
            modifyBookingBtn.classList.add('hidden');
        } else {
            cancelBookingBtn.classList.remove('hidden');
            modifyBookingBtn.classList.remove('hidden');
        }
        
        // Show the modal
        bookingModal.classList.remove('hidden');
        bookingModal.classList.add('active');
    }

    // Close booking modal button click
    closeBookingModal.addEventListener('click', function() {
        bookingModal.classList.remove('active');
        setTimeout(() => {
            bookingModal.classList.add('hidden');
        }, 300);
    });

    // Cancel booking button click
    cancelBookingBtn.addEventListener('click', function() {
        if (!currentBooking) return;
        
        // Calculate cancellation fee
        const today = new Date();
        const checkInDate = new Date(currentBooking.checkIn);
        const daysUntilCheckIn = Math.ceil((checkInDate - today) / (1000 * 60 * 60 * 24));
        
        let cancellationFee = 0;
        if (daysUntilCheckIn < 2) {
            // Less than 48 hours - charge one night
            cancellationFee = currentBooking.roomRate;
        }
        
        document.getElementById('cancellation-fee').textContent = `$${cancellationFee.toFixed(2)}`;
        
        // Close booking modal and show cancel modal
        bookingModal.classList.remove('active');
        setTimeout(() => {
            bookingModal.classList.add('hidden');
            
            cancelModal.classList.remove('hidden');
            cancelModal.classList.add('active');
        }, 300);
    });

    // Close cancel modal button click
    closeCancelModal.addEventListener('click', function() {
        cancelModal.classList.remove('active');
        setTimeout(() => {
            cancelModal.classList.add('hidden');
        }, 300);
    });

    // Back button click
    backBtn.addEventListener('click', function() {
        cancelModal.classList.remove('active');
        setTimeout(() => {
            cancelModal.classList.add('hidden');
            
            // Show booking details modal again
            bookingModal.classList.remove('hidden');
            bookingModal.classList.add('active');
        }, 300);
    });

    // Confirm cancel button click
    confirmCancelBtn.addEventListener('click', function() {
        if (!currentBooking) return;
        
        // In a real app, this would call an API to cancel the booking
        
        // Remove the booking from our demo data
        const index = demoBookings.findIndex(b => b.id === currentBooking.id);
        if (index !== -1) {
            demoBookings.splice(index, 1);
        }
        
        // Close cancel modal and show success modal
        cancelModal.classList.remove('active');
        setTimeout(() => {
            cancelModal.classList.add('hidden');
            
            // Set success message
            document.getElementById('success-title').textContent = 'Cancelled!';
            document.getElementById('success-message').textContent = 'Your booking has been cancelled successfully.';
            
            // Show success modal
            successModal.classList.remove('hidden');
            successModal.classList.add('active');
        }, 300);
    });

    // OK button in success modal
    okBtn.addEventListener('click', function() {
        successModal.classList.remove('active');
        setTimeout(() => {
            successModal.classList.add('hidden');
            
            // Reload the bookings
            const activeTab = document.querySelector('.tab-btn.active').getAttribute('data-tab');
            if (activeTab === 'upcoming') {
                loadUpcomingBookings();
            } else {
                loadCurrentBookings();
            }
        }, 300);
    });

    // Modify booking button click
    modifyBookingBtn.addEventListener('click', function() {
        if (!currentBooking) return;
        
        // In a real app, this would navigate to a modification form with the booking details
        showMessage('Modification functionality would be implemented here. This would allow changing dates, room type, etc.', 'info');
    });

    // Format date
    function formatDate(dateString) {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    }

    // Helper function to capitalize first letter
    function capitalizeFirst(string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }

    // Load initial bookings
    loadUpcomingBookings();
});