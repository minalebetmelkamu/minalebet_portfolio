
"use strict";

const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
    let savedTheme = "light";

    try {
        savedTheme = localStorage.getItem("portfolio-theme") || "light";
    } catch (error) {
        console.error("Unable to read the saved theme preference.", error);
    }

    function setTheme(theme) {
        document.documentElement.dataset.theme = theme;
        themeToggle.textContent = theme === "dark" ? "Light mode" : "Dark mode";
        themeToggle.setAttribute(
            "aria-label",
            `Switch to ${theme === "dark" ? "light" : "dark"} theme`
        );
    }

    setTheme(savedTheme === "dark" ? "dark" : "light");

    themeToggle.addEventListener("click", function () {
        const nextTheme =
            document.documentElement.dataset.theme === "dark" ? "light" : "dark";

        setTheme(nextTheme);

        try {
            localStorage.setItem("portfolio-theme", nextTheme);
        } catch (error) {
            console.error("Unable to save the theme preference.", error);
        }
    });
}

// 1. Select the navigation elements
const menuToggle = document.getElementById("menuToggle") || document.getElementById("menu-toggle");
const navLinks = document.getElementById("navLinks") || document.getElementById("nav-links");

if (menuToggle && navLinks) {
    // 2. Open and close the mobile menu
    menuToggle.addEventListener("click", function () {
        const isOpen = navLinks.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    // 3. Close the menu after selecting a page
    navLinks.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", function () {
            navLinks.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.textContent = "☰";
        });
    });
}

// 4. Display the current year in the footer
document.getElementById("year").textContent =
    new Date().getFullYear();

/* =====================================
   PROJECT FILTERS
===================================== */

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const noProjects = document.getElementById("noProjects");

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const selectedCategory = button.dataset.filter;
        let visibleCount = 0;

        // Update the active filter button
        filterButtons.forEach(function (item) {
            const isActive = item === button;

            item.classList.toggle("active", isActive);
            item.setAttribute("aria-pressed", isActive);
        });

        // Show projects matching the category
        projectCards.forEach(function (card) {
            const matches =
                selectedCategory === "all" ||
                card.dataset.category === selectedCategory;

            card.hidden = !matches;

            if (matches) {
                visibleCount++;
            }
        });

        // Show a message if there are no matching projects
        if (noProjects) {
            noProjects.hidden = visibleCount !== 0;
        }
    });
});
// CONTACT FORM
const contactForm = document.getElementById("contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();
        const status = document.getElementById("form-status");

        if (!name || !email || !subject || !message) {
            status.textContent = "Please complete all fields.";
            return;
        }

        const myEmail = "minalebetmelkamu@gmail.com";

        const body =
            `Name: ${name}\n` +
            `Reply email: ${email}\n\n` +
            `Message:\n${message}`;

        const mailtoLink =
            `mailto:${myEmail}?subject=${encodeURIComponent(subject)}` +
            `&body=${encodeURIComponent(body)}`;

        status.textContent =
            "Opening your email app. Please send the prepared message.";

        window.location.href = mailtoLink;
    });
}