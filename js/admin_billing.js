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

    // DOM elements
    const searchUserBtn = document.getElementById('search-user-btn');
    const userIdInput = document.getElementById('user-id-input');
    const userInfo = document.getElementById('user-info');
    const userBillsSection = document.getElementById('user-bills-section');
    const userBillsList = document.getElementById('user-bills-list');
    const noBillsMessage = document.getElementById('no-bills-message');
    const generateBillBtn = document.getElementById('generate-bill-btn');
    const generateBillForm = document.getElementById('generate-bill-form');
    const billForm = document.getElementById('bill-form');
    const addServiceBtn = document.getElementById('add-service-btn');
    const servicesContainer = document.getElementById('services-container');
    const cancelBillBtn = document.getElementById('cancel-bill-btn');
    const invoicePreview = document.getElementById('invoice-preview');
    const finalizeInvoiceBtn = document.getElementById('finalize-invoice-btn');
    const editInvoiceBtn = document.getElementById('edit-invoice-btn');

    // Demo users data with Indian names and currency
    const demoUsers = {
        'priya456': {
            name: 'Priya Sharma',
            email: 'priya.sharma@gmail.com',
            contact: '+91 98765 43210',
            bills: [
                {
                    id: 'INV-12347',
                    bookingId: 'RES890123',
                    roomType: 'Executive Suite',
                    checkIn: '2025-09-15',
                    checkOut: '2025-09-20',
                    amount: '₹1,25,000.00',
                    status: 'paid',
                    details: {
                        rate: '₹22,500.00',
                        nights: '5',
                        roomAmount: '₹1,12,500.00',
                        services: [
                            { service: 'Spa Service', date: '2025-09-16', amount: '₹3,750.00' },
                            { service: 'Room Service', date: '2025-09-17', amount: '₹1,875.00' },
                            { service: 'Minibar', date: '2025-09-18', amount: '₹2,250.00' }
                        ],
                        subtotal: '₹1,20,375.00',
                        tax: '₹4,625.00',
                        total: '₹1,25,000.00'
                    }
                }
            ]
        },
        'amit789': {
            name: 'Amit Patel',
            email: 'amit.patel@yahoo.com',
            contact: '+91 87654 32109',
            bills: [
                {
                    id: 'INV-12348',
                    bookingId: 'RES345789',
                    roomType: 'Deluxe Room',
                    checkIn: '2025-11-01',
                    checkOut: '2025-11-05',
                    amount: '₹60,000.00',
                    status: 'unpaid',
                    details: {
                        rate: '₹11,250.00',
                        nights: '4',
                        roomAmount: '₹45,000.00',
                        services: [
                            { service: 'Airport Transfer', date: '2025-11-01', amount: '₹3,750.00' },
                            { service: 'Gym Access', date: '2025-11-02', amount: '₹1,125.00' }
                        ],
                        subtotal: '₹49,875.00',
                        tax: '₹10,125.00',
                        total: '₹60,000.00'
                    }
                },
                {
                    id: 'INV-12349',
                    bookingId: 'RES678901',
                    roomType: 'Family Room',
                    checkIn: '2025-08-05',
                    checkOut: '2025-08-08',
                    amount: '₹48,000.00',
                    status: 'paid',
                    details: {
                        rate: '₹15,000.00',
                        nights: '3',
                        roomAmount: '₹45,000.00',
                        services: [
                            { service: 'Extra Bed', date: '2025-08-05', amount: '₹1,125.00' }
                        ],
                        subtotal: '₹46,125.00',
                        tax: '₹1,875.00',
                        total: '₹48,000.00'
                    }
                }
            ]
        },
        'customer01': {
            name: 'Rajesh Kumar',
            email: 'rajesh.kumar@outlook.com',
            contact: '+91 76543 21098',
            bills: [
                {
                    id: 'INV-12350',
                    bookingId: 'RES901234',
                    roomType: 'Executive Suite',
                    checkIn: '2025-10-10',
                    checkOut: '2025-10-15',
                    amount: '₹1,37,500.00',
                    status: 'paid',
                    details: {
                        rate: '₹22,500.00',
                        nights: '5',
                        roomAmount: '₹1,12,500.00',
                        services: [
                            { service: 'Business Center', date: '2025-10-11', amount: '₹3,750.00' },
                            { service: 'Conference Room', date: '2025-10-12', amount: '₹11,250.00' },
                            { service: 'Premium Breakfast', date: '2025-10-13', amount: '₹3,000.00' }
                        ],
                        subtotal: '₹1,30,500.00',
                        tax: '₹7,000.00',
                        total: '₹1,37,500.00'
                    }
                }
            ]
        }
    };

    // Room rates (in Indian Rupees)
    const roomRates = {
        'Standard Room': 7500,
        'Deluxe Room': 11250,
        'Executive Suite': 18750,
        'Family Room': 15000
    };

    let currentUser = null;
    let serviceCounter = 0;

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
            userBillsSection.classList.remove('hidden');
            
            // Display user bills
            loadUserBills(user.bills);
        } else {
            showMessage('User not found', 'error');
            userInfo.classList.add('hidden');
            userBillsSection.classList.add('hidden');
        }
    });

    // Load user bills
    function loadUserBills(bills) {
        if (bills.length === 0) {
            noBillsMessage.classList.remove('hidden');
            document.getElementById('user-bills-table').classList.add('hidden');
        } else {
            noBillsMessage.classList.add('hidden');
            document.getElementById('user-bills-table').classList.remove('hidden');
            
            userBillsList.innerHTML = '';
            bills.forEach(bill => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${bill.id}</td>
                    <td>${bill.bookingId}</td>
                    <td>${bill.roomType}</td>
                    <td>${bill.checkIn}</td>
                    <td>${bill.checkOut}</td>
                    <td>${bill.amount}</td>
                    <td class="status ${bill.status}">${bill.status === 'paid' ? 'Paid' : 'Unpaid'}</td>
                    <td><button class="action-btn view-invoice" data-id="${bill.id}">View</button></td>
                `;
                userBillsList.appendChild(row);
            });
            
            // Add event listeners to view buttons
            document.querySelectorAll('.view-invoice').forEach(button => {
                button.addEventListener('click', function() {
                    const billId = this.getAttribute('data-id');
                    const bill = currentUser.bills.find(b => b.id === billId);
                    showInvoicePreview(bill);
                });
            });
        }
    }

    // Generate new bill button
    generateBillBtn.addEventListener('click', function() {
        if (!currentUser) return;
        
        userBillsSection.classList.add('hidden');
        generateBillForm.classList.remove('hidden');
        servicesContainer.innerHTML = '';
        serviceCounter = 0;
        
        // Set minimum check-in date
        const checkInDate = document.getElementById('check-in-date');
        const today = new Date();
        const todayString = today.toISOString().split('T')[0];
        checkInDate.setAttribute('min', todayString);
        
        // Reset form
        billForm.reset();
    });

    // Add service button
    addServiceBtn.addEventListener('click', function() {
        addServiceRow();
    });

    // Function to add a service row
    function addServiceRow() {
        serviceCounter++;
        const serviceRow = document.createElement('div');
        serviceRow.className = 'service-item';
        serviceRow.innerHTML = `
            <div class="form-group">
                <label for="service-name-${serviceCounter}">Service Name</label>
                <input type="text" id="service-name-${serviceCounter}" class="form-control service-name" required>
            </div>
            <div class="form-group">
                <label for="service-date-${serviceCounter}">Date</label>
                <input type="date" id="service-date-${serviceCounter}" class="form-control service-date" required>
            </div>
            <div class="form-group">
                <label for="service-amount-${serviceCounter}">Amount (₹)</label>
                <input type="number" id="service-amount-${serviceCounter}" class="form-control service-amount" step="0.01" min="0" required>
            </div>
            <button type="button" class="remove-service" data-id="${serviceCounter}">×</button>
        `;
        servicesContainer.appendChild(serviceRow);
        
        // Add event listener to remove button
        serviceRow.querySelector('.remove-service').addEventListener('click', function() {
            serviceRow.remove();
        });
    }

    // Cancel bill button
    cancelBillBtn.addEventListener('click', function() {
        generateBillForm.classList.add('hidden');
        userBillsSection.classList.remove('hidden');
    });

    // Form submit - Generate invoice
    billForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const bookingId = document.getElementById('booking-id').value;
        const roomType = document.getElementById('room-type').value;
        const checkInDate = document.getElementById('check-in-date').value;
        const checkOutDate = document.getElementById('check-out-date').value;
        
        // Calculate number of nights
        const startDate = new Date(checkInDate);
        const endDate = new Date(checkOutDate);
        const nights = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));
        
        if (nights <= 0) {
            showMessage('Check-out date must be after check-in date', 'error');
            return;
        }
        
        // Calculate room amount
        const roomRate = roomRates[roomType];
        const roomAmount = roomRate * nights;
        
        // Get services
        const services = [];
        document.querySelectorAll('.service-item').forEach(item => {
            const nameInput = item.querySelector('.service-name');
            const dateInput = item.querySelector('.service-date');
            const amountInput = item.querySelector('.service-amount');
            
            if (nameInput.value && dateInput.value && amountInput.value) {
                services.push({
                    service: nameInput.value,
                    date: dateInput.value,
                    amount: `₹${parseFloat(amountInput.value).toFixed(2)}`
                });
            }
        });
        
        // Calculate subtotal and total
        let subtotal = roomAmount;
        services.forEach(service => {
            subtotal += parseFloat(service.amount.replace('₹', '').replace(',', ''));
        });
        
        const tax = subtotal * 0.08;
        const total = subtotal + tax;
        
        // Generate invoice number
        const invoiceNumber = 'INV-' + Math.floor(100000 + Math.random() * 900000);
        
        // Create bill object
        const newBill = {
            id: invoiceNumber,
            bookingId: bookingId,
            roomType: roomType,
            checkIn: checkInDate,
            checkOut: checkOutDate,
            amount: `₹${total.toLocaleString('en-IN')}.00`,
            status: 'unpaid',
            details: {
                rate: `₹${roomRate.toLocaleString('en-IN')}.00`,
                nights: nights.toString(),
                roomAmount: `₹${roomAmount.toLocaleString('en-IN')}.00`,
                services: services,
                subtotal: `₹${subtotal.toLocaleString('en-IN')}.00`,
                tax: `₹${tax.toLocaleString('en-IN')}.00`,
                total: `₹${total.toLocaleString('en-IN')}.00`
            }
        };
        
        // Show invoice preview
        showInvoicePreview(newBill, true);
    });

    // Show invoice preview
    function showInvoicePreview(bill, isNew = false) {
        document.getElementById('preview-invoice-number').textContent = bill.id;
        document.getElementById('preview-booking-id').textContent = bill.bookingId;
        document.getElementById('preview-date').textContent = new Date().toLocaleDateString();
        document.getElementById('preview-customer-name').textContent = currentUser.name;
        document.getElementById('preview-user-id').textContent = currentUser.id;
        document.getElementById('preview-contact').textContent = currentUser.contact;
        document.getElementById('preview-room-type').textContent = bill.roomType;
        document.getElementById('preview-nights').textContent = bill.details.nights;
        document.getElementById('preview-rate').textContent = bill.details.rate;
        document.getElementById('preview-room-amount').textContent = bill.details.roomAmount;
        document.getElementById('preview-subtotal').textContent = bill.details.subtotal;
        document.getElementById('preview-tax').textContent = bill.details.tax;
        document.getElementById('preview-total').textContent = bill.details.total;
        
        // Populate services list
        const servicesList = document.getElementById('preview-services-list');
        servicesList.innerHTML = '';
        
        if (bill.details.services.length === 0) {
            const row = document.createElement('tr');
            row.innerHTML = '<td colspan="3" style="text-align: center;">No additional services</td>';
            servicesList.appendChild(row);
        } else {
            bill.details.services.forEach(service => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${service.service}</td>
                    <td>${service.date}</td>
                    <td>${service.amount}</td>
                `;
                servicesList.appendChild(row);
            });
        }
        
        // Set button attribute for finalization
        finalizeInvoiceBtn.setAttribute('data-new', isNew ? 'true' : 'false');
        finalizeInvoiceBtn.setAttribute('data-id', bill.id);
        
        // Show invoice preview
        generateBillForm.classList.add('hidden');
        userBillsSection.classList.add('hidden');
        invoicePreview.classList.remove('hidden');
    }

    // Edit invoice button
    editInvoiceBtn.addEventListener('click', function() {
        if (finalizeInvoiceBtn.getAttribute('data-new') === 'true') {
            generateBillForm.classList.remove('hidden');
        } else {
            userBillsSection.classList.remove('hidden');
        }
        
        invoicePreview.classList.add('hidden');
    });

    // Finalize invoice button
    finalizeInvoiceBtn.addEventListener('click', function() {
        const isNew = this.getAttribute('data-new') === 'true';
        const billId = this.getAttribute('data-id');
        
        if (isNew) {
            // Create a new bill object from the preview
            const newBill = {
                id: document.getElementById('preview-invoice-number').textContent,
                bookingId: document.getElementById('preview-booking-id').textContent,
                roomType: document.getElementById('preview-room-type').textContent,
                checkIn: document.getElementById('check-in-date').value,
                checkOut: document.getElementById('check-out-date').value,
                amount: document.getElementById('preview-total').textContent,
                status: 'unpaid',
                details: {
                    rate: document.getElementById('preview-rate').textContent,
                    nights: document.getElementById('preview-nights').textContent,
                    roomAmount: document.getElementById('preview-room-amount').textContent,
                    services: [], // Would need to extract from preview
                    subtotal: document.getElementById('preview-subtotal').textContent,
                    tax: document.getElementById('preview-tax').textContent,
                    total: document.getElementById('preview-total').textContent
                }
            };
            
            // Add bill to user's bills
            if (!currentUser.bills) {
                currentUser.bills = [];
            }
            currentUser.bills.push(newBill);
            demoUsers[currentUser.id].bills = currentUser.bills;
            
            showMessage('Invoice generated successfully!', 'success');
        } else {
            // For existing bills, we could implement status changes here
            showMessage('Invoice updated successfully!', 'success');
        }
        
        // Go back to bills list
        invoicePreview.classList.add('hidden');
        userBillsSection.classList.remove('hidden');
        
        // Reload bills list
        loadUserBills(currentUser.bills);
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