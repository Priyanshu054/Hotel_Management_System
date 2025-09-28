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
    const billingList = document.getElementById('billing-list');
    const noBillsMessage = document.getElementById('no-bills-message');
    const billDetails = document.getElementById('bill-details');
    const payBillBtn = document.getElementById('pay-bill-btn');
    const closeBillBtn = document.getElementById('close-bill-btn');
    const servicesList = document.getElementById('services-list');

    // Demo bills for the user with Indian currency and names
    const demoBills = [
        {
            id: 'INV-12345',
            bookingId: 'RES123456',
            roomType: 'Deluxe Room',
            checkIn: '2025-09-10',
            checkOut: '2025-09-15',
            amount: '₹64,800.00',
            status: 'unpaid',
            details: {
                invoiceNumber: 'INV-12345',
                date: '2025-09-15',
                customerName: 'Rajesh Kumar Sharma',
                userId: userId,
                contact: '+91 98765 43210',
                roomRate: '₹11,250.00',
                nights: '5',
                roomAmount: '₹56,250.00',
                services: [
                    { service: 'Room Service', date: '2025-09-12', amount: '₹1,875.00' },
                    { service: 'Laundry', date: '2025-09-13', amount: '₹1,875.00' }
                ],
                subtotal: '₹60,000.00',
                tax: '₹4,800.00',
                total: '₹64,800.00'
            }
        },
        {
            id: 'INV-12346',
            bookingId: 'RES789012',
            roomType: 'Standard Room',
            checkIn: '2025-08-05',
            checkOut: '2025-08-08',
            amount: '₹24,300.00',
            status: 'paid',
            details: {
                invoiceNumber: 'INV-12346',
                date: '2025-08-08',
                customerName: 'Rajesh Kumar Sharma',
                userId: userId,
                contact: '+91 98765 43210',
                roomRate: '₹7,500.00',
                nights: '3',
                roomAmount: '₹22,500.00',
                services: [],
                subtotal: '₹22,500.00',
                tax: '₹1,800.00',
                total: '₹24,300.00'
            }
        },
        {
            id: 'INV-12347',
            bookingId: 'RES456789',
            roomType: 'Executive Suite',
            checkIn: '2025-07-20',
            checkOut: '2025-07-25',
            amount: '₹1,12,500.00',
            status: 'paid',
            details: {
                invoiceNumber: 'INV-12347',
                date: '2025-07-25',
                customerName: 'Rajesh Kumar Sharma',
                userId: userId,
                contact: '+91 98765 43210',
                roomRate: '₹18,750.00',
                nights: '5',
                roomAmount: '₹93,750.00',
                services: [
                    { service: 'Spa Service', date: '2025-07-22', amount: '₹7,500.00' },
                    { service: 'Business Center', date: '2025-07-23', amount: '₹3,750.00' },
                    { service: 'Airport Transfer', date: '2025-07-25', amount: '₹3,750.00' }
                ],
                subtotal: '₹1,08,750.00',
                tax: '₹3,750.00',
                total: '₹1,12,500.00'
            }
        },
        {
            id: 'INV-12348',
            bookingId: 'RES345678',
            roomType: 'Family Room',
            checkIn: '2025-06-15',
            checkOut: '2025-06-19',
            amount: '₹67,500.00',
            status: 'paid',
            details: {
                invoiceNumber: 'INV-12348',
                date: '2025-06-19',
                customerName: 'Rajesh Kumar Sharma',
                userId: userId,
                contact: '+91 98765 43210',
                roomRate: '₹15,000.00',
                nights: '4',
                roomAmount: '₹60,000.00',
                services: [
                    { service: 'Extra Bed', date: '2025-06-15', amount: '₹3,750.00' },
                    { service: 'Room Service', date: '2025-06-17', amount: '₹1,875.00' }
                ],
                subtotal: '₹65,625.00',
                tax: '₹1,875.00',
                total: '₹67,500.00'
            }
        },
        {
            id: 'INV-12349',
            bookingId: 'RES567890',
            roomType: 'Deluxe Room',
            checkIn: '2025-05-10',
            checkOut: '2025-05-14',
            amount: '₹52,500.00',
            status: 'paid',
            details: {
                invoiceNumber: 'INV-12349',
                date: '2025-05-14',
                customerName: 'Rajesh Kumar Sharma',
                userId: userId,
                contact: '+91 98765 43210',
                roomRate: '₹11,250.00',
                nights: '4',
                roomAmount: '₹45,000.00',
                services: [
                    { service: 'Minibar', date: '2025-05-11', amount: '₹2,250.00' },
                    { service: 'Laundry', date: '2025-05-12', amount: '₹1,875.00' },
                    { service: 'Room Service', date: '2025-05-13', amount: '₹1,875.00' }
                ],
                subtotal: '₹51,000.00',
                tax: '₹1,500.00',
                total: '₹52,500.00'
            }
        }
    ];

    // Load bills data
    function loadBills() {
        if (demoBills.length === 0) {
            noBillsMessage.style.display = 'block';
            document.getElementById('billing-table').style.display = 'none';
        } else {
            noBillsMessage.style.display = 'none';
            document.getElementById('billing-table').style.display = 'table';
            
            billingList.innerHTML = '';
            demoBills.forEach(bill => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${bill.bookingId}</td>
                    <td>${bill.roomType}</td>
                    <td>${bill.checkIn}</td>
                    <td>${bill.checkOut}</td>
                    <td>${bill.amount}</td>
                    <td class="status ${bill.status}">${bill.status === 'paid' ? 'Paid' : 'Unpaid'}</td>
                    <td>${bill.status === 'unpaid' ? '<button class="action-btn view-bill" data-id="' + bill.id + '">View Bill</button>' : '<button class="action-btn view-receipt" data-id="' + bill.id + '">View Receipt</button>'}</td>
                `;
                billingList.appendChild(row);
            });
            
            // Add event listeners to view bill buttons
            document.querySelectorAll('.view-bill, .view-receipt').forEach(button => {
                button.addEventListener('click', function() {
                    const billId = this.getAttribute('data-id');
                    showBillDetails(billId);
                });
            });
        }
    }

    // Show bill details
    function showBillDetails(billId) {
        const bill = demoBills.find(bill => bill.id === billId);
        if (!bill) return;

        // Populate bill details
        document.getElementById('invoice-number').textContent = bill.details.invoiceNumber;
        document.getElementById('bill-booking-id').textContent = bill.bookingId;
        document.getElementById('bill-date').textContent = bill.details.date;
        document.getElementById('bill-customer-name').textContent = bill.details.customerName;
        document.getElementById('bill-user-id').textContent = bill.details.userId;
        document.getElementById('bill-contact').textContent = bill.details.contact;
        document.getElementById('bill-room-type').textContent = bill.roomType;
        document.getElementById('bill-nights').textContent = bill.details.nights;
        document.getElementById('bill-rate').textContent = bill.details.roomRate;
        document.getElementById('bill-room-amount').textContent = bill.details.roomAmount;
        document.getElementById('bill-subtotal').textContent = bill.details.subtotal;
        document.getElementById('bill-tax').textContent = bill.details.tax;
        document.getElementById('bill-total').textContent = bill.details.total;

        // Populate services list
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

        // Show/Hide pay button based on bill status
        if (bill.status === 'unpaid') {
            payBillBtn.style.display = 'inline-block';
            payBillBtn.setAttribute('data-id', billId);
        } else {
            payBillBtn.style.display = 'none';
        }

        // Show bill details
        billDetails.classList.remove('hidden');
        window.scrollTo({ top: billDetails.offsetTop, behavior: 'smooth' });
    }

    // Pay bill button click
    payBillBtn.addEventListener('click', function() {
        const billId = this.getAttribute('data-id');
        if (!billId) return;

        // Redirect to payment page with bill info
        sessionStorage.setItem('currentBill', JSON.stringify(demoBills.find(bill => bill.id === billId)));
        window.location.href = 'payment.html';
    });

    // Close bill button click
    closeBillBtn.addEventListener('click', function() {
        billDetails.classList.add('hidden');
    });

    // Load bills when page loads
    loadBills();
});