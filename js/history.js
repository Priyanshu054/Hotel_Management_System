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
    const historyList = document.getElementById('history-list');
    const noHistoryMessage = document.getElementById('no-history-message');
    const historyDetails = document.getElementById('history-details');
    const closeDetailsBtn = document.getElementById('close-details-btn');
    const searchBtn = document.getElementById('search-btn');
    const searchInput = document.getElementById('search-input');
    const dateFilter = document.getElementById('date-filter');

    // Demo booking history data
    const demoBookings = [
        {
            reservationId: 'RES789012',
            checkIn: '2025-07-05',
            checkOut: '2025-07-08',
            roomNumber: '101',
            roomType: 'Standard Room',
            billAmount: '₹27,000',
            bookingDate: '2025-07-01',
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
            guests: 3,
            paymentStatus: 'paid',
            transactionId: 'TXN321654987'
        },
        {
            reservationId: 'RES345678',
            checkIn: '2025-09-10',
            checkOut: '2025-09-15',
            roomNumber: '206',
            roomType: 'Deluxe Room',
            billAmount: '₹67,500',
            bookingDate: '2025-08-28',
            guests: 2,
            paymentStatus: 'paid',
            transactionId: 'TXN456789123'
        },
        {
            reservationId: 'RES567890',
            checkIn: '2025-06-02',
            checkOut: '2025-06-07',
            roomNumber: '402',
            roomType: 'Family Room',
            billAmount: '₹82,500',
            bookingDate: '2025-05-20',
            guests: 4,
            paymentStatus: 'paid',
            transactionId: 'TXN789123456'
        },
        {
            reservationId: 'RES678901',
            checkIn: '2025-03-12',
            checkOut: '2025-03-16',
            roomNumber: '105',
            roomType: 'Standard Room',
            billAmount: '₹36,000',
            bookingDate: '2025-02-28',
            guests: 1,
            paymentStatus: 'paid',
            transactionId: 'TXN234567890'
        },
        {
            reservationId: 'RES234567',
            checkIn: '2025-01-18',
            checkOut: '2025-01-22',
            roomNumber: '302',
            roomType: 'Executive Suite',
            billAmount: '₹96,000',
            bookingDate: '2025-01-05',
            guests: 2,
            paymentStatus: 'paid',
            transactionId: 'TXN567890123'
        },
        {
            reservationId: 'RES890123',
            checkIn: '2022-11-08',
            checkOut: '2022-11-12',
            roomNumber: '203',
            roomType: 'Deluxe Room',
            billAmount: '₹54,000',
            bookingDate: '2022-10-25',
            guests: 2,
            paymentStatus: 'paid',
            transactionId: 'TXN890123456'
        }
    ];

    // Load booking history
    function loadBookingHistory(bookings) {
        if (bookings.length === 0) {
            noHistoryMessage.style.display = 'block';
            document.getElementById('history-table').style.display = 'none';
        } else {
            noHistoryMessage.style.display = 'none';
            document.getElementById('history-table').style.display = 'table';
            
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
        const filterValue = dateFilter.value;
        let filteredBookings = [...demoBookings];
        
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
        
        historyDetails.classList.remove('hidden');
        window.scrollTo({
            top: historyDetails.offsetTop - 20,
            behavior: 'smooth'
        });
    }

    // Close details button click
    closeDetailsBtn.addEventListener('click', function() {
        historyDetails.classList.add('hidden');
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

    // Initial load
    loadBookingHistory(demoBookings);
});