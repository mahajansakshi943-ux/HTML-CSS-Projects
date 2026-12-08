
// EVENT DATA

const events = [
    {
        id: 1,
        name: "Neon Nights Music Festival",
        description: "Enjoy an amazing night of live music, DJs and entertainment.",
        date: "21 June 2026",
        location: "Mumbai",
        price: "₹799"
    },
    {
        id: 2,
        name: "FutureTech Summit 2026",
        description: "Explore artificial intelligence, technology and innovation.",
        date: "28 June 2026",
        location: "Pune",
        price: "₹499"
    },
    {
        id: 3,
        name: "The Creative Canvas",
        description: "Enjoy a creative art workshop and learn new painting skills.",
        date: "5 July 2026",
        location: "Nashik",
        price: "₹299"
    },
    {
        id: 4,
        name: "Startup & Founders Meetup",
        description: "Meet entrepreneurs, startup founders and business professionals.",
        date: "12 July 2026",
        location: "Pune",
        price: "₹199"
    },
    {
        id: 5,
        name: "Mindful Morning Retreat",
        description: "Experience yoga, meditation and a peaceful morning.",
        date: "19 July 2026",
        location: "Nashik",
        price: "Free"
    },
    {
        id: 6,
        name: "Design Beyond Boundaries",
        description: "Learn modern design techniques in an online workshop.",
        date: "8 August 2026",
        location: "Online",
        price: "₹149"
    }
];


// SEARCH AND FILTER FUNCTIONALITY

function filterEvents() {

    let searchValue = document
        .getElementById("searchInput")
        .value.toLowerCase()
        .trim();

    let locationValue = document
        .getElementById("locationFilter")
        .value;

    let categoryValue = document
        .getElementById("categoryFilter")
        .value;

    let eventCards = document.querySelectorAll(".event-item");

    let visibleCount = 0;

    eventCards.forEach(card => {

        let name = card.dataset.name.toLowerCase();
        let location = card.dataset.location;
        let category = card.dataset.category;

        let matchSearch = name.includes(searchValue);
        let matchLocation = !locationValue ||
                            location === locationValue;
        let matchCategory = !categoryValue ||
                            category === categoryValue;

        if (matchSearch && matchLocation && matchCategory) {

            card.style.display = "";

            visibleCount++;

        } else {

            card.style.display = "none";

        }

    });

    document.getElementById("noResults")
        .classList.toggle("d-none", visibleCount !== 0);

}


// CATEGORY FILTER BUTTONS

function selectCategory(category) {

    document.getElementById("categoryFilter").value = category;

    document.querySelectorAll(".category-btn").forEach(button => {

        button.classList.remove("active");

        const buttonCategory = button.textContent.trim();

        if (
            (category === "" && buttonCategory === "All") ||
            buttonCategory === category
        ) {
            button.classList.add("active");
        }

    });

    filterEvents();

}


// AUTOMATIC SEARCH

document.getElementById("searchInput")
    .addEventListener("input", filterEvents);

document.getElementById("locationFilter")
    .addEventListener("change", filterEvents);

document.getElementById("categoryFilter")
    .addEventListener("change", () => {

        const selectedCategory =
            document.getElementById("categoryFilter").value;

        selectCategory(selectedCategory);

    });


// EVENT DETAILS MODAL

const detailsModalElement =
    document.getElementById("detailsModal");

const registrationModalElement =
    document.getElementById("registrationModal");

const detailsModal =
    new bootstrap.Modal(detailsModalElement);

const registrationModal =
    new bootstrap.Modal(registrationModalElement);

let selectedEvent = null;


function showDetails(eventId) {

    selectedEvent = events.find(event => event.id === eventId);

    if (!selectedEvent) return;

    document.getElementById("detailsTitle").textContent =
        selectedEvent.name;

    document.getElementById("detailsDescription").textContent =
        selectedEvent.description;

    document.getElementById("detailsDate").innerHTML =
        `<i class="bi bi-calendar-event"></i> ${selectedEvent.date}`;

    document.getElementById("detailsLocation").innerHTML =
        `<i class="bi bi-geo-alt"></i> ${selectedEvent.location}`;

    document.getElementById("detailsPrice").textContent =
        "Ticket Price: " + selectedEvent.price;

    detailsModal.show();

}


// REGISTER BUTTON FROM DETAILS MODAL

document.getElementById("detailsRegister")
    .addEventListener("click", function () {

        detailsModal.hide();

        // Open registration after details modal closes
        detailsModalElement.addEventListener("hidden.bs.modal", function openRegister() {

            openRegistration();

            detailsModalElement.removeEventListener(
                "hidden.bs.modal",
                openRegister
            );

        });

    });


// OPEN REGISTRATION MODAL

function openRegistration() {

    if (!selectedEvent) return;

    document.getElementById("registrationForm")
        .classList.remove("d-none");

    document.getElementById("registrationSuccess")
        .classList.add("d-none");

    registrationModal.show();

}


// REGISTRATION FORM VALIDATION

document.getElementById("registrationForm")
    .addEventListener("submit", function (event) {

        event.preventDefault();

        if (!this.checkValidity()) {

            this.reportValidity();
            return;

        }

        const name = document.getElementById("fullName").value;
        const email = document.getElementById("email").value;
        const phone = document.getElementById("phone").value;
        const tickets = document.getElementById("tickets").value;

        console.log("Registration Details:");

        console.log("Name:", name);
        console.log("Email:", email);
        console.log("Phone:", phone);
        console.log("Tickets:", tickets);
        console.log("Event:", selectedEvent?.name);

        // Show success message

        this.classList.add("d-none");

        document.getElementById("registrationSuccess")
            .classList.remove("d-none");

    });


// RESET FORM WHEN MODAL CLOSES

registrationModalElement.addEventListener("hidden.bs.modal", function () {

    document.getElementById("registrationForm").reset();

    document.getElementById("registrationForm")
        .classList.remove("d-none");

    document.getElementById("registrationSuccess")
        .classList.add("d-none");

});


// NEWSLETTER SUBSCRIPTION

document.getElementById("newsletterForm")
    .addEventListener("submit", function (event) {

        event.preventDefault();

        const emailInput =
            document.getElementById("newsletterEmail");

        const message =
            document.getElementById("newsletterMessage");

        if (!emailInput.checkValidity()) {

            emailInput.reportValidity();
            return;

        }

        message.textContent =
            "Thank you for subscribing!";

        message.style.color = "green";

        emailInput.value = "";

    });


// INITIALIZE WEBSITE

filterEvents();
