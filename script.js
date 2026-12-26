// EQUIPRENT RENTAL ENQUIRY FORM

const quoteForm = document.getElementById("quoteForm");

if (quoteForm) {

    quoteForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const location = document.getElementById("location").value.trim();
        const duration = document.getElementById("duration").value;
        const message = document.getElementById("message").value.trim();

        const selectedEquipment = document.querySelectorAll(
            'input[name="equipment"]:checked'
        );

        const equipmentList = Array.from(selectedEquipment)
            .map(item => item.value);

        if (equipmentList.length === 0) {
            alert("Please select at least one piece of equipment.");
            return;
        }

        const whatsappNumber = "2348000000000";

        const enquiry = `Hello EquipRent!

I would like to request an equipment rental quotation.

Name: ${name}
Phone: ${phone}
Project Location: ${location}

Equipment Required:
${equipmentList.join(", ")}

Rental Duration: ${duration}

Additional Requirements:
${message}`;

        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(enquiry)}`;

        window.open(whatsappURL, "_blank");

    });

}

console.log("EquipRent website loaded successfully!");
// EQUIPMENT CATEGORY FILTERS

const filterButtons = document.querySelectorAll(".filter-button");
const equipmentCards = document.querySelectorAll(".equipment-card");

filterButtons.forEach(button => {

    button.addEventListener("click", function () {

        const selectedCategory = this.dataset.filter;

        // Update active button
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        // Filter equipment cards
        equipmentCards.forEach(card => {

            const cardCategory = card.dataset.category;

            if (
                selectedCategory === "all" ||
                selectedCategory === cardCategory
            ) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});

// AUTOMATIC EQUIPMENT SELECTION

const equipmentQuoteLinks = document.querySelectorAll("[data-equipment]");

equipmentQuoteLinks.forEach(link => {

    link.addEventListener("click", function () {

        const equipmentName = this.dataset.equipment;

        const equipmentCheckboxes = document.querySelectorAll(
            'input[name="equipment"]'
        );

        equipmentCheckboxes.forEach(checkbox => {

            if (checkbox.value === equipmentName) {
                checkbox.checked = true;
            }

        });

    });

});
// MOBILE NAVIGATION MENU

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", function () {

        navLinks.classList.toggle("active");

        const isOpen = navLinks.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );

    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
        });
    });

}