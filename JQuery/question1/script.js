
// 1. Get HTML elements
let greeting = document.getElementById("greeting");
let welcome = document.getElementById("welcome");

let changeBtn = document.getElementById("changeBtn");
let toggleBtn = document.getElementById("toggleBtn");

// 2. Display greeting based on time
let hour = new Date().getHours();

if (hour < 12) {
    greeting.innerText = "Good Morning!";
}
else if (hour < 17) {
    greeting.innerText = "Good Afternoon!";
}
else {
    greeting.innerText = "Good Evening!";
}

// 3. Change greeting to motivational quote
changeBtn.addEventListener("click", function() {
    greeting.innerText = "Believe in yourself! You can do it!";
});

// 4. Toggle welcome message visibility
toggleBtn.addEventListener("click", function() {

    if (welcome.style.display === "none") {
        welcome.style.display = "block";
        toggleBtn.innerText = "Hide Welcome Message";
    }
    else {
        welcome.style.display = "none";
        toggleBtn.innerText = "Show Welcome Message";
    }

});

// 5. Show alert when greeting is clicked
greeting.addEventListener("click", function() {
    alert("Welcome to our website!");
});
