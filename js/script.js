
document.addEventListener("DOMContentLoaded", function () {
    var currentPage = decodeURIComponent(window.location.pathname.split("/").pop()) || "index.html";
    var navigationLinks = document.querySelectorAll("nav a");

    navigationLinks.forEach(function (link) {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
        }
    });

    var header = document.querySelector("header");
    if (header && !header.querySelector(".theme-toggle")) {
        var themeToggle = document.createElement("button");
        themeToggle.type = "button";
        themeToggle.className = "theme-toggle";
        themeToggle.setAttribute("title", "Toggle colour theme");

        var icon = document.createElement("span");
        icon.className = "theme-icon";
        icon.setAttribute("aria-hidden", "true");

        var label = document.createElement("span");
        label.className = "theme-text";

        themeToggle.append(icon, label);
        header.appendChild(themeToggle);

        var savedTheme = null;
        try {
            savedTheme = window.localStorage.getItem("resume-theme");
        } catch (error) {
            savedTheme = null;
        }

        var prefersDark = window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches;
        var theme = savedTheme || (prefersDark ? "dark" : "light");

        function setTheme(nextTheme) {
            var isDark = nextTheme === "dark";
            document.body.classList.toggle("dark-mode", isDark);
            themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
            icon.textContent = isDark ? "☀" : "☾";
            label.textContent = isDark ? "Light" : "Dark";
        }

        setTheme(theme);
        themeToggle.addEventListener("click", function () {
            theme = document.body.classList.contains("dark-mode") ? "light" : "dark";
            setTheme(theme);
            try {
                window.localStorage.setItem("resume-theme", theme);
            } catch (error) {
                // The selected theme remains active until this page is closed.
            }
        });
    }

    var pageShell = document.querySelector(".page-shell");
    if (pageShell) {
        pageShell.classList.add("page-loaded");
    }

    var contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();
            var formData = new FormData(contactForm);
            var name = String(formData.get("name") || "").trim();
            var email = String(formData.get("email") || "").trim();
            var subject = String(formData.get("subject") || "").trim() || "Portfolio enquiry";
            var message = String(formData.get("message") || "").trim();
            var body = "Name: " + name + "\nEmail: " + email + "\n\nMessage:\n" + message;
            var response = document.getElementById("response");

            if (response) {
                response.textContent = "Your email app should open with this message ready to send.";
            }

            window.location.href = "mailto:harwalankita@gmail.com?subject=" +
                encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
        });
    }
});
