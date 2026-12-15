// 1. Grab HTML elements from the DOM using querySelector
const pageBody = document.querySelector("#page-body");
const themeBtn = document.querySelector("#theme-btn");
const statusText = document.querySelector("#status-text");
const hireBtn = document.querySelector("#hire-btn");

// 2. Listen for clicks on the Dark Mode button
let isDarkMode = false;

themeBtn.addEventListener("click", () => {
    isDarkMode = !isDarkMode; // Flip true <-> false

    // Swap light background for dark background
    pageBody.classList.toggle("bg-slate-50");
    pageBody.classList.toggle("bg-slate-950");

    // Update the button label
    themeBtn.textContent = isDarkMode ? "Light Mode" : "Dark Mode";
});

// 3. Listen for clicks on the Availability button
hireBtn.addEventListener("click", () => {
    statusText.textContent = "Available for Full-Stack Java & React Developer roles!";
    statusText.classList.add("text-emerald-600", "font-semibold");

    hireBtn.textContent = "Status Updated!";
    hireBtn.classList.remove("bg-blue-600", "hover:bg-blue-700");
    hireBtn.classList.add("bg-emerald-600");
});