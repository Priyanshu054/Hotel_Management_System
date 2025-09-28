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
    const ticketsTable = document.getElementById('tickets-table');
    const ticketsList = document.getElementById('tickets-list');
    const noTicketsMessage = document.getElementById('no-tickets-message');
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const statusFilter = document.getElementById('status-filter');
    const priorityFilter = document.getElementById('priority-filter');
    const dateFilter = document.getElementById('date-filter');
    const prevPageBtn = document.getElementById('prev-page');
    const nextPageBtn = document.getElementById('next-page');
    const pageInfo = document.getElementById('page-info');
    
    // Stats elements
    const openTicketsCount = document.getElementById('open-tickets');
    const inProgressTicketsCount = document.getElementById('in-progress-tickets');
    const resolvedTicketsCount = document.getElementById('resolved-tickets');
    const avgResponseTime = document.getElementById('avg-response-time');
    
    // Modal elements
    const ticketModal = document.getElementById('ticket-modal');
    const closeModalBtns = document.querySelectorAll('.close-modal');
    const closeDetailBtn = document.getElementById('close-detail-btn');
    const successModal = document.getElementById('success-modal');
    const okBtn = document.getElementById('ok-btn');
    
    // Ticket details elements
    const detailStatus = document.getElementById('detail-status');
    const detailPriority = document.getElementById('detail-priority');
    const detailAssigned = document.getElementById('detail-assigned');
    const relatedBookingRow = document.getElementById('related-booking-row');
    const noBookingMessage = document.getElementById('no-booking-message');
    const viewBookingBtn = document.getElementById('view-booking-btn');
    const responseText = document.getElementById('response-text');
    const includeTemplate = document.getElementById('include-template');
    const templateSelect = document.getElementById('template-select');
    const sendResponseBtn = document.getElementById('send-response-btn');
    const internalNotes = document.getElementById('internal-notes');
    const saveNotesBtn = document.getElementById('save-notes-btn');
    const closeTicketBtn = document.getElementById('close-ticket-btn');

    // Demo support tickets data
    const demoTickets = [
        {
            id: 'TKT10001',
            userId: 'USER123456',
            userName: 'John Smith',
            contact: 'john.smith@example.com',
            subject: 'Room service issue',
            category: 'Room Service',
            description: "I ordered room service over 2 hours ago and it still has not arrived. I've called the front desk twice with no resolution. Please help as I have a meeting in one hour and need to eat before then.",
            submissionDate: '2025-08-15T14:30:00',
            lastUpdated: '2025-08-15T15:10:00',
            priority: 'high',
            status: 'open',
            assignedTo: '',
            bookingId: 'RES123456',
            roomInfo: 'Deluxe Room 205',
            internalNotes: 'Guest called reception twice, no record of order found in system.',
            messages: [
                {
                    sender: 'John Smith',
                    time: '2025-08-15T14:30:00',
                    content: "I ordered room service over 2 hours ago and it still has not arrived. I've called the front desk twice with no resolution. Please help as I have a meeting in one hour and need to eat before then.",
                    isUser: true
                }
            ]
        },
        {
            id: 'TKT10002',
            userId: 'USER345678',
            userName: 'Jane Doe',
            contact: 'jane.doe@example.com',
            subject: 'Wi-Fi connectivity problems',
            category: 'Technical Support',
            description: "I'm having trouble connecting to the hotel Wi-Fi. The network appears on my device but won't connect, even with the correct password provided at check-in.",
            submissionDate: '2025-08-14T10:15:00',
            lastUpdated: '2025-08-15T09:45:00',
            priority: 'medium',
            status: 'in-progress',
            assignedTo: 'admin1',
            bookingId: 'RES789012',
            roomInfo: 'Standard Room 101',
            internalNotes: 'IT team notified about Wi-Fi issue on the 1st floor.',
            messages: [
                {
                    sender: 'Jane Doe',
                    time: '2025-08-14T10:15:00',
                    content: "I'm having trouble connecting to the hotel Wi-Fi. The network appears on my device but won't connect, even with the correct password provided at check-in.",
                    isUser: true
                },
                {
                    sender: 'Admin Support',
                    time: '2025-08-14T11:30:00',
                    content: "Hello Jane,\n\nThank you for reaching out to us about the Wi-Fi issue you're experiencing. I apologize for the inconvenience this has caused.\n\nOur IT team has been notified and is currently looking into the Wi-Fi problems on your floor. In the meantime, would you be able to try connecting to the 'Hotel_Guest_Alternate' network with the password 'guest2025'?\n\nPlease let me know if this resolves your issue or if you need further assistance.\n\nBest regards,\nHotel Support Team",
                    isUser: false
                },
                {
                    sender: 'Jane Doe',
                    time: '2025-08-14T12:45:00',
                    content: 'I tried the alternate network but still having issues. The connection keeps dropping every few minutes.',
                    isUser: true
                },
                {
                    sender: 'Admin Support',
                    time: '2025-08-15T09:45:00',
                    content: "Hi Jane,\n\nThank you for the update. I'm sorry to hear you're still experiencing connectivity issues.\n\nA member of our IT team will visit your room today between 11:00 AM and 12:00 PM to resolve the issue directly. If this time doesn't work for you, please let us know a more convenient time.\n\nWe appreciate your patience.\n\nBest regards,\nHotel Support Team",
                    isUser: false
                }
            ]
        },
        
        {
            id: 'TKT10003',
            userId: 'USER567890',
            userName: 'Michael Wilson',
            contact: '+1-555-123-4567',
            subject: 'Incorrect charges on bill',
            category: 'Billing',
            description: "I noticed some charges on my bill that don't belong to me. There are restaurant charges from August 12th but I didn't dine at the hotel restaurant that day.",
            submissionDate: '2025-08-13T18:20:00',
            lastUpdated: '2025-08-14T10:30:00',
            priority: 'high',
            status: 'resolved',
            assignedTo: 'admin2',
            bookingId: 'RES654321',
            roomInfo: 'Standard Room 102',
            internalNotes: 'Billing error confirmed. Restaurant mixed up room numbers. Refund processed.',
            messages: [
                {
                    sender: 'Michael Wilson',
                    time: '2025-08-13T18:20:00',
                    content: "I noticed some charges on my bill that don't belong to me. There are restaurant charges from August 12th but I didn't dine at the hotel restaurant that day.",
                    isUser: true
                },
                {
                    sender: 'Admin Support',
                    time: '2025-08-14T09:15:00',
                    content: "Hello Mr. Wilson,\n\nThank you for bringing this issue to our attention. I apologize for the billing error on your account.\n\nI've reviewed the restaurant charges from August 12th and confirmed with our restaurant staff that there was a mix-up with room numbers. The charges have been removed from your account, and you should see the updated bill reflected in your account within the next hour.\n\nPlease let me know if you have any other concerns or if you'd like me to send you an updated copy of your bill.\n\nSincerely,\nBilling Department",
                    isUser: false
                },
                {
                    sender: 'Michael Wilson',
                    time: '2025-08-14T10:30:00',
                    content: "Thank you for resolving this so quickly. I've checked my bill and the charges have been removed. I appreciate your help.",
                    isUser: true
                }
            ]
        },

        {
            id: 'TKT10004',
            userId: 'USER234567',
            userName: 'Emily Davis',
            contact: 'emily.davis@example.com',
            subject: 'Request for late check-out',
            category: 'Reservation',
            description: 'I have a flight that departs at 6 PM and was wondering if I could have a late check-out until 2 PM instead of the standard 11 AM time.',
            submissionDate: '2025-08-15T08:45:00',
            lastUpdated: '2025-08-15T08:45:00',
            priority: 'low',
            status: 'open',
            assignedTo: '',
            bookingId: 'RES567890',
            roomInfo: 'Family Room 401',
            internalNotes: '',
            messages: [
                {
                    sender: 'Emily Davis',
                    time: '2025-08-15T08:45:00',
                    content: 'I have a flight that departs at 6 PM and was wondering if I could have a late check-out until 2 PM instead of the standard 11 AM time.',
                    isUser: true
                }
            ]
        },
        {
            id: 'TKT10005',
            userId: 'USER123789',
            userName: 'Robert Brown',
            contact: 'robert.brown@example.com',
            subject: 'Feedback on recent stay',
            category: 'General Feedback',
            description: "I just wanted to share some feedback about my recent stay at your hotel. Overall, it was a very positive experience. The room was clean and comfortable, and the staff was friendly and helpful. However, I do think the breakfast selection could be improved. There weren't many options for people with dietary restrictions.",
            submissionDate: '2025-08-12T19:30:00',
            lastUpdated: '2025-08-13T11:20:00',
            priority: 'medium',
            status: 'closed',
            assignedTo: 'admin3',
            bookingId: '',
            roomInfo: '',
            internalNotes: 'Shared feedback with F&B department regarding breakfast options.',
            messages: [
                {
                    sender: 'Robert Brown',
                    time: '2025-08-12T19:30:00',
                    content: "I just wanted to share some feedback about my recent stay at your hotel. Overall, it was a very positive experience. The room was clean and comfortable, and the staff was friendly and helpful. However, I do think the breakfast selection could be improved. There weren't many options for people with dietary restrictions.",
                    isUser: true
                },
                {
                    sender: 'Admin Support',
                    time: '2025-08-13T11:20:00',
                    content: "Dear Mr. Brown,\n\nThank you for taking the time to share your feedback with us. We're delighted to hear that you had a positive experience overall with our accommodations and staff.\n\nWe appreciate your comments regarding the breakfast selection. We're constantly working to improve our services, and your input about dietary restrictions is valuable. I've shared your feedback with our Food & Beverage department, and we'll be looking into expanding our options for guests with dietary restrictions.\n\nWe hope to welcome you back to our hotel in the future and provide you with an even better experience.\n\nWarm regards,\nCustomer Relations Team",
                    isUser: false
                }
            ]
        },
        {
            id: 'TKT10006',
            userId: 'USER456123',
            userName: 'Susan Taylor',
            contact: '+1-555-987-6543',
            subject: 'Noisy neighbors',
            category: 'Room Issue',
            description: "The guests in the room next door (Room 207) are being extremely loud. It's past midnight, and they're playing music and talking loudly. I have an important meeting early tomorrow morning and need to sleep.",
            submissionDate: '2025-08-14T00:15:00',
            lastUpdated: '2025-08-14T08:30:00',
            priority: 'urgent',
            status: 'resolved',
            assignedTo: 'admin1',
            bookingId: 'RES987654',
            roomInfo: 'Deluxe Room 206',
            internalNotes: 'Security addressed noise complaint immediately. Guest was offered complimentary breakfast as an apology.',
            messages: [
                {
                    sender: 'Susan Taylor',
                    time: '2025-08-14T00:15:00',
                    content: "The guests in the room next door (Room 207) are being extremely loud. It's past midnight, and they're playing music and talking loudly. I have an important meeting early tomorrow morning and need to sleep.",
                    isUser: true
                },
                {
                    sender: 'Admin Support',
                    time: '2025-08-14T00:20:00',
                    content: "Dear Ms. Taylor,\n\nI apologize for the disturbance you're experiencing. Our security team has been notified and is heading to address the situation immediately.\n\nPlease let us know if the noise persists after our intervention.\n\nBest regards,\nNight Manager",
                    isUser: false
                },
                {
                    sender: 'Admin Support',
                    time: '2025-08-14T08:30:00',
                    content: "Good morning Ms. Taylor,\n\nI wanted to follow up regarding the noise complaint from last night. I hope our security team was able to resolve the issue promptly and that you were able to get some rest.\n\nAs a token of our apology for the inconvenience, we've added a complimentary breakfast to your stay. Please show this message to the restaurant host.\n\nIf there's anything else we can do to make the remainder of your stay more comfortable, please don't hesitate to let us know.\n\nSincerely,\nCustomer Relations Team",
                    isUser: false
                }
            ]
        }
    ];

    // Pagination variables
    let currentPage = 1;
    let itemsPerPage = 10;
    let filteredTickets = [...demoTickets];
    let selectedTicket = null;

    // Initialize page
    loadTickets();
    updateStats();

    // Load tickets with filters
    function loadTickets() {
        // Apply filters
        applyFilters();
        
        // Calculate pagination
        const totalPages = Math.ceil(filteredTickets.length / itemsPerPage);
        const startIndex = (currentPage - 1) * itemsPerPage;
        const endIndex = Math.min(startIndex + itemsPerPage, filteredTickets.length);
        const currentTickets = filteredTickets.slice(startIndex, endIndex);
        
        // Update pagination controls
        pageInfo.textContent = `Page ${currentPage} of ${totalPages || 1}`;
        prevPageBtn.disabled = currentPage === 1;
        nextPageBtn.disabled = currentPage >= totalPages;
        
        // Display tickets or show message
        if (currentTickets.length === 0) {
            ticketsTable.classList.add('hidden');
            noTicketsMessage.classList.remove('hidden');
        } else {
            ticketsTable.classList.remove('hidden');
            noTicketsMessage.classList.add('hidden');
            
            // Clear table and add tickets
            ticketsList.innerHTML = '';
            
            currentTickets.forEach(ticket => {
                const row = document.createElement('tr');
                
                // Format dates
                const submissionDate = new Date(ticket.submissionDate);
                const submissionFormatted = formatDate(submissionDate);
                
                row.innerHTML = `
                    <td>${ticket.id}</td>
                    <td>${ticket.userId}</td>
                    <td>${ticket.subject}</td>
                    <td>${ticket.category}</td>
                    <td>${submissionFormatted}</td>
                    <td><span class="priority ${ticket.priority}">${capitalizeFirst(ticket.priority)}</span></td>
                    <td><span class="status ${ticket.status}">${formatStatus(ticket.status)}</span></td>
                    <td class="action-cell">
                        <button class="btn-icon btn-view" title="View Details" data-id="${ticket.id}">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                                <circle cx="12" cy="12" r="3"/>
                            </svg>
                        </button>
                        ${ticket.status === 'open' ? 
                          `<button class="btn-icon btn-respond" title="Respond" data-id="${ticket.id}">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                                <polyline points="22,6 12,13 2,6"/>
                            </svg>
                          </button>` : ''}
                    </td>
                `;
                
                ticketsList.appendChild(row);
            });
            
            // Add event listeners to buttons
            document.querySelectorAll('.btn-view').forEach(btn => {
                btn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    const ticketId = this.getAttribute('data-id');
                    viewTicketDetails(ticketId);
                });
            });
            
            document.querySelectorAll('.btn-respond').forEach(btn => {
                btn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    const ticketId = this.getAttribute('data-id');
                    viewTicketDetails(ticketId, true);
                });
            });
            
            // Make rows clickable
            ticketsList.querySelectorAll('tr').forEach(row => {
                row.addEventListener('click', function() {
                    const ticketId = this.querySelector('td').textContent;
                    viewTicketDetails(ticketId);
                });
            });
        }
    }

    // Apply filters to tickets
    function applyFilters() {
        const searchTerm = searchInput.value.toLowerCase().trim();
        const statusValue = statusFilter.value;
        const priorityValue = priorityFilter.value;
        const dateValue = dateFilter.value;
        
        filteredTickets = demoTickets.filter(ticket => {
            // Search filter
            if (searchTerm) {
                const searchFields = [
                    ticket.id.toLowerCase(),
                    ticket.userId.toLowerCase(),
                    ticket.userName.toLowerCase(),
                    ticket.subject.toLowerCase(),
                    ticket.category.toLowerCase()
                ];
                
                if (!searchFields.some(field => field.includes(searchTerm))) {
                    return false;
                }
            }
            
            // Status filter
            if (statusValue !== 'all') {
                if (ticket.status !== statusValue) {
                    return false;
                }
            }
            
            // Priority filter
            if (priorityValue !== 'all') {
                if (ticket.priority !== priorityValue) {
                    return false;
                }
            }
            
            // Date filter
            if (dateValue !== 'all') {
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                
                const ticketDate = new Date(ticket.submissionDate);
                ticketDate.setHours(0, 0, 0, 0);
                
                const yesterday = new Date(today);
                yesterday.setDate(yesterday.getDate() - 1);
                
                const weekStart = new Date(today);
                weekStart.setDate(weekStart.getDate() - weekStart.getDay());
                
                const monthStart = new Date(today);
                monthStart.setDate(1);
                
                switch (dateValue) {
                    case 'today':
                        if (ticketDate.getTime() !== today.getTime()) {
                            return false;
                        }
                        break;
                    case 'yesterday':
                        if (ticketDate.getTime() !== yesterday.getTime()) {
                            return false;
                        }
                        break;
                    case 'week':
                        if (ticketDate < weekStart) {
                            return false;
                        }
                        break;
                    case 'month':
                        if (ticketDate < monthStart) {
                            return false;
                        }
                        break;
                }
            }
            
            return true;
        });
        
        // Sort tickets - open and high priority first
        filteredTickets.sort((a, b) => {
            // First by status (open first)
            if (a.status === 'open' && b.status !== 'open') return -1;
            if (a.status !== 'open' && b.status === 'open') return 1;
            
            // Then by priority
            const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 };
            if (priorityOrder[a.priority] < priorityOrder[b.priority]) return -1;
            if (priorityOrder[a.priority] > priorityOrder[b.priority]) return 1;
            
            // Finally by date (newest first)
            return new Date(b.submissionDate) - new Date(a.submissionDate);
        });
        
        // Reset pagination
        currentPage = 1;
    }

    // Update stats section
    function updateStats() {
        const openCount = demoTickets.filter(ticket => ticket.status === 'open').length;
        const inProgressCount = demoTickets.filter(ticket => ticket.status === 'in-progress').length;
        const resolvedCount = demoTickets.filter(ticket => ticket.status === 'resolved' || ticket.status === 'closed').length;
        
        openTicketsCount.textContent = openCount;
        inProgressTicketsCount.textContent = inProgressCount;
        resolvedTicketsCount.textContent = resolvedCount;
        
        // Calculate average response time (in hours)
        let totalResponseTime = 0;
        let responseCount = 0;
        
        demoTickets.forEach(ticket => {
            if (ticket.messages.length >= 2) {
                const userMessage = ticket.messages.find(msg => msg.isUser);
                const adminResponse = ticket.messages.find(msg => !msg.isUser);
                
                if (userMessage && adminResponse) {
                    const userTime = new Date(userMessage.time);
                    const adminTime = new Date(adminResponse.time);
                    const diffHours = (adminTime - userTime) / (1000 * 60 * 60);
                    
                    totalResponseTime += diffHours;
                    responseCount++;
                }
            }
        });
        
        const avgTime = responseCount > 0 ? Math.round(totalResponseTime / responseCount) : 0;
        avgResponseTime.textContent = `${avgTime}h`;
    }

    // View ticket details
    function viewTicketDetails(ticketId, focusResponse = false) {
        selectedTicket = demoTickets.find(ticket => ticket.id === ticketId);
        
        if (selectedTicket) {
            document.getElementById('detail-ticket-id').textContent = selectedTicket.id;
            detailStatus.value = selectedTicket.status;
            
            document.getElementById('detail-user-id').textContent = selectedTicket.userId;
            document.getElementById('detail-name').textContent = selectedTicket.userName;
            document.getElementById('detail-contact').textContent = selectedTicket.contact;
            
            document.getElementById('detail-subject').textContent = selectedTicket.subject;
            document.getElementById('detail-category').textContent = selectedTicket.category;
            detailPriority.value = selectedTicket.priority;
            
            document.getElementById('detail-date').textContent = formatDateTime(new Date(selectedTicket.submissionDate));
            document.getElementById('detail-updated').textContent = formatDateTime(new Date(selectedTicket.lastUpdated));
            
            detailAssigned.value = selectedTicket.assignedTo || '';
            
            document.getElementById('detail-description').textContent = selectedTicket.description;
            
            // Set related booking info
            if (selectedTicket.bookingId) {
                document.getElementById('detail-booking-id').textContent = selectedTicket.bookingId;
                document.getElementById('detail-room').textContent = selectedTicket.roomInfo;
                relatedBookingRow.classList.remove('hidden');
                noBookingMessage.classList.add('hidden');
                viewBookingBtn.setAttribute('data-id', selectedTicket.bookingId);
            } else {
                relatedBookingRow.classList.add('hidden');
                noBookingMessage.classList.remove('hidden');
            }
            
            // Load message history
            const messageHistory = document.getElementById('message-history');
            messageHistory.innerHTML = '';
            
            selectedTicket.messages.forEach(message => {
                const messageEl = document.createElement('div');
                messageEl.className = `message ${message.isUser ? 'user' : 'admin'}`;
                
                messageEl.innerHTML = `
                    <div class="message-header">
                        <span class="message-sender">${message.sender}</span>
                        <span class="message-time">${formatDateTime(new Date(message.time))}</span>
                    </div>
                    <div class="message-content">${message.content}</div>
                `;
                
                messageHistory.appendChild(messageEl);
            });
            
            // Load internal notes
            internalNotes.value = selectedTicket.internalNotes || '';
            
            // Clear response field
            responseText.value = '';
            
            // Show/hide buttons based on ticket status
            if (selectedTicket.status === 'closed') {
                sendResponseBtn.disabled = true;
                responseText.disabled = true;
                includeTemplate.disabled = true;
                templateSelect.disabled = true;
                closeTicketBtn.textContent = 'Reopen Ticket';
            } else {
                sendResponseBtn.disabled = false;
                responseText.disabled = false;
                includeTemplate.disabled = false;
                templateSelect.disabled = false;
                closeTicketBtn.textContent = selectedTicket.status === 'resolved' ? 'Close Ticket' : 'Mark as Resolved';
            }
            
            // Show the modal
            ticketModal.classList.remove('hidden');
            ticketModal.classList.add('active');
            
            // Scroll to message history
            if (focusResponse) {
                setTimeout(() => {
                    responseText.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    responseText.focus();
                }, 300);
            }
        }
    }

    // Event listeners
    
    // Search button click
    searchBtn.addEventListener('click', function() {
        loadTickets();
    });
    
    // Search input enter key
    searchInput.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
            loadTickets();
        }
    });
    
    // Status filter change
    statusFilter.addEventListener('change', function() {
        loadTickets();
    });
    
    // Priority filter change
    priorityFilter.addEventListener('change', function() {
        loadTickets();
    });
    
    // Date filter change
    dateFilter.addEventListener('change', function() {
        loadTickets();
    });
    
    // Pagination buttons
    prevPageBtn.addEventListener('click', function() {
        if (currentPage > 1) {
            currentPage--;
            loadTickets();
        }
    });
    
    nextPageBtn.addEventListener('click', function() {
        const totalPages = Math.ceil(filteredTickets.length / itemsPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            loadTickets();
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
        ticketModal.classList.remove('active');
        setTimeout(() => {
            ticketModal.classList.add('hidden');
        }, 300);
    });
    
    // OK button in success modal
    okBtn.addEventListener('click', function() {
        successModal.classList.remove('active');
        setTimeout(() => {
            successModal.classList.add('hidden');
            loadTickets(); // Reload the tickets list
            updateStats(); // Update stats
        }, 300);
    });
    
    // Status change
    detailStatus.addEventListener('change', function() {
        if (!selectedTicket) return;
        
        const newStatus = this.value;
        selectedTicket.status = newStatus;
        
        // Update last updated time
        selectedTicket.lastUpdated = new Date().toISOString();
        
        // Show success message briefly
        showSuccessMessage('Ticket Status Updated', `Ticket status has been changed to ${formatStatus(newStatus)}.`);
    });
    
    // Priority change
    detailPriority.addEventListener('change', function() {
        if (!selectedTicket) return;
        
        const newPriority = this.value;
        selectedTicket.priority = newPriority;
        
        // Update last updated time
        selectedTicket.lastUpdated = new Date().toISOString();
        
        // Show success message briefly
        showSuccessMessage('Ticket Priority Updated', `Ticket priority has been changed to ${capitalizeFirst(newPriority)}.`);
    });
    
    // Assignment change
    detailAssigned.addEventListener('change', function() {
        if (!selectedTicket) return;
        
        const newAssignment = this.value;
        selectedTicket.assignedTo = newAssignment;
        
        // Update last updated time
        selectedTicket.lastUpdated = new Date().toISOString();
        
        // Show success message briefly
        const message = newAssignment ? `Ticket assigned to ${newAssignment}.` : 'Ticket is now unassigned.';
        showSuccessMessage('Assignment Updated', message);
    });
    
    // View booking button
    viewBookingBtn.addEventListener('click', function() {
        const bookingId = this.getAttribute('data-id');
        window.location.href = `admin_bookings.html?booking=${bookingId}`;
    });
    
    // Include template checkbox
    includeTemplate.addEventListener('change', function() {
        templateSelect.disabled = !this.checked;
    });
    
    // Template select change
    templateSelect.addEventListener('change', function() {
        if (!includeTemplate.checked) return;
        
        const templateType = this.value;
        let templateText = '';
        
        switch (templateType) {
            case 'greeting':
                templateText = `Dear ${selectedTicket ? selectedTicket.userName : '[Guest Name]'},\n\nThank you for reaching out to our support team. `;
                break;
            case 'acknowledgment':
                templateText = `We have received your inquiry regarding ${selectedTicket ? selectedTicket.subject.toLowerCase() : 'your concern'}. Our team is currently reviewing your request and will respond as soon as possible. `;
                break;
            case 'apology':
                templateText = `We sincerely apologize for the inconvenience this has caused. We understand how frustrating this situation must be, and we want to assure you that we are working diligently to resolve this issue for you. `;
                break;
            case 'closing':
                templateText = `\n\nIf you have any additional questions or concerns, please don't hesitate to contact us.\n\nBest regards,\nHotel Support Team`;
                break;
        }
        
        // Add template to response text
        responseText.value += templateText;
    });
    
    // Send response button
    sendResponseBtn.addEventListener('click', function() {
        if (!selectedTicket) return;
        
        const response = responseText.value.trim();
        if (!response) {
            showMessage('Please enter a response before sending.', 'error');
            return;
        }
        
        // Add response to messages
        const newMessage = {
            sender: 'Admin Support',
            time: new Date().toISOString(),
            content: response,
            isUser: false
        };
        
        selectedTicket.messages.push(newMessage);
        
        // Update ticket status if it's open
        if (selectedTicket.status === 'open') {
            selectedTicket.status = 'in-progress';
            detailStatus.value = 'in-progress';
        }
        
        // Update last updated time
        selectedTicket.lastUpdated = new Date().toISOString();
        
        // Update message history display
        const messageHistory = document.getElementById('message-history');
        const messageEl = document.createElement('div');
        messageEl.className = 'message admin';
        
        messageEl.innerHTML = `
            <div class="message-header">
                <span class="message-sender">Admin Support</span>
                <span class="message-time">${formatDateTime(new Date())}</span>
            </div>
            <div class="message-content">${response}</div>
        `;
        
        messageHistory.appendChild(messageEl);
        
        // Clear response field
        responseText.value = '';
        
        // Show success message
        showSuccessMessage('Response Sent', 'Your response has been sent to the customer.');
        
        // Scroll to bottom of message history
        messageHistory.scrollTop = messageHistory.scrollHeight;
    });
    
    // Save notes button
    saveNotesBtn.addEventListener('click', function() {
        if (!selectedTicket) return;
        
        const notes = internalNotes.value.trim();
        selectedTicket.internalNotes = notes;
        
        // Show brief success indicator
        const button = this;
        button.textContent = 'Saved!';
        button.disabled = true;
        setTimeout(() => {
            button.textContent = 'Save Notes';
            button.disabled = false;
        }, 1500);
    });
    
    // Close ticket button
    closeTicketBtn.addEventListener('click', function() {
        if (!selectedTicket) return;
        
        if (selectedTicket.status === 'closed') {
            // Reopen ticket
            selectedTicket.status = 'open';
            detailStatus.value = 'open';
            
            // Enable response fields
            sendResponseBtn.disabled = false;
            responseText.disabled = false;
            includeTemplate.disabled = false;
            templateSelect.disabled = !includeTemplate.checked;
            
            // Update button text
            this.textContent = 'Mark as Resolved';
            
            // Show success message
            showSuccessMessage('Ticket Reopened', 'The ticket has been reopened and is now active again.');
        } else if (selectedTicket.status === 'resolved') {
            // Close ticket
            selectedTicket.status = 'closed';
            detailStatus.value = 'closed';
            
            // Disable response fields
            sendResponseBtn.disabled = true;
            responseText.disabled = true;
            includeTemplate.disabled = true;
            templateSelect.disabled = true;
            
            // Update button text
            this.textContent = 'Reopen Ticket';
            
            // Show success message
            showSuccessMessage('Ticket Closed', 'The ticket has been closed successfully.');
        } else {
            // Mark as resolved
            selectedTicket.status = 'resolved';
            detailStatus.value = 'resolved';
            
            // Update button text
            this.textContent = 'Close Ticket';
            
            // Show success message
            showSuccessMessage('Ticket Resolved', 'The ticket has been marked as resolved.');
        }
        
        // Update last updated time
        selectedTicket.lastUpdated = new Date().toISOString();
    });
    
    // Show success message
    function showSuccessMessage(title, message) {
        document.getElementById('success-title').textContent = title;
        document.getElementById('success-message').textContent = message;
        
        successModal.classList.remove('hidden');
        successModal.classList.add('active');
        
        // Auto hide after 2 seconds
        setTimeout(() => {
            successModal.classList.remove('active');
            setTimeout(() => {
                successModal.classList.add('hidden');
            }, 300);
        }, 2000);
    }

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
    function formatDate(date) {
        const options = { year: 'numeric', month: 'short', day: 'numeric' };
        return date.toLocaleDateString('en-US', options);
    }
    
    // Format date and time
    function formatDateTime(date) {
        const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
        return date.toLocaleString('en-US', options);
    }
    
    // Capitalize first letter
    function capitalizeFirst(string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }
    
    // Format status for display
    function formatStatus(status) {
        if (status === 'in-progress') return 'In Progress';
        return capitalizeFirst(status);
    }
});