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

    // Elements
    const userIdInput = document.getElementById('user-id-input');
    const searchUserBtn = document.getElementById('search-user-btn');
    const userInfo = document.getElementById('user-info');
    const bookingHistorySection = document.getElementById('booking-history-section');
    const historyTable = document.getElementById('history-table');
    const historyList = document.getElementById('history-list');
    const noHistoryMessage = document.getElementById('no-history-message');
    const bookingDetails = document.getElementById('booking-details');
    const closeDetailsBtn = document.getElementById('close-details-btn');
    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.getElementById('search-input');
    const dateFilter = document.getElementById('date-filter');

    // Demo users data
    const demoUsers = {
        'USER789012': {
            name: 'John Smith',
            email: 'johnsmith@example.com',
            contact: '+1 234-567-8901',
            bookingHistory: [
                {
                    reservationId: 'RES789012',
                    checkIn: '2025-07-05',
                    checkOut: '2025-07-08',
                    roomNumber: '101',
                    roomType: 'Standard Room',
                    billAmount: '₹27,000',
                    bookingDate: '2025-07-01',
                    status: 'completed',
                    guests: 2,
                    paymentStatus: 'paid',
                    transactionId: 'TXN987654321'
                },
                {
                    reservationId: 'RES456789',
                    checkIn: '2025-04-15',
                    checkOut: '2025-04-20',
                    roomNumber: '205',
                    roomType: 'Deluxe Room',
                    billAmount: '₹72,000',
                    bookingDate: '2025-03-25',
                    status: 'completed',
                    guests: 2,
                    paymentStatus: 'paid',
                    transactionId: 'TXN654987321'
                },
                {
                    reservationId: 'RES123456',
                    checkIn: '2022-12-24',
                    checkOut: '2022-12-28',
                    roomNumber: '310',
                    roomType: 'Executive Suite',
                    billAmount: '₹1,20,000',
                    bookingDate: '2022-11-30',
                    status: 'completed',
                    guests: 3,
                    paymentStatus: 'paid',
                    transactionId: 'TXN321654987'
                }
            ]
        },
        'USER345678': {
            name: 'Jane Doe',
            email: 'janedoe@example.com',
            contact: '+1 987-654-3210',
            bookingHistory: [
                {
                    reservationId: 'RES234567',
                    checkIn: '2025-08-20',
                    checkOut: '2025-08-25',
                    roomNumber: '202',
                    roomType: 'Deluxe Room',
                    billAmount: '₹62,500',
                    bookingDate: '2025-08-01',
                    status: 'upcoming',
                    guests: 2,
                    paymentStatus: 'unpaid',
                    transactionId: '-'
                }
            ]
        },
        'priya456': {
            name: 'Priya Sharma',
            email: 'priya.sharma@gmail.com',
            contact: '+91 98765 43210',
            bookingHistory: [
                {
                    reservationId: 'RES890123',
                    checkIn: '2025-09-15',
                    checkOut: '2025-09-20',
                    roomNumber: '301',
                    roomType: 'Executive Suite',
                    billAmount: '₹1,25,000',
                    bookingDate: '2025-09-01',
                    status: 'completed',
                    guests: 2,
                    paymentStatus: 'paid',
                    transactionId: 'TXN456789123'
                },
                {
                    reservationId: 'RES567890',
                    checkIn: '2025-06-10',
                    checkOut: '2025-06-13',
                    roomNumber: '105',
                    roomType: 'Standard Room',
                    billAmount: '₹18,000',
                    bookingDate: '2025-05-25',
                    status: 'completed',
                    guests: 1,
                    paymentStatus: 'paid',
                    transactionId: 'TXN789123456'
                }
            ]
        },
        'amit789': {
            name: 'Amit Patel',
            email: 'amit.patel@yahoo.com',
            contact: '+91 87654 32109',
            bookingHistory: [
                {
                    reservationId: 'RES345789',
                    checkIn: '2025-11-01',
                    checkOut: '2025-11-05',
                    roomNumber: '203',
                    roomType: 'Deluxe Room',
                    billAmount: '₹60,000',
                    bookingDate: '2025-10-15',
                    status: 'upcoming',
                    guests: 3,
                    paymentStatus: 'paid',
                    transactionId: 'TXN234567890'
                },
                {
                    reservationId: 'RES678901',
                    checkIn: '2025-08-05',
                    checkOut: '2025-08-08',
                    roomNumber: '401',
                    roomType: 'Family Room',
                    billAmount: '₹48,000',
                    bookingDate: '2025-07-20',
                    status: 'completed',
                    guests: 4,
                    paymentStatus: 'paid',
                    transactionId: 'TXN567890123'
                }
            ]
        },
        'customer01': {
            name: 'Rajesh Kumar',
            email: 'rajesh.kumar@outlook.com',
            contact: '+91 76543 21098',
            bookingHistory: [
                {
                    reservationId: 'RES901234',
                    checkIn: '2025-10-10',
                    checkOut: '2025-10-15',
                    roomNumber: '302',
                    roomType: 'Executive Suite',
                    billAmount: '₹1,37,500',
                    bookingDate: '2025-09-25',
                    status: 'current',
                    guests: 2,
                    paymentStatus: 'paid',
                    transactionId: 'TXN345678901'
                }
            ]
        }
    };

    let currentUser = null;
    let currentBookings = [];

    // Search for a user
    searchUserBtn.addEventListener('click', function() {
        const userId = userIdInput.value.trim();
        
        if (!userId) {
            showMessage('Please enter a User ID', 'error');
            return;
        }
        
        const user = demoUsers[userId];
        
        if (user) {
            currentUser = {
                id: userId,
                ...user
            };
            
            // Display user information
            document.getElementById('user-id-display').textContent = userId;
            document.getElementById('user-name-display').textContent = user.name;
            document.getElementById('user-email-display').textContent = user.email;
            document.getElementById('user-contact-display').textContent = user.contact;
            
            userInfo.classList.remove('hidden');
            bookingHistorySection.classList.remove('hidden');
            
            // Display user booking history
            currentBookings = user.bookingHistory;
            loadBookingHistory(currentBookings);
            
            // Reset details view
            bookingDetails.classList.add('hidden');
        } else {
            showMessage('User not found', 'error');
            userInfo.classList.add('hidden');
            bookingHistorySection.classList.add('hidden');
        }
    });

    // Load booking history
    function loadBookingHistory(bookings) {
        if (bookings.length === 0) {
            noHistoryMessage.classList.remove('hidden');
            historyTable.classList.add('hidden');
        } else {
            noHistoryMessage.classList.add('hidden');
            historyTable.classList.remove('hidden');
            
            historyList.innerHTML = '';
            bookings.forEach(booking => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${booking.reservationId}</td>
                    <td>${booking.checkIn}</td>
                    <td>${booking.checkOut}</td>
                    <td>${booking.roomNumber}</td>
                    <td>${booking.billAmount}</td>
                    <td>${booking.bookingDate}</td>
                    <td class="status ${booking.status}">${booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}</td>
                `;
                row.addEventListener('click', function() {
                    showBookingDetails(booking);
                });
                historyList.appendChild(row);
            });
        }
    }

    // Filter bookings by date
    function filterBookings() {
        if (!currentBookings) return [];
        
        const filterValue = dateFilter.value;
        let filteredBookings = [...currentBookings];
        
        if (filterValue !== 'all') {
            const today = new Date();
            let cutoffDate = new Date();
            
            switch (filterValue) {
                case 'month':
                    cutoffDate.setMonth(today.getMonth() - 1);
                    break;
                case '3months':
                    cutoffDate.setMonth(today.getMonth() - 3);
                    break;
                case '6months':
                    cutoffDate.setMonth(today.getMonth() - 6);
                    break;
                case 'year':
                    cutoffDate.setFullYear(today.getFullYear() - 1);
                    break;
            }
            
            filteredBookings = filteredBookings.filter(booking => {
                const bookingDate = new Date(booking.bookingDate);
                return bookingDate >= cutoffDate;
            });
        }
        
        return filteredBookings;
    }

    // Search bookings
    function searchBookings(query) {
        if (!query) {
            return filterBookings();
        }
        
        query = query.toLowerCase();
        return filterBookings().filter(booking => 
            booking.reservationId.toLowerCase().includes(query) ||
            booking.roomNumber.toLowerCase().includes(query)
        );
    }

    // Show booking details
    function showBookingDetails(booking) {
        document.getElementById('detail-reservation-id').textContent = booking.reservationId;
        document.getElementById('detail-booking-date').textContent = booking.bookingDate;
        document.getElementById('detail-status').textContent = booking.status.charAt(0).toUpperCase() + booking.status.slice(1);
        document.getElementById('detail-status').className = `value ${booking.status}`;
        
        document.getElementById('detail-user-id').textContent = currentUser.id;
        document.getElementById('detail-name').textContent = currentUser.name;
        document.getElementById('detail-contact').textContent = currentUser.contact;
        
        document.getElementById('detail-check-in').textContent = booking.checkIn;
        document.getElementById('detail-check-out').textContent = booking.checkOut;
        
        // Calculate duration
        const checkIn = new Date(booking.checkIn);
        const checkOut = new Date(booking.checkOut);
        const nights = Math.round((checkOut - checkIn) / (1000 * 60 * 60 * 24));
        document.getElementById('detail-duration').textContent = `${nights} nights`;
        
        document.getElementById('detail-room-type').textContent = booking.roomType;
        document.getElementById('detail-room-number').textContent = booking.roomNumber;
        document.getElementById('detail-guests').textContent = booking.guests;
        document.getElementById('detail-amount').textContent = booking.billAmount;
        
        const statusElement = document.getElementById('detail-payment-status');
        statusElement.textContent = booking.paymentStatus === 'paid' ? 'Paid' : 'Unpaid';
        statusElement.className = `value ${booking.paymentStatus}`;
        
        document.getElementById('detail-transaction-id').textContent = booking.transactionId;
        
        bookingDetails.classList.remove('hidden');
        window.scrollTo({
            top: bookingDetails.offsetTop - 20,
            behavior: 'smooth'
        });
    }

    // Close details button click
    closeDetailsBtn.addEventListener('click', function() {
        bookingDetails.classList.add('hidden');
    });

    // Search button click
    searchBtn.addEventListener('click', function() {
        const query = searchInput.value.trim();
        const filteredBookings = searchBookings(query);
        loadBookingHistory(filteredBookings);
    });

    // Date filter change
    dateFilter.addEventListener('change', function() {
        const query = searchInput.value.trim();
        const filteredBookings = searchBookings(query);
        loadBookingHistory(filteredBookings);
    });

    // Search input enter key
    searchInput.addEventListener('keyup', function(event) {
        if (event.key === 'Enter') {
            searchBtn.click();
        }
    });

    // User ID input addEventListener
    userIdInput.addEventListener('keyup', function(event) {
        if (event.key === 'Enter') {
            searchUserBtn.click();
        }
    });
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