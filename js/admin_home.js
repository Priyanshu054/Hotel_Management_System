document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    const userType = sessionStorage.getItem('userType');
    const username = sessionStorage.getItem('username');

    // If not logged in or not an admin, redirect to login page
    if (!isLoggedIn || userType !== 'admin') {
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

    // In a real application, these values would come from a server/database
    // For demonstration, we're using static data
    updateDashboardStats();

    function updateDashboardStats() {
        // Simulate fetching real-time data
        // In a real system, this would be an AJAX call to your backend
        const stats = {
            totalRooms: 50,
            occupied: Math.floor(Math.random() * 30) + 20, // Random number between 20-50
            reservationsToday: Math.floor(Math.random() * 10) + 1 // Random number between 1-10
        };

        // Calculate available rooms
        stats.available = stats.totalRooms - stats.occupied;

        // Update the DOM
        document.querySelector('.summary-card:nth-child(1) .stat').textContent = stats.totalRooms;
        document.querySelector('.summary-card:nth-child(2) .stat').textContent = stats.occupied;
        document.querySelector('.summary-card:nth-child(3) .stat').textContent = stats.available;
        document.querySelector('.summary-card:nth-child(4) .stat').textContent = stats.reservationsToday;
    }

    // Update stats every 30 seconds to simulate real-time updates
    setInterval(updateDashboardStats, 30000);
});