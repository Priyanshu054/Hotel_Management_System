document.addEventListener('DOMContentLoaded', function() {
    const registrationForm = document.getElementById('registration-form');
    const passwordField = document.getElementById('password');
    const confirmPasswordField = document.getElementById('confirm-password');
    const passwordMatchMessage = document.getElementById('password-match-message');
    // const registrationSuccess = document.getElementById('registration-success');
    const mobileField = document.getElementById('mobile');
    
    // Password toggle functionality
    const passwordToggle = document.getElementById('password-toggle');
    const confirmPasswordToggle = document.getElementById('confirm-password-toggle');
    
    passwordToggle.addEventListener('click', function() {
        togglePasswordVisibility(passwordField, passwordToggle);
    });
    
    confirmPasswordToggle.addEventListener('click', function() {
        togglePasswordVisibility(confirmPasswordField, confirmPasswordToggle);
    });
    
    function togglePasswordVisibility(field, toggle) {
        if (field.type === 'password') {
            field.type = 'text';
            toggle.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg>';
        } else {
            field.type = 'password';
            toggle.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
            </svg>`;
        }
    }
    
    // Mobile number validation for Indian numbers (10 digits only)
    mobileField.addEventListener('input', function() {
        let mobile = this.value;
        const mobileError = document.getElementById('mobile-error');
        
        // Remove any non-digit characters
        mobile = mobile.replace(/\D/g, '');
        
        // Limit to 10 digits
        if (mobile.length > 10) {
            mobile = mobile.slice(0, 10);
        }
        
        // Update the input value
        this.value = mobile;
        
        if (mobile.length > 0) {
            // Check if it matches the pattern for Indian mobile numbers (starts with 6-9, total 10 digits)
            if (!/^[6-9][0-9]{9}$/.test(mobile)) {
                if (mobile.length < 10) {
                    showError('mobile-error', 'Mobile number must be 10 digits');
                } else if (!/^[6-9]/.test(mobile)) {
                    showError('mobile-error', 'Mobile number must start with 6, 7, 8, or 9');
                } else {
                    showError('mobile-error', 'Please enter a valid 10-digit mobile number');
                }
                return;
            }
        }
        hideError('mobile-error');
    });

    // Full name validation (alphabets only)
    const userNameField = document.getElementById('user-name');
    userNameField.addEventListener('input', function() {
        const userName = this.value;
        const userNameError = document.getElementById('user-name-error');
        
        if (userName.length > 0) {
            // Check if name contains only alphabets and spaces
            if (!/^[a-zA-Z\s]+$/.test(userName)) {
                showError('user-name-error', 'Name must contain only alphabets and spaces');
                return;
            }
            
            // Check minimum length
            if (userName.trim().length < 2) {
                showError('user-name-error', 'Name must be at least 2 characters long');
                return;
            }
            
            // Check for consecutive spaces or starting/ending with space
            if (/^\s|\s$|\s{2,}/.test(userName)) {
                showError('user-name-error', 'Name cannot start/end with space or have consecutive spaces');
                return;
            }
        }
        hideError('user-name-error');
    });

    // Email validation
    const emailField = document.getElementById('email');
    emailField.addEventListener('input', function() {
        const email = this.value;
        const emailError = document.getElementById('email-error');
        
        if (email.length > 0) {
            // Basic email format validation
            const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            if (!emailPattern.test(email)) {
                showError('email-error', 'Please enter a valid email address');
                return;
            }
            
            // Check for common typos
            if (email.includes('..') || email.includes('@@') || email.startsWith('.') || email.endsWith('.')) {
                showError('email-error', 'Email format is invalid');
                return;
            }
        }
        hideError('email-error');
    });

    // User ID validation (alphanumeric, no spaces or symbols)
    const userIdField = document.getElementById('user-id');
    userIdField.addEventListener('input', function() {
        const userId = this.value;
        const userIdError = document.getElementById('user-id-error');
        
        if (userId.length > 0) {
            // Check if User ID contains only alphanumeric characters (no spaces or symbols)
            if (!/^[a-zA-Z0-9]+$/.test(userId)) {
                showError('user-id-error', 'User ID must contain only letters and numbers (no spaces or symbols)');
                return;
            }
            
            // Check minimum length
            if (userId.length < 5) {
                showError('user-id-error', 'User ID must be at least 5 characters long');
                return;
            }
            
            // Check if User ID is already taken by demo accounts
            const demoCustomers = ['customer01', 'priya456', 'amit789'];
            const demoAdmins = ['admin01', 'hotelmanager'];
            const registeredUserId = localStorage.getItem('registeredUserId');
            
            if (demoCustomers.includes(userId) || demoAdmins.includes(userId)) {
                showError('user-id-error', 'This User ID is already taken by a demo account. Please choose a different one.');
                return;
            } else if (registeredUserId && userId === registeredUserId) {
                showError('user-id-error', 'This User ID is already registered. Please choose a different one.');
                return;
            }
        }
        hideError('user-id-error');
    });

    // Password match validation
    confirmPasswordField.addEventListener('input', function() {
        const password = passwordField.value;
        const confirmPassword = confirmPasswordField.value;

        if (confirmPassword.length > 0) {
            if (password === confirmPassword) {
                passwordMatchMessage.textContent = '✓ Passwords match';
                passwordMatchMessage.style.color = '#22c55e';
                hideError('confirm-password-error');
            } else {
                passwordMatchMessage.textContent = '✗ Passwords do not match';
                passwordMatchMessage.style.color = '#ef4444';
            }
        } else {
            passwordMatchMessage.textContent = '';
        }
    });

    // Password complexity validation
    passwordField.addEventListener('input', function() {
        const password = passwordField.value;
        const hasUpperCase = /[A-Z]/.test(password);
        const hasLowerCase = /[a-z]/.test(password);
        const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

        if (password.length > 0) {
            if (hasUpperCase && hasLowerCase && hasSpecialChar && password.length >= 8) {
                hideError('password-error');
                passwordField.setCustomValidity('');
            } else {
                showError('password-error', 'Password must contain at least one uppercase letter, one lowercase letter, one special character, and be at least 8 characters long');
                passwordField.setCustomValidity('Invalid password');
            }
        } else {
            hideError('password-error');
        }
    });
    
    // Add input field icon animations
    const inputIcons = document.querySelectorAll('.input-icon');
    const inputFields = document.querySelectorAll('.input-with-icon .form-control');
    
    inputFields.forEach((field, index) => {
        const icon = inputIcons[index];
        
        if (icon) {
            field.addEventListener('focus', function() {
                icon.style.transform = 'scale(1.1)';
                icon.style.color = 'var(--secondary-color)';
            });
            
            field.addEventListener('blur', function() {
                icon.style.transform = 'scale(1)';
                icon.style.color = 'var(--text-light)';
            });
        }
    });

    // Helper functions for error handling
    function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.textContent = message;
            errorElement.classList.add('show');
        }
    }
    
    function hideError(elementId) {
        const errorElement = document.getElementById(elementId);
        if (errorElement) {
            errorElement.classList.remove('show');
        }
    }
    
// Show success state
    function showSuccessState(userId, password, userName) {
        // Store credentials and user info in localStorage for login
        localStorage.setItem('registeredUserId', userId);
        localStorage.setItem('registeredPassword', password);
        localStorage.setItem('registeredUserName', userName);
        
        // Update the success state with the user ID
        document.getElementById('generated-user-id').textContent = userId;
        
        // Hide the form container and show success state
        document.getElementById('registration-form-container').style.display = 'none';
        document.getElementById('registration-success-state').style.display = 'flex';
    }

    // Form submission
    registrationForm.addEventListener('submit', function(event) {
        event.preventDefault();

        const password = passwordField.value;
        const confirmPassword = confirmPasswordField.value;
        const mobile = mobileField.value;
        const userId = document.getElementById('user-id').value; // Get user ID early for validation

        // Clear all previous errors
        hideError('password-error');
        hideError('confirm-password-error');
        hideError('mobile-error');
        hideError('user-id-error');

        let hasErrors = false;

        // Check if User ID is already taken by demo accounts
        const demoCustomers = ['customer01', 'priya456', 'amit789'];
        const demoAdmins = ['admin01', 'hotelmanager'];
        const registeredUserId = localStorage.getItem('registeredUserId');
        
        if (demoCustomers.includes(userId) || demoAdmins.includes(userId)) {
            showError('user-id-error', 'This User ID is already taken by a demo account. Please choose a different one.');
            hasErrors = true;
        } else if (registeredUserId && userId === registeredUserId) {
            showError('user-id-error', 'This User ID is already registered. Please choose a different one.');
            hasErrors = true;
        }

        // Validate password match
        if (password !== confirmPassword) {
            showError('confirm-password-error', 'Passwords do not match');
            hasErrors = true;
        }

        // Validate password complexity
        const hasUpperCase = /[A-Z]/.test(password);
        const hasLowerCase = /[a-z]/.test(password);
        const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

        if (!(hasUpperCase && hasLowerCase && hasSpecialChar && password.length >= 8)) {
            showError('password-error', 'Password must contain at least one uppercase letter, one lowercase letter, one special character, and be at least 8 characters long');
            hasErrors = true;
        }

        // Validate mobile number (10 digits starting with 6-9)
        if (!/^[6-9][0-9]{9}$/.test(mobile)) {
            showError('mobile-error', 'Please enter a valid 10-digit mobile number starting with 6-9');
            hasErrors = true;
        }

        if (hasErrors) {
            return;
        }

        // Get form data
        const customerName = document.getElementById('user-name').value;
        const email = document.getElementById('email').value;
        const mobileNumber = '+91' + document.getElementById('mobile').value; // Add +91 prefix when storing
        const address = document.getElementById('address').value;
        // userId already declared at the top of function

        // In a real application, this would be an AJAX request to the server
        // For this example, we'll simulate a successful registration

        // Show success state and store credentials with user name
        showSuccessState(userId, password, customerName);

        // Reset the form
        registrationForm.reset();
        passwordMatchMessage.textContent = '';
    });
});