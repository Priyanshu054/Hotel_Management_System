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
    const bookingsTable = document.getElementById('bookings-table');
    const bookingsList = document.getElementById('bookings-list');
    const noBookingsMessage = document.getElementById('no-bookings-message');
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const statusFilter = document.getElementById('status-filter');
    const dateFilter = document.getElementById('date-filter');
    const prevPageBtn = document.getElementById('prev-page');
    const nextPageBtn = document.getElementById('next-page');
    const pageInfo = document.getElementById('page-info');
    const newBookingBtn = document.getElementById('new-booking-btn');
    const exportListBtn = document.getElementById('export-list-btn');
    
    // Modal elements
    const bookingModal = document.getElementById('booking-modal');
    const closeModalBtns = document.querySelectorAll('.close-modal');
    const closeDetailBtn = document.getElementById('close-detail-btn');
    const statusModal = document.getElementById('status-modal');
    const successModal = document.getElementById('success-modal');
    const okBtn = document.getElementById('ok-btn');
    
    // Booking details elements
    const cancelBookingBtn = document.getElementById('cancel-booking-btn');
    const modifyBookingBtn = document.getElementById('modify-booking-btn');
    const viewBillLink = document.getElementById('view-bill-link');
    const saveNotesBtn = document.getElementById('save-notes-btn');
    
    // Status change elements
    const newStatus = document.getElementById('new-status');
    const cancellationReasonGroup = document.getElementById('cancellation-reason-group');
    const confirmStatusBtn = document.getElementById('confirm-status-btn');
    const cancelStatusBtn = document.getElementById('cancel-status-btn');

    // Demo bookings data
    const demoBookings = [
        {
            id: 'RES123456',
            userId: 'USER789012',
            guestName: 'John Smith',
            contact: '+1 234-567-8901',
            roomType: 'Deluxe Room',
            roomNumber: '205',
            roomRate: 150,
            checkIn: '2025-08-25',
            checkOut: '2025-08-30',
            guestCount: 2,
            bookingDate: '2025-08-01',
            totalPrice: 750,
            paymentStatus: 'paid',
            status: 'upcoming',
            specialRequests: 'Non-smoking room with a view if possible.',
            notes: ''
        },
        {
            id: 'RES789012',
            userId: 'USER345678',
            guestName: 'Jane Doe',
            contact: '+1 987-654-3210',
            roomType: 'Standard Room',
            roomNumber: '101',
            roomRate: 100,
            checkIn: '2025-08-18',
            checkOut: '2025-08-20',
            guestCount: 1,
            bookingDate: '2025-07-25',
            totalPrice: 200,
            paymentStatus: 'paid',
            status: 'current',
            specialRequests: '',
            notes: 'Guest requested extra pillows.'
        },
        {
            id: 'RES345678',
            userId: 'USER456789',
            guestName: 'Robert Johnson',
            contact: '+1 555-123-4567',
            roomType: 'Executive Suite',
            roomNumber: '301',
            roomRate: 250,
            checkIn: '2025-07-20',
            checkOut: '2025-07-25',
            guestCount: 2,
            bookingDate: '2025-07-01',
            totalPrice: 1250,
            paymentStatus: 'paid',
            status: 'completed',
            specialRequests: 'Early check-in requested.',
            notes: 'Room upgraded as a courtesy.'
        },
        {
            id: 'RES567890',
            userId: 'USER234567',
            guestName: 'Emily Davis',
            contact: '+1 222-333-4444',
            roomType: 'Family Room',
            roomNumber: '401',
            roomRate: 200,
            checkIn: '2025-09-01',
            checkOut: '2025-09-05',
            guestCount: 4,
            bookingDate: '2025-08-05',
            totalPrice: 800,
            paymentStatus: 'unpaid',
            status: 'upcoming',
            specialRequests: 'Need crib for infant.',
            notes: ''
        },
        {
            id: 'RES654321',
            userId: 'USER567890',
            guestName: 'Michael Wilson',
            contact: '+1 444-555-6666',
            roomType: 'Standard Room',
            roomNumber: '102',
            roomRate: 100,
            checkIn: '2025-08-10',
            checkOut: '2025-08-15',
            guestCount: 2,
            bookingDate: '2025-07-20',
            totalPrice: 500,
            paymentStatus: 'paid',
            status: 'cancelled',
            specialRequests: '',
            notes: 'Cancellation reason: Change of plans'
        },
        {
            id: 'RES987654',
            userId: 'USER123456',
            guestName: 'Sarah Brown',
            contact: '+1 777-888-9999',
            roomType: 'Deluxe Room',
            roomNumber: '206',
            roomRate: 150,
            checkIn: '2025-08-20',
            checkOut: '2025-08-23',
            guestCount: 2,
            bookingDate: '2025-08-02',
            totalPrice: 450,
            paymentStatus: 'paid',
            status: 'current',
            specialRequests: 'High floor requested.',
            notes: ''
        },
        {
            id: 'RES111222',
            userId: 'priya456',
            guestName: 'Priya Sharma',
            contact: '+91 98765 43210',
            roomType: 'Executive Suite',
            roomNumber: '301',
            roomRate: 250,
            checkIn: '2025-09-15',
            checkOut: '2025-09-20',
            guestCount: 2,
            bookingDate: '2025-09-01',
            totalPrice: 1250,
            paymentStatus: 'paid',
            status: 'completed',
            specialRequests: 'Late checkout requested.',
            notes: 'VIP guest, excellent service provided.'
        },
        {
            id: 'RES333444',
            userId: 'amit789',
            guestName: 'Amit Patel',
            contact: '+91 87654 32109',
            roomType: 'Family Room',
            roomNumber: '401',
            roomRate: 200,
            checkIn: '2025-11-01',
            checkOut: '2025-11-05',
            guestCount: 4,
            bookingDate: '2025-10-15',
            totalPrice: 800,
            paymentStatus: 'paid',
            status: 'upcoming',
            specialRequests: 'Extra beds for children.',
            notes: ''
        },
        {
            id: 'RES555666',
            userId: 'customer01',
            guestName: 'Rajesh Kumar',
            contact: '+91 76543 21098',
            roomType: 'Executive Suite',
            roomNumber: '302',
            roomRate: 275,
            checkIn: '2025-10-10',
            checkOut: '2025-10-15',
            guestCount: 2,
            bookingDate: '2025-09-25',
            totalPrice: 1375,
            paymentStatus: 'paid',
            status: 'current',
            specialRequests: 'Airport pickup requested.',
            notes: 'Business traveler, provide invoice.'
        }
    ];

    // Pagination variables
    let currentPage = 1;
    let itemsPerPage = 10;
    let filteredBookings = [...demoBookings];
    let selectedBooking = null;

    // Initialize page
    loadBookings();

    // Load bookings with filters
    function loadBookings() {
        // Apply filters
        applyFilters();
        
        // Calculate pagination
        const totalPages = Math.ceil(filteredBookings.length / itemsPerPage);
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = Math.min(startIndex + itemsPerPage, filteredBookings.length);
        const currentBookings = filteredBookings.slice(startIndex, endIndex);
        
        // Update pagination controls
        pageInfo.textContent = `Page ${currentPage} of ${totalPages || 1}`;
        prevPageBtn.disabled = currentPage === 1;
        nextPageBtn.disabled = currentPage >= totalPages;
        
        // Display bookings or show message
        if (currentBookings.length === 0) {
            bookingsTable.classList.add('hidden');
            noBookingsMessage.classList.remove('hidden');
        } else {
            bookingsTable.classList.remove('hidden');
            noBookingsMessage.classList.add('hidden');
            
            // Clear table and add bookings
            bookingsList.innerHTML = '';
            
            currentBookings.forEach(booking => {
                const row = document.createElement('tr');
                
                // Calculate nights
                const checkIn = new Date(booking.checkIn);
                const checkOut = new Date(booking.checkOut);
                const nights = Math.round((checkOut - checkIn) / (1000 * 60 * 60 * 24));
                
                // Format dates
                const checkInFormatted = formatDate(booking.checkIn);
                const checkOutFormatted = formatDate(booking.checkOut);
                
                row.innerHTML = `
                    <td>${booking.id}</td>
                    <td>${booking.userId}</td>
                    <td>${booking.guestName}</td>
                    <td>${booking.roomType} ${booking.roomNumber}</td>
                    <td>${checkInFormatted}</td>
                    <td>${checkOutFormatted}</td>
                    <td>${nights}</td>
                    <td><span class="status ${booking.status}">${capitalizeFirst(booking.status)}</span></td>
                    <td class="action-cell">
                        <button class="btn-icon btn-view" title="View Details" data-id="${booking.id}">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                                <circle cx="12" cy="12" r="3"/>
                            </svg>
                        </button>
                        ${booking.status !== 'cancelled' && booking.status !== 'completed' ? 
                          `<button class="btn-icon btn-edit" title="Change Status" data-id="${booking.id}">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                                </svg>
                            </button>` : ''}
                        ${booking.status === 'upcoming' ? 
                          `<button class="btn-icon btn-cancel" title="Cancel Booking" data-id="${booking.id}">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <circle cx="12" cy="12" r="10"/>
                                    <path d="M15 9l-6 6M9 9l6 6"/>
                                </svg>
                            </button>` : ''}
                    </td>
                `;
                
                bookingsList.appendChild(row);
            });
            
            // Add event listeners to buttons
            document.querySelectorAll('.btn-view').forEach(btn => {
                btn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    const bookingId = this.getAttribute('data-id');
                    viewBookingDetails(bookingId);
                });
            });
            
            document.querySelectorAll('.btn-edit').forEach(btn => {
                btn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    const bookingId = this.getAttribute('data-id');
                    openStatusChangeModal(bookingId);
                });
            });
            
            document.querySelectorAll('.btn-cancel').forEach(btn => {
                btn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    const bookingId = this.getAttribute('data-id');
                    openCancelBookingModal(bookingId);
                });
            });
            
            // Make rows clickable
            bookingsList.querySelectorAll('tr').forEach(row => {
                row.addEventListener('click', function() {
                    const bookingId = this.querySelector('td').textContent;
                    viewBookingDetails(bookingId);
                });
            });
        }
    }

    // Apply filters to bookings
    function applyFilters() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        const statusValue = statusFilter.value;
        const dateValue = dateFilter.value;
        
        filteredBookings = demoBookings.filter(booking => {
            // Search filter
            if (searchTerm) {
                const searchFields = [
                    booking.id.toLowerCase(),
                    booking.userId.toLowerCase(),
                    booking.guestName.toLowerCase(),
                    booking.roomNumber.toLowerCase(),
                    booking.roomType.toLowerCase()
                ];
                
                if (!searchFields.some(field => field.includes(searchTerm))) {
                    return false;
                }
            }
            
            // Status filter
            if (statusValue !== 'all') {
                if (booking.status !== statusValue) {
                    return false;
                }
            }
            
            // Date filter
            if (dateValue !== 'all') {
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                
                const checkIn = new Date(booking.checkIn);
                const checkOut = new Date(booking.checkOut);
                
                const tomorrow = new Date(today);
                tomorrow.setDate(tomorrow.getDate() + 1);
                
                const nextWeek = new Date(today);
                nextWeek.setDate(nextWeek.getDate() + 7);
                
                const nextMonth = new Date(today);
                nextMonth.setMonth(nextMonth.getMonth() + 1);
                
                switch (dateValue) {
                    case 'today':
                        if (!(checkIn <= today && checkOut >= today)) {
                            return false;
                        }
                        break;
                    case 'tomorrow':
                        if (!(checkIn.getTime() === tomorrow.getTime() || 
                              (checkIn <= tomorrow && checkOut >= tomorrow))) {
                            return false;
                        }
                        break;
                    case 'week':
                        if (!(checkIn < nextWeek)) {
                            return false;
                        }
                        break;
                    case 'month':
                        if (!(checkIn < nextMonth)) {
                            return false;
                        }
                        break;
                }
            }
            
            return true;
        });
        
        // Sort bookings by check-in date (most recent first)
        filteredBookings.sort((a, b) => new Date(a.checkIn) - new Date(b.checkIn));
        
        // Reset pagination
        currentPage = 1;
    }

    // View booking details
    function viewBookingDetails(bookingId) {
        selectedBooking = demoBookings.find(booking => booking.id === bookingId);
        
        if (selectedBooking) {
            document.getElementById('detail-booking-id').textContent = selectedBooking.id;
            document.getElementById('detail-status').textContent = capitalizeFirst(selectedBooking.status);
            document.getElementById('detail-status').className = `booking-status ${selectedBooking.status}`;
            
            document.getElementById('detail-user-id').textContent = selectedBooking.userId;
            document.getElementById('detail-guest-name').textContent = selectedBooking.guestName;
            document.getElementById('detail-contact').textContent = selectedBooking.contact;
            
            document.getElementById('detail-room-type').textContent = selectedBooking.roomType;
            document.getElementById('detail-room-number').textContent = selectedBooking.roomNumber;
            document.getElementById('detail-rate').textContent = `$${selectedBooking.roomRate}/night`;
            
            document.getElementById('detail-check-in').textContent = formatDate(selectedBooking.checkIn);
            document.getElementById('detail-check-out').textContent = formatDate(selectedBooking.checkOut);
            
            const checkIn = new Date(selectedBooking.checkIn);
            const checkOut = new Date(selectedBooking.checkOut);
            const nights = Math.round((checkOut - checkIn) / (1000 * 60 * 60 * 24));
            
            document.getElementById('detail-nights').textContent = `${nights} ${nights === 1 ? 'night' : 'nights'}`;
            document.getElementById('detail-booking-date').textContent = formatDate(selectedBooking.bookingDate);
            document.getElementById('detail-total-price').textContent = `$${selectedBooking.totalPrice.toFixed(2)}`;
            
            const paymentStatusEl = document.getElementById('detail-payment-status');
            paymentStatusEl.textContent = capitalizeFirst(selectedBooking.paymentStatus);
            paymentStatusEl.className = `value ${selectedBooking.paymentStatus}`;
            
            const specialRequestsSection = document.getElementById('special-requests-section');
            if (selectedBooking.specialRequests) {
                specialRequestsSection.classList.remove('hidden');
                document.getElementById('detail-special-requests').textContent = selectedBooking.specialRequests;
            } else {
                specialRequestsSection.classList.add('hidden');
            }
            
            document.getElementById('booking-notes').value = selectedBooking.notes || '';
            
            // Set link for view bill button
            viewBillLink.href = `admin_billing.html?booking=${selectedBooking.id}`;
            
            // Show/hide buttons based on booking status
            if (selectedBooking.status === 'cancelled' || selectedBooking.status === 'completed') {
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
    }

    // Open status change modal
    function openStatusChangeModal(bookingId) {
        selectedBooking = demoBookings.find(booking => booking.id === bookingId);
        
        if (selectedBooking) {
            document.getElementById('status-booking-id').textContent = selectedBooking.id;
            
            // Set appropriate status options based on current status
            const statusSelect = document.getElementById('new-status');
            statusSelect.innerHTML = '';
            
            if (selectedBooking.status === 'upcoming') {
                statusSelect.innerHTML = `
                    <option value="confirmed">Confirmed</option>
                    <option value="checked_in">Checked In</option>
                    <option value="cancelled">Cancelled</option>
                `;
            } else if (selectedBooking.status === 'current') {
                statusSelect.innerHTML = `
                    <option value="checked_in">Checked In</option>
                    <option value="checked_out">Checked Out</option>
                    <option value="cancelled">Cancelled</option>
                `;
            }
            
            // Set current status as selected
            let statusValue = selectedBooking.status;
            if (statusValue === 'current') statusValue = 'checked_in';
            if (statusValue === 'completed') statusValue = 'checked_out';
            
            if (statusSelect.querySelector(`option[value="${statusValue}"]`)) {
                statusSelect.value = statusValue;
            }
            
            // Hide cancellation reason by default
            cancellationReasonGroup.classList.add('hidden');
            
            // Show modal
            statusModal.classList.remove('hidden');
            statusModal.classList.add('active');
        }
    }

    // Open cancel booking modal (direct cancellation)
    function openCancelBookingModal(bookingId) {
        selectedBooking = demoBookings.find(booking => booking.id === bookingId);
        
        if (selectedBooking) {
            document.getElementById('status-booking-id').textContent = selectedBooking.id;
            
            // Set cancellation as only option
            const statusSelect = document.getElementById('new-status');
            statusSelect.innerHTML = '<option value="cancelled">Cancelled</option>';
            
            // Show cancellation reason field
            cancellationReasonGroup.classList.remove('hidden');
            
            // Show modal
            statusModal.classList.remove('hidden');
            statusModal.classList.add('active');
        }
    }

    // Event listeners
    
    // Search button click
    searchBtn.addEventListener('click', function() {
        loadBookings();
    });
    
    // Search input enter key
    searchInput.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            loadBookings();
        }
    });
    
    // Status filter change
    statusFilter.addEventListener('change', function() {
        loadBookings();
    });
    
    // Date filter change
    dateFilter.addEventListener('change', function() {
        loadBookings();
    });
    
    // Pagination buttons
    prevPageBtn.addEventListener('click', function() {
        if (currentPage > 1) {
            currentPage--;
            loadBookings();
        }
    });
    
    nextPageBtn.addEventListener('click', function() {
        const totalPages = Math.ceil(filteredBookings.length / itemsPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            loadBookings();
        }
    });
    
    // Close modal buttons
    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            modal.classList.remove('active');
            setTimeout(() => {
                modal.classList.add('hidden');
            }, 300);
        });
    });
    
    // Close detail button
    closeDetailBtn.addEventListener('click', function() {
        bookingModal.classList.remove('active');
        setTimeout(() => {
            bookingModal.classList.add('hidden');
        }, 300);
    });
    
    // Cancel status change button
    cancelStatusBtn.addEventListener('click', function() {
        statusModal.classList.remove('active');
        setTimeout(() => {
            statusModal.classList.add('hidden');
        }, 300);
    });
    
    // New status change
    newStatus.addEventListener('change', function() {
        if (this.value === 'cancelled') {
            cancellationReasonGroup.classList.remove('hidden');
        } else {
            cancellationReasonGroup.classList.add('hidden');
        }
    });
    
    // Confirm status change button
    confirmStatusBtn.addEventListener('click', function() {
        if (!selectedBooking) return;
        
        const newStatusValue = newStatus.value;
        
        // Validate cancellation reason
        if (newStatusValue === 'cancelled') {
            const reason = document.getElementById('cancellation-reason').value.trim();
            if (!reason) {
                showMessage('Please provide a reason for cancellation.', 'error');
                return;
            }
            selectedBooking.notes = `Cancellation reason: ${reason}`;
        }
        
        // Update booking status
        if (newStatusValue === 'checked_in') {
            selectedBooking.status = 'current';
        } else if (newStatusValue === 'checked_out') {
            selectedBooking.status = 'completed';
        } else {
            selectedBooking.status = newStatusValue;
        }
        
        // Close modal and show success message
        statusModal.classList.remove('active');
        setTimeout(() => {
            statusModal.classList.add('hidden');
            
            document.getElementById('success-title').textContent = 'Status Updated';
            document.getElementById('success-message').textContent = `Booking status has been updated to ${capitalizeFirst(selectedBooking.status)}.`;
            
            successModal.classList.remove('hidden');
            successModal.classList.add('active');
        }, 300);
    });
    
    // OK button in success modal
    okBtn.addEventListener('click', function() {
        successModal.classList.remove('active');
        setTimeout(() => {
            successModal.classList.add('hidden');
            loadBookings(); // Reload the bookings list
        }, 300);
    });
    
    // Cancel booking button click
    cancelBookingBtn.addEventListener('click', function() {
        openCancelBookingModal(selectedBooking.id);
        
        // Close booking details modal
        bookingModal.classList.remove('active');
        setTimeout(() => {
            bookingModal.classList.add('hidden');
        }, 300);
    });
    
    // Save notes button click
    saveNotesBtn.addEventListener('click', function() {
        if (!selectedBooking) return;
        
        const notes = document.getElementById('booking-notes').value.trim();
        selectedBooking.notes = notes;
        
        // Show brief success indicator
        const button = this;
        button.textContent = 'Saved!';
        button.disabled = true;
        setTimeout(() => {
            button.textContent = 'Save Notes';
            button.disabled = false;
        }, 1500);
    });
    
    // Modify booking button click
    modifyBookingBtn.addEventListener('click', function() {
        if (!selectedBooking) return;
        
        // In a real application, this would open a form to modify the booking
        showMessage('This feature is not yet implemented in this demo.', 'info');
    });
    
    // New booking button click
    newBookingBtn.addEventListener('click', function() {
        // In a real application, this would redirect to a booking creation form
        window.location.href = 'admin_reservation.html';
    });
    
    // Export list button click
    exportListBtn.addEventListener('click', function() {
        // In a real application, this would export the current filtered list to CSV
        showMessage('Export feature is not yet implemented in this demo.', 'info');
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

    // Helper Functions
    
    // Format date
    function formatDate(dateString) {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    }
    
    // Capitalize first letter
    function capitalizeFirst(string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }
});