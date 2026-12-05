
// ==================================
// 1. DARK MODE
// ==================================

const themeToggle = document.getElementById("themeToggle");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-mode");
    themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", function () {

    document.body.classList.toggle("dark-mode");

    const isDark = document.body.classList.contains("dark-mode");

    if (isDark) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀️";
        showNotification("Dark mode activated!");
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙";
        showNotification("Light mode activated!");
    }

});


// ==================================
// 2. NOTIFICATION SYSTEM
// ==================================

const notification = document.getElementById("notification");

let notificationTimer;

function showNotification(message, type = "success") {

    notification.textContent = message;

    notification.classList.remove("error", "show");

    if (type === "error") {
        notification.classList.add("error");
    }

    notification.classList.add("show");

    clearTimeout(notificationTimer);

    notificationTimer = setTimeout(function () {
        notification.classList.remove("show");
    }, 3000);

}


// ==================================
// 3. SEARCH BAR
// ==================================

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const searchResults = document.getElementById("searchResults");

// Searchable website sections
const searchableItems = [
    {
        name: "Home",
        keywords: "welcome technology innovation community",
        link: "#home"
    },
    {
        name: "About Us",
        keywords: "mission vision values about community",
        link: "#about"
    },
    {
        name: "Web Development",
        keywords: "website html css javascript development",
        link: "#projects"
    },
    {
        name: "Mobile Applications",
        keywords: "mobile apps smartphone applications",
        link: "#projects"
    },
    {
        name: "Artificial Intelligence",
        keywords: "AI intelligent technology artificial intelligence",
        link: "#projects"
    },
    {
        name: "Our Team",
        keywords: "team leader software engineer designer members",
        link: "#team"
    },
    {
        name: "Contact Us",
        keywords: "contact email message communication",
        link: "#contact"
    }
];

function performSearch() {

    const query = searchInput.value.trim().toLowerCase();

    searchResults.innerHTML = "";

    if (query === "") {
        showNotification("Please enter something to search.", "error");
        return;
    }

    const results = searchableItems.filter(function (item) {

        return (
            item.name.toLowerCase().includes(query) ||
            item.keywords.toLowerCase().includes(query)
        );

    });

    if (results.length > 0) {

        results.forEach(function (item) {

            const link = document.createElement("a");

            link.href = item.link;
            link.className = "search-result";
            link.textContent = "🔎 " + item.name;

            searchResults.appendChild(link);

        });

        showNotification(results.length + " result(s) found!");

    } else {

        searchResults.textContent = "No results found. Try another keyword.";

        showNotification("No matching results found.", "error");

    }

}

searchBtn.addEventListener("click", performSearch);

searchInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        performSearch();
    }

});


// ==================================
// 4. CONTACT FORM
// ==================================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !subject || !message) {

        showNotification("Please complete all fields.", "error");
        return;

    }

    showNotification(
        "Thank you " + name + "! Your message passed validation. Connect a backend to deliver it."
    );

    contactForm.reset();

});


// ==================================
// 5. AUTOMATIC FOOTER YEAR
// ==================================

document.getElementById("year").textContent =
    new Date().getFullYear();


// ==================================
// WEBSITE READY
// ==================================

console.log("Tech Innovation Hub is ready!");
