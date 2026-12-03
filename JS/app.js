
// 1. Toast Notification
function showToast(message) {

    let toast = document.getElementById("toast");

    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast";
        document.body.appendChild(toast);
    }

    toast.textContent = message;

    toast.style.cssText = `
        position: fixed;
        bottom: 25px;
        right: 25px;
        background: #111827;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        font-size: 15px;
        z-index: 9999;
        box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        opacity: 1;
        transition: opacity 0.5s;
    `;

    clearTimeout(window.toastTimer);

    window.toastTimer = setTimeout(function () {
        toast.style.opacity = "0";

        setTimeout(function () {
            toast.remove();
        }, 500);

    }, 2500);
}


// 2. DOM Content Loaded
document.addEventListener("DOMContentLoaded", function () {

    // Booking Form Elements
    const bookingForm = document.getElementById("bookingForm");
    const matchSelect = document.getElementById("matchSelect");
    const standSelect = document.getElementById("standSelect");
    const ticketQuantity = document.getElementById("ticketQuantity");

    // Booking Summary Elements
    const summaryMatch = document.getElementById("summaryMatch");
    const summaryStand = document.getElementById("summaryStand");
    const summaryQuantity = document.getElementById("summaryQuantity");
    const summaryPrice = document.getElementById("summaryPrice");
    const summaryTotal = document.getElementById("summaryTotal");

    // Match Names
    const matchNames = {
        "rcb-mi": "RCB vs MI",
        "csk-kkr": "CSK vs KKR"
    };

    // Stand Names
    const standNames = {
        general: "General",
        premium: "Premium",
        vip: "VIP"
    };

    // Ticket Prices
    const ticketPrices = {
        "rcb-mi": {
            general: 800,
            premium: 2000,
            vip: 5000
        },

        "csk-kkr": {
            general: 900,
            premium: 2200,
            vip: 5500
        }
    };


    // 3. Update Booking Summary
    function updateBookingSummary(showMessage = true) {

        if (!matchSelect || !standSelect || !ticketQuantity) {
            return;
        }

        const selectedMatch = matchSelect.value;
        const selectedStand = standSelect.value;
        const quantity = Number(ticketQuantity.value) || 0;

        let price = 0;

        if (selectedMatch && selectedStand) {
            price = ticketPrices[selectedMatch]?.[selectedStand] || 0;
        }

        const total = price * quantity;

        // Update Match
        if (summaryMatch) {
            summaryMatch.textContent =
                matchNames[selectedMatch] || "Not selected";
        }

        // Update Stand
        if (summaryStand) {
            summaryStand.textContent =
                standNames[selectedStand] || "Not selected";
        }

        // Update Quantity
        if (summaryQuantity) {
            summaryQuantity.textContent = quantity;
        }

        // Update Price Per Ticket
        if (summaryPrice) {
            summaryPrice.textContent =
                "₹" + price.toLocaleString("en-IN");
        }

        // Update Total Price
        if (summaryTotal) {
            summaryTotal.textContent =
                "₹" + total.toLocaleString("en-IN");
        }

        if (showMessage) {
            showToast("Booking summary updated!");
        }
    }


    // 4. Match Dropdown Event
    if (matchSelect) {
        matchSelect.addEventListener("change", function () {
            updateBookingSummary();
        });
    }


    // 5. Stand Dropdown Event
    if (standSelect) {
        standSelect.addEventListener("change", function () {
            updateBookingSummary();
        });
    }


    // 6. Ticket Quantity Event
    if (ticketQuantity) {

        ticketQuantity.addEventListener("input", function () {
            updateBookingSummary(false);
        });

        ticketQuantity.addEventListener("change", function () {
            updateBookingSummary();
        });
    }


    // 7. Initial Booking Summary
    updateBookingSummary(false);


    // 8. Preselect Match From Home Page
    const params = new URLSearchParams(window.location.search);
    const requestedMatch = params.get("match");

    if (matchSelect && requestedMatch &&
        Object.prototype.hasOwnProperty.call(matchNames, requestedMatch)) {

        matchSelect.value = requestedMatch;
        updateBookingSummary(false);
    }


    // 9. Welcome Message
    if (params.get("book") === "1") {
        showToast("Welcome! Select your IPL tickets.");

        const bookingSection = document.getElementById("booking");

        if (bookingSection) {
            setTimeout(function () {
                bookingSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }, 200);
        }
    }


    // 10. Form Reset
    if (bookingForm) {

        bookingForm.addEventListener("reset", function () {

            setTimeout(function () {
                updateBookingSummary(false);
            }, 0);

        });
    }


    // 11. Form Submission
    if (bookingForm) {

        bookingForm.addEventListener("submit", function (event) {

            event.preventDefault();

            if (!bookingForm.checkValidity()) {
                bookingForm.reportValidity();
                return;
            }

            updateBookingSummary(false);

            showToast("Booking details confirmed!");

        });
    }


    // 12. Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {

        link.addEventListener("click", function (event) {

            const target = document.querySelector(
                link.getAttribute("href")
            );

            if (target) {
                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });


    // 13. Team Filter
    const teamFilter = document.getElementById("teamFilter");

    if (teamFilter) {

        teamFilter.addEventListener("change", function () {

            const selectedTeam = teamFilter.value;

            document.querySelectorAll("#matches tbody tr").forEach(function (row) {

                const teams = row.cells[1].textContent;

                if (
                    selectedTeam === "all" ||
                    teams.includes(selectedTeam)
                ) {
                    row.style.display = "";
                } else {
                    row.style.display = "none";
                }

            });
        });
    }

});
