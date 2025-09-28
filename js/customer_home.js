document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    const userType = sessionStorage.getItem('userType');
    const username = sessionStorage.getItem('username');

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

    // Check for checkout notification
    const hasCompletedCheckout = sessionStorage.getItem('completedCheckout');
    if (hasCompletedCheckout === 'true') {
        // Show thank you notification
        showNotification("Thank you for choosing us as your trusted hotel. For more details, contact our customer support.", "success");
        // Remove the flag from session storage
        sessionStorage.removeItem('completedCheckout');
    }

    // Function to show notification
    function showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <p>${message}</p>
            <a href="support.html" class="btn">Contact Support</a>
            <button class="close-btn">&times;</button>
        `;
        document.body.appendChild(notification);

        // Add close functionality
        const closeBtn = notification.querySelector('.close-btn');
        closeBtn.addEventListener('click', function() {
            notification.remove();
        });

        // Auto close after 10 seconds
        setTimeout(() => {
            if (document.body.contains(notification)) {
                notification.remove();
            }
        }, 10000);
    }
});