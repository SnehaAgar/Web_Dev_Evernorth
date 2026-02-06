document.getElementById('loginForm').addEventListener('submit', function(event) {

    event.preventDefault();

    document.getElementById('emailError').textContent = '';
    document.getElementById('passwordError').textContent = '';
    document.getElementById('submissionMessage').textContent = '';

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    let valid = true;

    if (!email.includes('@')) {
        document.getElementById('emailError').textContent = 'Email must include an "@" symbol.';
        valid = false;
    }

    if (password.length < 6) {
        document.getElementById('passwordError').textContent = 'Password must be at least 6 characters long.';
        valid = false;
    }
    if (valid) {
        console.log('Form submitted successfully:', { email, password });
        document.getElementById('submissionMessage').textContent = 'Login successful! (Simulated)';

    }
});
