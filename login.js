document.addEventListener('DOMContentLoaded', () => {
    // Find the login form on the page
    const loginForm = document.getElementById('login-form');

    // Make sure the form exists before adding a listener
    if (loginForm) {
        loginForm.addEventListener('submit', function(event) {
            // Prevent the form from actually submitting and reloading the page
            event.preventDefault();

            // --- THE VALIDATION LOGIC ---

            // 1. Get the credentials the user entered into the input boxes
            const enteredUsername = document.getElementById('username').value;
            const enteredPassword = document.getElementById('password').value;

            // 2. Get the correct credentials from our config file
            const correctUsername = siteConfig.loginCredentials.correctUsername;
            const correctPassword = siteConfig.loginCredentials.correctPassword;

            // 3. Compare the entered credentials with the correct ones
            if (enteredUsername === correctUsername && enteredPassword === correctPassword) {
                // SUCCESS: If they match, proceed to the home page
                console.log("Login successful!");
                window.location.href = 'home.html';
            } else {
                // FAILURE: If they don't match, show an error message
                console.log("Login failed: Incorrect username or password.");
                alert("Incorrect username or password. Please try again.");
            }
        });
    }
});