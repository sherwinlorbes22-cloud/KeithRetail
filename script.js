const container = document.getElementById('container');
const registerBtn = document.getElementById('register');
const loginBtn = document.getElementById('login');

const signInFormBtn = document.querySelector('.sign-in button');

signInFormBtn.addEventListener('click', (event) => {
    // 1. Prevent the form from submitting/refreshing the page
    event.preventDefault(); 

    // 2. (Optional) Add your login validation here
    // For now, we will just redirect to the dashboard
    window.location.href = "dashboard.html"; 
});

registerBtn.addEventListener('click', () => {
    container.classList.add("active");
});

loginBtn.addEventListener('click', () => {
    container.classList.remove("active");
});