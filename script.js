
// =====================================
// EVERGLADE WEB STUDIO
// WEBSITE INTERACTIONS
// =====================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// =====================================
// MOBILE NAVIGATION
// =====================================

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

        menuToggle.textContent = isOpen ? "✕" : "☰";

    });

    const navigationItems = document.querySelectorAll(".nav-links a");

    navigationItems.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute(
                "aria-label",
                "Open navigation menu"
            );

            menuToggle.textContent = "☰";

        });

    });

}


// =====================================
// SCROLL REVEAL ANIMATIONS
// =====================================

const revealElements = document.querySelectorAll(
    ".section-heading, .service-card, .touchline-project, .portfolio-description, .about-content, .about-highlight, .process-item, .contact"
);

if ("IntersectionObserver" in window) {

    revealElements.forEach(function (element) {
        element.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                revealObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12
    });

    revealElements.forEach(function (element) {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach(function (element) {
        element.classList.add("visible");
    });

}



 // =====================================
 // PACKAGE SELECTION
 // =====================================

document.addEventListener("click", function (event) {

    const button = event.target.closest(".package-select");

    if (!button) return;

    const packageName = button.dataset.package;
    const packagePrice = button.dataset.price;

    const selectedPackageName = document.getElementById(
        "selected-package-name"
    );

    const selectedPackagePrice = document.getElementById(
        "selected-package-price"
    );

    const selectedPackageBox = document.getElementById(
        "selected-package"
    );

    const selectedPackageInput = document.getElementById(
        "selected-package-input"
    );

    const selectedPriceInput = document.getElementById(
        "selected-price-input"
    );

    if (
        !packageName ||
        !packagePrice ||
        !selectedPackageName ||
        !selectedPackagePrice ||
        !selectedPackageInput ||
        !selectedPriceInput
    ) {
        console.error("Package selection failed.");
        return;
    }

    selectedPackageName.textContent = packageName;

    selectedPackagePrice.textContent =
        "Starting price: " + packagePrice;

    selectedPackageInput.value = packageName;

    selectedPriceInput.value = packagePrice;

    if (selectedPackageBox) {
        selectedPackageBox.classList.add("active");
    }

    console.log("Selected package:", packageName, packagePrice);

});

// =====================================
// FORMSPREE AJAX + THANK YOU REDIRECT
// =====================================

const inquiryForm = document.getElementById("inquiry-form");

if (inquiryForm) {

    inquiryForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const submitButton = inquiryForm.querySelector(
            'button[type="submit"]'
        );

        const originalButtonText = submitButton
            ? submitButton.textContent
            : "";

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.textContent = "Sending...";
        }

        try {

            const response = await fetch(inquiryForm.action, {
                method: "POST",
                body: new FormData(inquiryForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {

                window.location.href = "thank-you.html";

            } else {

                alert("Something went wrong. Please try again.");

                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = originalButtonText;
                }

            }

        } catch (error) {

            alert(
                "Unable to submit your inquiry. Please check your internet connection and try again."
            );

            if (submitButton) {
                submitButton.disabled = false;
                submitButton.textContent = originalButtonText;
            }

        }

    });

}

console.log("Everglade Web Studio website loaded successfully!");
