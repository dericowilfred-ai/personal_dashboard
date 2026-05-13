// Configuration
const userName = "Derick";

function updateGreeting() {
    const hours = new Date().getHours();
    const greetingElement = document.getElementById('greeting');
    let greeting = "";

    if (hours < 12) {
        greeting = "Good Morning";
    } else if (hours < 18) {
        greeting = "Good Afternoon";
    } else {
        greeting = "Good Evening";
    }
    
    greetingElement.textContent = `${greeting}, ${userName}!`;
}

// Search Functionality
const searchInput = document.querySelector('.search-box input');
if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && searchInput.value.trim() !== "") {
            const query = encodeURIComponent(searchInput.value);
            window.location.href = `https://www.google.com/search?q=${query}`;
        }
    });
}

// Initial Run
updateGreeting();