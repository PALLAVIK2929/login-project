document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const showRegister = document.getElementById('showRegister');
    const showLogin = document.getElementById('showLogin');
    const loginSection = document.querySelector('.login-form');
    const registerSection = document.querySelector('.register-form');
    const message = document.getElementById('message');
    const regMessage = document.getElementById('regMessage');

    // Switch between login and register forms
    showRegister.addEventListener('click', function(e) {
        e.preventDefault();
        loginSection.style.display = 'none';
        registerSection.style.display = 'block';
    });

    showLogin.addEventListener('click', function(e) {
        e.preventDefault();
        registerSection.style.display = 'none';
        loginSection.style.display = 'block';
    });

    // Handle login form submission
    loginForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = new FormData(loginForm);
        const data = {
            username: formData.get('username'),
            password: formData.get('password')
        };

        try {
            const response = await fetch('/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();
            
            if (result.success) {
                showMessage(message, 'Login successful! Redirecting...', 'success');
                // Store user data in localStorage
                localStorage.setItem('user', JSON.stringify(result.user));
                // Redirect to dashboard or home page
                setTimeout(() => {
                    window.location.href = '/dashboard';
                }, 2000);
            } else {
                showMessage(message, result.message, 'error');
            }
        } catch (error) {
            showMessage(message, 'An error occurred. Please try again.', 'error');
        }
    });

    // Handle register form submission
    registerForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        const formData = new FormData(registerForm);
        const data = {
            username: formData.get('username'),
            email: formData.get('email'),
            password: formData.get('password')
        };

        try {
            const response = await fetch('/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();
            
            if (result.success) {
                showMessage(regMessage, 'Registration successful! You can now login.', 'success');
                registerForm.reset();
                // Switch to login form after successful registration
                setTimeout(() => {
                    registerSection.style.display = 'none';
                    loginSection.style.display = 'block';
                    message.textContent = 'Registration successful! Please login.';
                    message.className = 'success';
                }, 2000);
            } else {
                showMessage(regMessage, result.message, 'error');
            }
        } catch (error) {
            showMessage(regMessage, 'An error occurred. Please try again.', 'error');
        }
    });

    function showMessage(element, text, type) {
        element.textContent = text;
        element.className = type;
    }
});