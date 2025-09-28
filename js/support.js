document.addEventListener('DOMContentLoaded', function() {
    // Floating message function for better UX
    function showMessage(message, type = 'success') {
        const messageDiv = document.createElement('div');
        messageDiv.className = `floating-message ${type}`;
        messageDiv.textContent = message;
        
        // Add styles
        messageDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#22c55e' : type === 'error' ? '#ef4444' : '#3b82f6'};
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 10000;
            animation: slideInRight 0.3s ease-out;
            max-width: 400px;
            font-weight: 500;
        `;
        
        document.body.appendChild(messageDiv);
        
        // Remove after 4 seconds
        setTimeout(() => {
            messageDiv.style.animation = 'slideOutRight 0.3s ease-in';
            setTimeout(() => {
                if (messageDiv.parentNode) {
                    messageDiv.parentNode.removeChild(messageDiv);
                }
            }, 300);
        }, 4000);
    }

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
    const supportForm = document.getElementById('support-form');
    const supportSubject = document.getElementById('support-subject');
    const reservationIdGroup = document.getElementById('reservation-id-group');
    const ticketStatusFilter = document.getElementById('ticket-status-filter');
    const ticketsTable = document.getElementById('tickets-table');
    const ticketsList = document.getElementById('tickets-list');
    const noTicketsMessage = document.getElementById('no-tickets-message');
    
    // Modal elements
    const ticketDetailsModal = document.getElementById('ticket-details-modal');
    const closeModalBtn = ticketDetailsModal.querySelector('.close-modal');
    const closeTicketBtn = document.getElementById('close-ticket-btn');
    const reopenTicketBtn = document.getElementById('reopen-ticket-btn');
    const addResponseSection = document.getElementById('add-response-section');
    const sendResponseBtn = document.getElementById('send-response-btn');
    const responseMessage = document.getElementById('response-message');
    
    // Success modal elements
    const successModal = document.getElementById('success-modal');
    const okBtn = document.getElementById('ok-btn');
    const successTicketId = document.getElementById('success-ticket-id');

    // FAQ elements
    const faqItems = document.querySelectorAll('.faq-item');
    
    // Show/hide reservation ID field based on subject selection
    supportSubject.addEventListener('change', function() {
        if (this.value === 'reservation') {
            reservationIdGroup.style.display = 'block';
        } else {
            reservationIdGroup.style.display = 'none';
        }
    });

    // Demo tickets data
    const demoTickets = [
        {
            id: 'TKT123456',
            subject: 'Billing Problem',
            message: 'I was charged twice for my recent stay. Please help resolve this issue.',
            created: '2025-08-15',
            status: 'open',
            responses: []
        },
        {
            id: 'TKT789012',
            subject: 'Room Services',
            message: 'The AC in room 204 was not working properly during my stay from Aug 10-12.',
            created: '2025-08-12',
            status: 'closed',
            responses: [
                {
                    from: 'Support Team',
                    message: 'Thank you for bringing this to our attention. We have notified our maintenance team about this issue, and they will fix it right away. We apologize for the inconvenience caused.',
                    time: '2025-08-12 14:35'
                },
                {
                    from: username,
                    message: 'Thank you for the quick response. I appreciate it.',
                    time: '2025-08-12 15:20'
                },
                {
                    from: 'Support Team',
                    message: 'You\'re welcome! We have fixed the AC issue in room 204. Thank you for your patience and understanding.',
                    time: '2025-08-13 09:10'
                }
            ]
        },
        {
            id: 'TKT345678',
            subject: 'Reservation Issue',
            message: 'I need to extend my stay by two more days. Currently booked under reservation RES567890.',
            created: '2025-08-10',
            status: 'responded',
            reservationId: 'RES567890',
            responses: [
                {
                    from: 'Support Team',
                    message: 'We would be happy to extend your stay. Please confirm if you would like to keep the same room type and rate for the extended days.',
                    time: '2025-08-10 11:45'
                }
            ]
        }
    ];

    // Load tickets
    function loadTickets(status = 'all') {
        let tickets = [...demoTickets];
        
        // Filter tickets based on status
        if (status !== 'all') {
            tickets = tickets.filter(ticket => ticket.status === status);
        }
        
        // Display tickets or show "no tickets" message
        if (tickets.length > 0) {
            ticketsTable.style.display = 'table';
            noTicketsMessage.style.display = 'none';
            
            ticketsList.innerHTML = '';
            tickets.forEach(ticket => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${ticket.id}</td>
                    <td>${ticket.subject}</td>
                    <td>${ticket.created}</td>
                    <td class="status-${ticket.status}">${capitalizeFirst(ticket.status)}</td>
                `;
                row.addEventListener('click', function() {
                    showTicketDetails(ticket);
                });
                ticketsList.appendChild(row);
            });
        } else {
            ticketsTable.style.display = 'none';
            noTicketsMessage.style.display = 'block';
        }
    }

    // Show ticket details in modal
    function showTicketDetails(ticket) {
        document.getElementById('detail-ticket-id').textContent = ticket.id;
        document.getElementById('detail-status').textContent = capitalizeFirst(ticket.status);
        document.getElementById('detail-status').className = `value status-${ticket.status}`;
        document.getElementById('detail-subject').textContent = ticket.subject;
        document.getElementById('detail-created').textContent = ticket.created;
        document.getElementById('detail-message').textContent = ticket.message;
        
        // Show/hide attachment section
        if (ticket.attachment) {
            document.getElementById('attachment-section').classList.remove('hidden');
            const attachmentLink = document.getElementById('detail-attachment').querySelector('a');
            attachmentLink.href = ticket.attachment;
            attachmentLink.textContent = ticket.attachmentName || 'View Attachment';
        } else {
            document.getElementById('attachment-section').classList.add('hidden');
        }
        
        // Load responses
        const responsesList = document.getElementById('responses-list');
        responsesList.innerHTML = '';
        
        if (ticket.responses && ticket.responses.length > 0) {
            document.getElementById('responses-section').classList.remove('hidden');
            
            ticket.responses.forEach(response => {
                const responseItem = document.createElement('div');
                responseItem.className = 'response-item';
                responseItem.innerHTML = `
                    <div class="response-header">
                        <span class="response-from">${response.from}</span>
                        <span class="response-time">${response.time}</span>
                    </div>
                    <div class="response-content">${response.message}</div>
                `;
                responsesList.appendChild(responseItem);
            });
        } else {
            document.getElementById('responses-section').classList.add('hidden');
        }
        
        // Show/hide appropriate buttons based on ticket status
        if (ticket.status === 'closed') {
            closeTicketBtn.classList.add('hidden');
            reopenTicketBtn.classList.remove('hidden');
            addResponseSection.classList.add('hidden');
        } else {
            closeTicketBtn.classList.remove('hidden');
            reopenTicketBtn.classList.add('hidden');
            addResponseSection.classList.remove('hidden');
            responseMessage.value = ''; // Clear any previous message
        }
        
        // Show the modal
        ticketDetailsModal.classList.remove('hidden');
        ticketDetailsModal.classList.add('active');
    }

    // Close modal button click
    closeModalBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        closeTicketModal();
    });

    // Close modal when clicking outside
    ticketDetailsModal.addEventListener('click', function(e) {
        if (e.target === ticketDetailsModal) {
            closeTicketModal();
        }
    });

    // Function to close ticket modal
    function closeTicketModal() {
        ticketDetailsModal.classList.remove('active');
        setTimeout(() => {
            ticketDetailsModal.classList.add('hidden');
        }, 300);
    }

    // Add button loading states for better UX
    function setButtonLoading(button, isLoading) {
        if (isLoading) {
            button.classList.add('loading');
            button.disabled = true;
            button.originalText = button.textContent;
            button.textContent = 'Processing...';
        } else {
            button.classList.remove('loading');
            button.disabled = false;
            if (button.originalText) {
                button.textContent = button.originalText;
            }
        }
    }

    // Close ticket button click
    closeTicketBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        setButtonLoading(closeTicketBtn, true);
        
        setTimeout(() => {
            const ticketId = document.getElementById('detail-ticket-id').textContent;
            const ticket = demoTickets.find(t => t.id === ticketId);
            
            if (ticket) {
                ticket.status = 'closed';
                
                const now = new Date();
                const timeString = formatDateTime(now);
                
                if (!ticket.responses) {
                    ticket.responses = [];
                }
                
                ticket.responses.push({
                    from: 'System',
                    message: 'Ticket closed by user',
                    time: timeString
                });
                
                showMessage('Ticket closed successfully', 'success');
            }
            
            setButtonLoading(closeTicketBtn, false);
            closeTicketModal();
            setTimeout(() => {
                loadTickets(ticketStatusFilter.value);
            }, 300);
        }, 500);
    });

    // Reopen ticket button click
    reopenTicketBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        setButtonLoading(reopenTicketBtn, true);
        
        setTimeout(() => {
            const ticketId = document.getElementById('detail-ticket-id').textContent;
            const ticket = demoTickets.find(t => t.id === ticketId);
            
            if (ticket) {
                ticket.status = 'reopened';
                
                const now = new Date();
                const timeString = formatDateTime(now);
                
                if (!ticket.responses) {
                    ticket.responses = [];
                }
                
                ticket.responses.push({
                    from: 'System',
                    message: 'Ticket reopened by user',
                    time: timeString
                });
                
                closeTicketBtn.classList.remove('hidden');
                reopenTicketBtn.classList.add('hidden');
                addResponseSection.classList.remove('hidden');
                
                document.getElementById('detail-status').textContent = 'Reopened';
                document.getElementById('detail-status').className = 'value status-reopened';
                
                showMessage('Ticket reopened successfully', 'success');
                showTicketDetails(ticket);
            }
            
            setButtonLoading(reopenTicketBtn, false);
        }, 500);
    });

    // Send response button click
    sendResponseBtn.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        
        const msg = responseMessage.value.trim();
        
        if (!msg) {
            showMessage('Please enter a message', 'error');
            return;
        }
        
        const ticketId = document.getElementById('detail-ticket-id').textContent;
        const ticket = demoTickets.find(t => t.id === ticketId);
        
        if (ticket) {
            // Add the response
            const now = new Date();
            const timeString = formatDateTime(now);
            
            if (!ticket.responses) {
                ticket.responses = [];
            }
            
            const newResponse = {
                from: username,
                message: msg,
                time: timeString
            };
            
            ticket.responses.push(newResponse);
            
            // Update ticket status
            if (ticket.status === 'responded') {
                ticket.status = 'open';
            }
            
            // Add the response to the UI
            const responsesList = document.getElementById('responses-list');
            document.getElementById('responses-section').classList.remove('hidden');
            
            const responseItem = document.createElement('div');
            responseItem.className = 'response-item';
            responseItem.innerHTML = `
                <div class="response-header">
                    <span class="response-from">${newResponse.from}</span>
                    <span class="response-time">${newResponse.time}</span>
                </div>
                <div class="response-content">${newResponse.message}</div>
            `;
            responsesList.appendChild(responseItem);
            
            // Clear the input
            responseMessage.value = '';
            
            showMessage('Response sent successfully', 'success');
        }
    });

    // Support form submission
    supportForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const subject = supportSubject.value;
        const message = document.getElementById('support-message').value;
        const reservationId = document.getElementById('reservation-id').value;
        const fileInput = document.getElementById('attachment');
        
        // In a real app, we would upload the file and send data to the server
        // For this demo, we'll create a new ticket object
        
        // Generate a ticket ID
        const ticketId = 'TKT' + Math.floor(Math.random() * 900000 + 100000);
        
        // Create current date
        const now = new Date();
        const createdDate = now.toISOString().split('T')[0];
        
        // Create new ticket
        const newTicket = {
            id: ticketId,
            subject: supportSubject.options[supportSubject.selectedIndex].text,
            message: message,
            created: createdDate,
            status: 'open',
            responses: []
        };
        
        // Add reservation ID if provided
        if (reservationId) {
            newTicket.reservationId = reservationId;
        }
        
        // Add file attachment if provided
        if (fileInput.files.length > 0) {
            const file = fileInput.files[0];
            // In a real app, we would upload the file to a server
            // For this demo, we'll just store the name
            newTicket.attachmentName = file.name;
        }
        
        // Add new ticket to the list
        demoTickets.unshift(newTicket);
        
        // Show success message
        successTicketId.textContent = ticketId;
        successModal.classList.remove('hidden');
        successModal.classList.add('active');
        
        // Reset form
        supportForm.reset();
        reservationIdGroup.style.display = 'none';
    });

    // OK button in success modal
    okBtn.addEventListener('click', function() {
        successModal.classList.remove('active');
        setTimeout(() => {
            successModal.classList.add('hidden');
            
            // Reload tickets with the new ticket
            loadTickets(ticketStatusFilter.value);
        }, 300);
    });

    // Ticket status filter change
    ticketStatusFilter.addEventListener('change', function() {
        loadTickets(this.value);
    });

    // FAQ item click
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        // Initially hide the answers
        answer.style.display = 'none';
        
        question.addEventListener('click', function() {
            // Toggle the answer visibility
            if (answer.style.display === 'none') {
                answer.style.display = 'block';
            } else {
                answer.style.display = 'none';
            }
        });
    });

    // Helper function to capitalize first letter
    function capitalizeFirst(string) {
        return string.charAt(0).toUpperCase() + string.slice(1);
    }
    
    // Format date time
    function formatDateTime(date) {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        
        return `${year}-${month}-${day} ${hours}:${minutes}`;
    }
    
    // Custom selector for finding text content
    Document.prototype.querySelector = Document.prototype.querySelector || function() {
        return this.querySelector.apply(this, arguments);
    };
    
    // Add contains function for text content
    Element.prototype.contains = Element.prototype.contains || function(text) {
        return this.textContent.includes(text);
    };

    // Initial load of tickets
    loadTickets();
});