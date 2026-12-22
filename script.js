
// =====================================
// MOBILE NAVIGATION
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Open and close mobile navigation

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});

// Close navigation after selecting a section

document.querySelectorAll(".nav-links a").forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


// =====================================
// AUTOMATIC COPYRIGHT YEAR
// =====================================

const yearElement = document.getElementById("year");

yearElement.textContent = new Date().getFullYear();


// =====================================
// CERTIFICATE PDF CHECK
// =====================================

// Certificate links open the PDF in a new tab.
// The PDF files must exist in the certificates folder.

document.querySelectorAll(".certificate-view").forEach((link) => {

    link.addEventListener("click", () => {

        console.log(
            "Opening certificate:",
            link.getAttribute("href")
        );

    });

});


// =====================================
// SMOOTH NAVIGATION
// =====================================

document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", (event) => {

        const targetId = link.getAttribute("href");

        if (targetId === "#") {
            return;
        }

        const target = document.querySelector(targetId);

        if (target) {

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});
