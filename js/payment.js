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

    // If not logged in or not a customer, redirect to login page
    if (!isLoggedIn || userType !== 'customer') {
        window.location.href = 'login.html';
        return;
    }

    // Get bill information from session storage
    const currentBill = JSON.parse(sessionStorage.getItem('currentBill'));
    if (!currentBill) {
        window.location.href = 'billing.html';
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

    // Payment steps elements
    const paymentStep1 = document.getElementById('payment-step-1');
    const paymentStep2 = document.getElementById('payment-step-2');
    const paymentSuccess = document.getElementById('payment-success');
    
    // Step 1 elements
    const billAmount = document.getElementById('bill-amount');
    const payNowBtn = document.getElementById('pay-now-btn');
    
    // Step 2 elements
    const cardDetailsForm = document.getElementById('card-details-form');
    const cardNumber = document.getElementById('card-number');
    const cardHolder = document.getElementById('card-holder');
    const expiryDate = document.getElementById('expiry-date');
    const cvv = document.getElementById('cvv');
    const backToPaymentBtn = document.getElementById('back-to-payment-btn');
    
    // Success step elements
    const transactionId = document.getElementById('transaction-id');
    const amountPaid = document.getElementById('amount-paid');
    const paymentDate = document.getElementById('payment-date');
    const paymentMethod = document.getElementById('payment-method');
    const invoiceContainer = document.getElementById('invoice-container');
    const downloadInvoiceBtn = document.getElementById('download-invoice-btn');

    // Set bill amount
    billAmount.textContent = currentBill.amount;

    // Pay now button click
    payNowBtn.addEventListener('click', function() {
        paymentStep1.classList.add('hidden');
        paymentStep2.classList.remove('hidden');
    });

    // Back button click
    backToPaymentBtn.addEventListener('click', function() {
        paymentStep2.classList.add('hidden');
        paymentStep1.classList.remove('hidden');
    });

    // Format card number with spaces
    cardNumber.addEventListener('input', function(e) {
        // Remove non-digit characters
        let value = e.target.value.replace(/\D/g, '');
        
        // Add spaces every 4 digits
        if (value.length > 0) {
            value = value.match(new RegExp('.{1,4}', 'g')).join(' ');
        }
        
        e.target.value = value;
    });

    // Format expiry date
    expiryDate.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length > 2) {
            value = value.substring(0, 2) + '/' + value.substring(2, 4);
        }
        
        e.target.value = value;
    });

    // Card details form submission
    cardDetailsForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Validate card number (should be 16 digits)
        const cardNumberValue = cardNumber.value.replace(/\s/g, '');
        if (cardNumberValue.length !== 16) {
            showMessage('Please enter a valid 16-digit card number', 'error');
            return;
        }
        
        // Validate card holder name (minimum 10 characters)
        if (cardHolder.value.trim().length < 10) {
            showMessage('Card holder name should be at least 10 characters', 'error');
            return;
        }
        
        // Validate expiry date format
        const expiryPattern = /^(0[1-9]|1[0-2])\/([0-9]{2})$/;
        if (!expiryPattern.test(expiryDate.value)) {
            showMessage('Please enter a valid expiry date in MM/YY format', 'error');
            return;
        }
        
        // Validate CVV (3-4 digits)
        if (cvv.value.length < 3 || cvv.value.length > 4) {
            showMessage('Please enter a valid 3 or 4 digit CVV', 'error');
            return;
        }
        
        // Process payment (in a real app, this would be an API call)
        processPayment();
    });

    // Process payment function
    function processPayment() {
        // Simulate payment processing
        setTimeout(() => {
            // Generate transaction ID
            const txnId = 'TXN' + Math.floor(100000000 + Math.random() * 900000000);
            
            // Get payment mode
            const paymentMode = document.querySelector('input[name="payment-mode"]:checked').value;
            const cardType = paymentMode === 'credit' ? 'Credit Card' : 'Debit Card';
            
            // Get last 4 digits of card
            const lastFourDigits = cardNumber.value.replace(/\s/g, '').slice(-4);
            
            // Set success information
            transactionId.textContent = txnId;
            amountPaid.textContent = currentBill.amount;
            paymentDate.textContent = new Date().toLocaleString('en-US', { 
                year: 'numeric', 
                month: 'short', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
            paymentMethod.textContent = `${cardType} (ending in ${lastFourDigits})`;
            
            // Generate invoice HTML
            generateInvoiceHTML();
            
            // Show success step
            paymentStep2.classList.add('hidden');
            paymentSuccess.classList.remove('hidden');
            
            // Mark bill as paid in session storage
            markBillAsPaid();
            
            // Set checkout completion flag for notification
            sessionStorage.setItem('completedCheckout', 'true');
            
            // Show success message
            showMessage('Payment processed successfully!', 'success');
        }, 1500);
    }

    // Generate invoice HTML
    function generateInvoiceHTML() {
        const invoiceHTML = `
            <div class="invoice-header">
                <div class="invoice-logo">Luxury Hotel Mumbai</div>
                <div class="invoice-info">
                    <p><strong>Invoice #:</strong> ${currentBill.details.invoiceNumber}</p>
                    <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
                    <p><strong>Booking ID:</strong> ${currentBill.bookingId}</p>
                </div>
            </div>
            
            <div class="invoice-billing">
                <div class="billed-to">
                    <h4>Billed To:</h4>
                    <p>${currentBill.details.customerName}</p>
                    <p>User ID: ${currentBill.details.userId}</p>
                    <p>${currentBill.details.contact}</p>
                </div>
                <div class="payment-info">
                    <h4>Payment Information:</h4>
                    <p><strong>Transaction ID:</strong> ${transactionId.textContent}</p>
                    <p><strong>Payment Method:</strong> ${paymentMethod.textContent}</p>
                    <p><strong>Date:</strong> ${paymentDate.textContent}</p>
                </div>
            </div>
            
            <table class="invoice-table">
                <thead>
                    <tr>
                        <th>Description</th>
                        <th>Details</th>
                        <th>Amount</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>${currentBill.roomType}</td>
                        <td>${currentBill.details.nights} nights @ ${currentBill.details.roomRate}/night</td>
                        <td>${currentBill.details.roomAmount}</td>
                    </tr>
                    ${currentBill.details.services.map(service => `
                        <tr>
                            <td>${service.service}</td>
                            <td>${service.date}</td>
                            <td>${service.amount}</td>
                        </tr>
                    `).join('')}
                </tbody>
                <tfoot>
                    <tr>
                        <td colspan="2">Subtotal</td>
                        <td>${currentBill.details.subtotal}</td>
                    </tr>
                    <tr>
                        <td colspan="2">Tax (8%)</td>
                        <td>${currentBill.details.tax}</td>
                    </tr>
                    <tr class="total-row">
                        <td colspan="2">Total</td>
                        <td>${currentBill.details.total}</td>
                    </tr>
                </tfoot>
            </table>
            
            <div class="invoice-footer">
                <p>Thank you for choosing Luxury Hotel Mumbai!</p>
            </div>
        `;
        
        // Add invoice styling
        const invoiceStyle = `
            <style>
                .invoice-header {
                    display: flex;
                    justify-content: space-between;
                    border-bottom: 1px solid #ddd;
                    padding-bottom: 20px;
                    margin-bottom: 20px;
                }
                
                .invoice-logo {
                    font-size: 24px;
                    font-weight: bold;
                    color: #3b82f6;
                }
                
                .invoice-billing {
                    display: flex;
                    justify-content: space-between;
                    margin-bottom: 20px;
                }
                
                .invoice-billing h4 {
                    color: #3b82f6;
                    margin-bottom: 10px;
                }
                
                .invoice-table {
                    width: 100%;
                    border-collapse: collapse;
                }
                
                .invoice-table th, .invoice-table td {
                    padding: 8px;
                    border-bottom: 1px solid #ddd;
                    text-align: left;
                }
                
                .invoice-table th {
                    background-color: #f0f0f0;
                }
                
                .total-row {
                    font-weight: bold;
                    font-size: 1.1em;
                }
                
                .invoice-footer {
                    margin-top: 20px;
                    text-align: center;
                    color: #777;
                }
            </style>
        `;
        
        // Set invoice HTML
        invoiceContainer.innerHTML = invoiceStyle + invoiceHTML;
    }

    // Mark bill as paid in session storage
    function markBillAsPaid() {
        // In a real app, this would be an API call to update the database
        // For this demo, we'll update the bill in session storage
        currentBill.status = 'paid';
        
        // Remove the current bill from session storage
        sessionStorage.removeItem('currentBill');
    }

    // Download invoice (simulate)
    downloadInvoiceBtn.addEventListener('click', function() {
        showMessage('Invoice download functionality would be implemented here. In a real application, this would generate a PDF file.', 'info');
    });
});