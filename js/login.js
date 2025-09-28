document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');
    const loginError = document.getElementById('login-error');
    const passwordField = document.getElementById('password');
    const passwordToggle = document.getElementById('password-toggle');
    
    // Password toggle functionality
    passwordToggle.addEventListener('click', function() {
        if (passwordField.type === 'password') {
            passwordField.type = 'text';
            passwordToggle.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg>';
        } else {
            passwordField.type = 'password';
            passwordToggle.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
        }
    });
    
    // Demo accounts for testing with Indian names
    const demoAccounts = {
        customers: {
            'customer01': {
                password: 'Cust@123',
                name: 'Customer'
            },
            'priya456': {
                password: 'Priya@456',
                name: 'Priya Sharma'
            },
            'amit789': {
                password: 'Amit@789',
                name: 'Amit Patel'
            }
        },
        admins: {
            'admin01': {
                password: 'Admin@123',
                name: 'Admin'
            },
            'hotelmanager': {
                password: 'Manager@456',
                name: 'Manager'
            }
        }
    };
    
    // Helper functions for error handling
    function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.style.display = 'block';
        }
    }
    
    function hideError(elementId) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.style.display = 'none';
        }
    }

    // Enhanced toggle animation and feedback
    const customerToggle = document.getElementById('customer-toggle');
    const adminToggle = document.getElementById('admin-toggle');
    const toggleOptions = document.querySelectorAll('.toggle-option');
    
    // Add click feedback for toggle options
    toggleOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Add a subtle scale animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
    
    // Add focus handling for keyboard navigation
    [customerToggle, adminToggle].forEach(radio => {
        radio.addEventListener('focus', function() {
            const label = document.querySelector(`label[for="${this.id}"]`);
            if (label) {
                label.style.outline = '2px solid var(--secondary-color)';
                label.style.outlineOffset = '2px';
            }
        });
        
        radio.addEventListener('blur', function() {
            const label = document.querySelector(`label[for="${this.id}"]`);
            if (label) {
                label.style.outline = 'none';
            }
        });
    });

    // Add input field icon animations
    const inputIcons = document.querySelectorAll('.input-icon');
    const inputFields = document.querySelectorAll('.input-with-icon .form-control');
    
    inputFields.forEach((field, index) => {
        const icon = inputIcons[index];
        
        field.addEventListener('focus', function() {
            if (icon) {
                icon.style.transform = 'scale(1.1)';
                icon.style.color = 'var(--secondary-color)';
            }
        });
        
        field.addEventListener('blur', function() {
            if (icon) {
                icon.style.transform = 'scale(1)';
                icon.style.color = 'var(--text-light)';
            }
        });
    });

    // Form submission
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const userId = document.getElementById('user-id').value;
        const password = document.getElementById('password').value;
        const userType = document.querySelector('input[name="user-type"]:checked').value;

        // Clear previous errors
        hideError('login-error');
        hideError('user-id-error');
        hideError('password-error');

        let hasErrors = false;

        // Basic validation - Show all errors under password field
        let errorMessages = [];
        
        if (userId.length < 5) {
            errorMessages.push('User ID must be at least 5 characters long');
        }

        if (password.length < 6) {
            errorMessages.push('Password must be at least 6 characters long');
        }

        // Check if user exists in demo accounts or registered users
        let authenticated = false;
        let username = '';

        // First check registered users from localStorage
        const registeredUserId = localStorage.getItem('registeredUserId');
        const registeredPassword = localStorage.getItem('registeredPassword');
        const registeredUserName = localStorage.getItem('registeredUserName');
        
        if (userId === registeredUserId && password === registeredPassword) {
            authenticated = true;
            username = registeredUserName || 'Registered User';
        }
        // Then check demo accounts
        else if (userType === 'customer' && demoAccounts.customers[userId]) {
            authenticated = (demoAccounts.customers[userId].password === password);
            username = demoAccounts.customers[userId].name;
        } else if (userType === 'admin' && demoAccounts.admins[userId]) {
            authenticated = (demoAccounts.admins[userId].password === password);
            username = demoAccounts.admins[userId].name;
        }

        if (!authenticated && errorMessages.length === 0) {
            errorMessages.push('Invalid username or password. Please check your credentials and try again.');
        }

        // Show all errors under password field
        if (errorMessages.length > 0) {
            showError('password-error', errorMessages.join('. '));
            return;
        }

        if (authenticated) {
            // Store user information in session storage
            sessionStorage.setItem('isLoggedIn', 'true');
            sessionStorage.setItem('userId', userId);
            sessionStorage.setItem('userType', userType);
            sessionStorage.setItem('username', username);

            // Redirect to appropriate home page
            if (userType === 'customer') {
                window.location.href = 'customer_home.html';
            } else {
                window.location.href = 'admin_home.html';
            }
        }
    });
});