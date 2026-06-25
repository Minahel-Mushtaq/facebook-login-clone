// Form aur Login Button dono ko handle karne ke liye script

// 1. Form element ko select kiya
const loginForm = document.getElementById('loginForm');
// 2. Login button ko select kiya (kyun ke aapka button form se bahar tha, isliye is par alag se click event lagayenge)
const loginButton = document.querySelector('.login');

// Jab user Login button par click kare
loginButton.addEventListener('click', function(event) {
    
    // Inputs se email aur password ki values nikalna
    const emailValue = document.getElementById('email').value;
    const passwordValue = document.getElementById('password').value;

    // Check karna ke user ne dono fields fill ki hain ya nahi (Kyunki button form se bahar hai)
    if (emailValue === "" || passwordValue === "") {
        alert("Please fill in all fields.");
        return; // Agar khali hai to aage na barhe
    }

    event.preventDefault(); // Page reload hone se rokne ke liye

    // Testing ke liye alert box me data dikhana
    alert("Login Successful!\n\nEmail: " + emailValue + "\nPassword: " + passwordValue);
    
    // Browser ke Inspect Console me dekhne ke liye
    console.log("Captured Email:", emailValue);
    console.log("Captured Password:", passwordValue);
});