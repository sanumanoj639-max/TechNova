

// Dark Mode
const themeButton = document.getElementById("themeToggle");

if (themeButton) {
    themeButton.addEventListener("click", function() {

        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            themeButton.innerText = "☀️ Light Mode";
        } else {
            themeButton.innerText = "🌙 Dark Mode";
        }

    });
}
// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function() {
        navLinks.classList.toggle("active");
    });
}
// Scroll Animation
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
});

revealElements.forEach((element) => {
    observer.observe(element);
});
// Back To Top Button
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        backToTop.style.display = "block";
    } else {
        backToTop.style.display = "none";
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
// Hide Loader After Page Loads
window.addEventListener("load", function () {
    const loader = document.getElementById("loader");

    if (loader) {
        setTimeout(function () {
            loader.style.display = "none";
        }, 1500);
    }
});
// Contact Success Notification
const params = new URLSearchParams(window.location.search);

if (params.get("sent") === "1") {
    const toast = document.createElement("div");

    toast.innerHTML = "✅ Your message has been sent successfully!";

    toast.style.cssText = `
        position: fixed;
        top: 25px;
        right: 25px;
        background: #16a34a;
        color: white;
        padding: 18px 25px;
        border-radius: 12px;
        font-size: 16px;
        font-weight: bold;
        z-index: 99999;
        box-shadow: 0 5px 20px #0004;
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 4000);

    history.replaceState(null, "", "/");
}
