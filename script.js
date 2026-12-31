
/* =====================================
   WEBSITE JAVASCRIPT
===================================== */

// Wait until HTML is completely loaded
document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       MOBILE NAVIGATION
    ===================================== */

    const nav = document.querySelector("nav");

    // Create mobile menu button
    const menuButton = document.createElement("button");
    menuButton.innerHTML = "☰";
    menuButton.classList.add("menu-toggle");
    menuButton.setAttribute("aria-label", "Toggle navigation");
    menuButton.setAttribute("aria-expanded", "false");

    if (nav) {
        nav.parentElement.insertBefore(menuButton, nav);

        menuButton.addEventListener("click", function () {
            nav.classList.toggle("active");

            const isOpen = nav.classList.contains("active");
            menuButton.setAttribute("aria-expanded", isOpen);
            menuButton.innerHTML = isOpen ? "✕" : "☰";
        });

        // Close menu after clicking a navigation link
        nav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                nav.classList.remove("active");
                menuButton.innerHTML = "☰";
                menuButton.setAttribute("aria-expanded", "false");
            });
        });
    }


    /* =====================================
       SMOOTH SCROLLING
    ===================================== */

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            if (targetId === "#") return;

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


    /* =====================================
       NAVBAR SCROLL EFFECT
    ===================================== */

    window.addEventListener("scroll", function () {

        const header = document.querySelector("header");

        if (header) {
            if (window.scrollY > 50) {
                header.style.background = "#f8fafc";
                header.style.boxShadow =
                    "0 4px 15px rgba(0,0,0,0.12)";
            } else {
                header.style.background = "#ffffff";
                header.style.boxShadow =
                    "0 2px 10px rgba(0,0,0,0.08)";
            }
        }

    });


    /* =====================================
       CONTACT FORM VALIDATION
    ===================================== */

    const contactForm = document.querySelector(".contact-form");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = contactForm.querySelector(
                'input[name="name"]'
            );

            const email = contactForm.querySelector(
                'input[name="email"]'
            );

            const message = contactForm.querySelector(
                "textarea"
            );

            if (!name || !email || !message) {
                alert("Please check your contact form fields.");
                return;
            }

            if (
                name.value.trim() === "" ||
                email.value.trim() === "" ||
                message.value.trim() === ""
            ) {
                alert("Please fill in all the fields.");
                return;
            }

            // Validate email
            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email.value.trim())) {
                alert("Please enter a valid email address.");
                return;
            }

            alert(
                "Thank you, " +
                name.value.trim() +
                "! Your form has been validated."
            );

            contactForm.reset();

        });

    }


    /* =====================================
       CARD ANIMATION ON SCROLL
    ===================================== */

    const cards = document.querySelectorAll(".card");

    const observer = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    cards.forEach(function (card) {

        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";
        card.style.transition = "opacity 0.6s ease, transform 0.6s ease";

        observer.observe(card);

    });


    /* =====================================
       BACK TO TOP BUTTON
    ===================================== */

    const topButton = document.createElement("button");

    topButton.innerHTML = "↑";
    topButton.classList.add("back-to-top");

    topButton.setAttribute("aria-label", "Back to top");

    document.body.appendChild(topButton);

    topButton.style.display = "none";

    window.addEventListener("scroll", function () {

        if (window.scrollY > 300) {
            topButton.style.display = "block";
        } else {
            topButton.style.display = "none";
        }

    });

    topButton.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    /* =====================================
       CURRENT YEAR IN FOOTER
    ===================================== */

    const yearElement = document.querySelector("#year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    /* =====================================
       CONSOLE MESSAGE
    ===================================== */

    console.log("Website JavaScript loaded successfully!");

});
