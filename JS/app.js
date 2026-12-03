// 1. Reusable Toast Notification Function
function showToast(message) {
    let toast = document.getElementById("toast");

    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast";
        document.body.appendChild(toast);
    }

    toast.textContent = message;

    toast.style.position = "fixed";
    toast.style.bottom = "25px";
    toast.style.right = "25px";
    toast.style.background = "#111827";
    toast.style.color = "white";
    toast.style.padding = "15px 25px";
    toast.style.borderRadius = "8px";
    toast.style.fontSize = "15px";
    toast.style.zIndex = "9999";
    toast.style.boxShadow = "0 4px 12px rgba(0,0,0,0.2)";
    toast.style.opacity = "1";
    toast.style.transition = "opacity 0.5s";

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(function () {
        toast.style.opacity = "0";

        setTimeout(function () {
            toast.remove();
        }, 500);

    }, 2500);
}


// 2. Smooth Scrolling Function
function smoothScrollToBooking() {
    const bookingSection = document.getElementById("booking");

    if (bookingSection) {
        bookingSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}


// 3. DOM Content Loaded
document.addEventListener("DOMContentLoaded", function () {

    const bookingForm = document.getElementById("bookingForm");

    // 4. Check Booking Page Navigation
    const params = new URLSearchParams(window.location.search);

    if (params.get("book") === "1") {
        showToast("Welcome! Please complete your IPL ticket booking.");

        setTimeout(function () {
            smoothScrollToBooking();
        }, 200);
    }

    // 5. Smooth Scrolling for Internal Links
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const targetId = link.getAttribute("href");
            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

                showToast("Scrolling to " + targetId.replace("#", "") + " section.");
            }
        });
    });

    // 6. Booking Button Notification
    document.querySelectorAll('a[href*="booking.html"]').forEach(function (link) {

        link.addEventListener("click", function () {
            showToast("Opening IPL Ticket Booking!");
        });
    });

    // 7. Booking Form Submission
    if (bookingForm) {

        bookingForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (bookingForm.checkValidity()) {
                showToast("Your IPL booking form was submitted successfully!");

                bookingForm.reset();

            } else {
                bookingForm.reportValidity();
            }

        });
    }

});
