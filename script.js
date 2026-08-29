// Two data structures: workshopData(array of objects), serviceDetails(object)
const workshopData = [
    {
        id: "w1",
        title: "Spring Peony Arrangement",
        date: "April 12, 2026",
        price: 85,
        seatsLeft: 6
    },
    {
        id: "w2",
        title: "Sustainable Foam‑Free Centerpieces",
        date: "May 3, 2026",
        price: 95,
        seatsLeft: 3
    },
    {
        id: "w3",
        title: "Bridal Bouquet Masterclass",
        date: "June 14, 2026",
        price: 120,
        seatsLeft: 2
    }
];

const serviceDetails = {
    wedding: { priceStart: 1200, leadTime: "8‑12 weeks" },
    subscription: { priceStart: 45, leadTime: "2‑3 days" },
    workshop: { priceStart: 85, leadTime: "1‑2 weeks" },
    custom: { priceStart: 70, leadTime: "3‑5 days" }
};

// Initialize functions once DOM content is fully loaded
document.addEventListener('DOMContentLoaded', function () {
    initWorkshopSelector();
    initFormValidation();
    loadSavedStorageData();
});

// Feature 1: Initialize workshop dropdown selector
function initWorkshopSelector() {
    const selectEl = document.getElementById('workshop-select');
    const cardEl = document.getElementById('workshop-card');
    const saveBtn = document.getElementById('save‑workshop‑btn');

    if (!selectEl || !cardEl || !saveBtn) return;

    let selectedWorkshopId = null;

    selectEl.addEventListener('change', function () {
        const chosenId = this.value;
        selectedWorkshopId = chosenId;

        if (!chosenId) {
            cardEl.innerHTML = "<p>Please select a workshop from the list above.</p>";
            saveBtn.disabled = true;
            return;
        }

        const matchWorkshop = workshopData.find(item => item.id === chosenId);
        if (matchWorkshop) {
            cardEl.innerHTML = `
                <h3>${matchWorkshop.title}</h3>
                <p><strong>Date:</strong> ${matchWorkshop.date}</p>
                <p><strong>Price:</strong> $${matchWorkshop.price}</p>
                <p><strong>Open Seats Remaining:</strong> ${matchWorkshop.seatsLeft}</p>
            `;
            saveBtn.disabled = false;
        }
    });

    saveBtn.addEventListener('click', function () {
        if (selectedWorkshopId) {
            localStorage.setItem("savedWorkshopId", selectedWorkshopId);
            alert("Your workshop preference has been saved!");
        }
    });
}

// Feature 2: Initialize client‑side form validation
function initFormValidation() {
    const form = document.querySelector("form");
    if (!form) return;

    form.addEventListener('submit', function (e) {
        clearErrors();
        let passCheck = true;

        const fullnameInput = document.getElementById("fullname");
        const emailInput = document.getElementById("emailaddress");
        const phoneInput = document.getElementById("phonenumber");

        // Check minimum character length for full name
        if (fullnameInput.value.trim().length < 2) {
            showError(fullnameInput, "Full name needs at least 2 characters.");
            passCheck = false;
        }

        // Regex validation for email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(emailInput.value.trim())) {
            showError(emailInput, "Please enter a valid email address.");
            passCheck = false;
        }

        // Regex validation for phone number: XXX‑XXX‑XXXX
        const phoneRegex = /^\d{3}-\d{3}-\d{4}$/;
        if (!phoneRegex.test(phoneInput.value.trim())) {
            showError(phoneInput, "Please enter a valid phone number in XXX‑XXX‑XXXX format.");
            passCheck = false;
        }

        if (!passCheck) {
            e.preventDefault();
        } else {
            // Save contact info into localStorage if all validation passes
            localStorage.setItem("savedName", fullnameInput.value.trim());
            localStorage.setItem("savedEmail", emailInput.value.trim());
            localStorage.setItem("savedPhone", phoneInput.value.trim());
        }
    });
}

// Display inline red error message right below invalid input
function showError(inputElement, errorText) {
    const errorDiv = document.createElement("div");
    errorDiv.style.color = "red";
    errorDiv.className = "validation‑error";
    errorDiv.textContent = errorText;
    inputElement.after(errorDiv);
}

// Remove all existing validation error messages
function clearErrors() {
    document.querySelectorAll(".validation‑error").forEach(el => el.remove());
}

// Load saved user data from localStorage and pre‑fill form fields
function loadSavedStorageData() {
    const nameField = document.getElementById("fullname");
    const emailField = document.getElementById("emailaddress");
    const phoneField = document.getElementById("phonenumber");

    if (nameField && localStorage.getItem("savedName")) {
        nameField.value = localStorage.getItem("savedName");
    }
    if (emailField && localStorage.getItem("savedEmail")) {
        emailField.value = localStorage.getItem("savedEmail");
    }
    if (phoneField && localStorage.getItem("savedPhone")) {
        phoneField.value = localStorage.getItem("savedPhone");
    }
}
