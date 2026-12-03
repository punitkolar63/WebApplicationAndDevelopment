
// 1. Toast Notification
function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(window.toastTimer);
    window.toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

document.addEventListener("DOMContentLoaded", function () {

    // 2. Select HTML Elements
    const teamFilter = document.getElementById("teamFilter");
    const matchGrid = document.getElementById("matchGrid");
    const viewToggle = document.getElementById("viewToggle");
    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    const bookingForm = document.getElementById("bookingForm");
    const matchSelect = document.getElementById("matchSelect");
    const standSelect = document.getElementById("standSelect");
    const ticketQuantity = document.getElementById("ticketQuantity");

    const summaryMatch = document.getElementById("summaryMatch");
    const summaryStand = document.getElementById("summaryStand");
    const summaryQuantity = document.getElementById("summaryQuantity");
    const summaryPrice = document.getElementById("summaryPrice");
    const summaryTotal = document.getElementById("summaryTotal");

    // 3. Hamburger Menu
    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            navMenu.classList.toggle("open");
        });

        navMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => navMenu.classList.remove("open"));
        });
    }

    // 4. Team Filter
    if (teamFilter && matchGrid) {
        teamFilter.addEventListener("change", function () {
            let count = 0;

            matchGrid.querySelectorAll(".match-card").forEach(card => {
                const teams = card.dataset.team.split(" ");
                const show = teamFilter.value === "all" || teams.includes(teamFilter.value);
                card.style.display = show ? "" : "none";
                if (show) count++;
            });

            const message = document.getElementById("noMatches");
            if (message) message.hidden = count !== 0;
            showToast("Match filter updated");
        });
    }

    // 5. Grid and List View
    if (viewToggle && matchGrid) {
        viewToggle.addEventListener("click", function () {
            matchGrid.classList.toggle("list-view");
            viewToggle.textContent = matchGrid.classList.contains("list-view")
                ? "Switch to Grid View" : "Switch to List View";
            showToast("Match layout changed");
        });
    }

    // 6. Booking Prices
    const ticketPrices = {
        "rcb-mi": { general: 800, premium: 2000, vip: 5000 },
        "csk-kkr": { general: 900, premium: 2200, vip: 5500 }
    };

    const matchNames = {
        "rcb-mi": "RCB vs MI",
        "csk-kkr": "CSK vs KKR"
    };

    // 7. Update Booking Summary
    function updateBookingSummary() {
        if (!matchSelect || !standSelect || !ticketQuantity) return;

        const m = matchSelect.value;
        const s = standSelect.value;
        const quantity = Math.min(10, Math.max(1, Number(ticketQuantity.value) || 1));
        const price = ticketPrices[m]?.[s] || 0;
        const total = price * quantity;

        summaryMatch.textContent = matchNames[m] || "Not selected";
        summaryStand.textContent = s ? s.charAt(0).toUpperCase() + s.slice(1) : "Not selected";
        summaryQuantity.textContent = quantity;
        summaryPrice.textContent = "₹" + price.toLocaleString("en-IN");
        summaryTotal.textContent = "₹" + total.toLocaleString("en-IN");
    }

    // 8. Booking Events
    if (bookingForm) {
        [matchSelect, standSelect, ticketQuantity].forEach(element => {
            element.addEventListener("change", updateBookingSummary);
            element.addEventListener("input", updateBookingSummary);
        });

        bookingForm.addEventListener("submit", function (event) {
            event.preventDefault();
            if (!bookingForm.checkValidity()) {
                bookingForm.reportValidity();
                return;
            }
            updateBookingSummary();
            showToast("Booking confirmed successfully!");
        });

        bookingForm.addEventListener("reset", () => {
            setTimeout(updateBookingSummary, 0);
        });

        updateBookingSummary();
    }

    // 9. Preselect Match From URL
    const params = new URLSearchParams(window.location.search);
    if (matchSelect && Object.hasOwn(matchNames, params.get("match"))) {
        matchSelect.value = params.get("match");
        updateBookingSummary();
    }

    if (params.get("book") === "1") {
        showToast("Welcome! Select your IPL tickets.");
    }
});
