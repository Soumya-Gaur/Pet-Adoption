// PET HAVEN — browser-side application logic
// Pet profiles are kept in one array so the cards and form options use the same data.

const pets = [
    {
        id: 1,
        name: "Bruno",
        type: "Dog",
        breed: "Labrador",
        age: "2 years",
        gender: "Male",
        personality: "Friendly, playful and loves company.",
        image: "bruno.jpg"
    },
    {
        id: 2,
        name: "Lunar",
        type: "Cat",
        breed: "Persian cat",
        age: "1 year",
        gender: "Female",
        personality: "Calm, affectionate and enjoys quiet corners.",
        image: "Lunar.jpg"
    },
    {
        id: 3,
        name: "Snowball",
        type: "Rabbit",
        breed: "Domestic rabbit",
        age: "8 months",
        gender: "Male",
        personality: "Gentle, curious and happiest in a peaceful space.",
        image: "snowball.jpg"
    },,
    {
        id: 6, name: "Pearl", type: "Cat", breed: "Long-haired cat",
        age: "10 months", gender: "Female",
        personality: "Gentle, curious and a little fond of attention.", image: "pearl.jpg"
    },
    {
        id: 8, name: "Mira", type: "Cat", breed: "Siamese cat",
        age: "1 year", gender: "Female",
        personality: "Bright-eyed, curious and enjoys gentle attention.", image: "mira-siamese.jpg"
    },
    {
        id: 9, name: "Toffee", type: "Cat", breed: "Cream tabby",
        age: "9 months", gender: "Male",
        personality: "A relaxed little companion who loves a cosy spot.", image: "toffee-cream-cat.jpg"
    },
    {
        id: 10, name: "Coco", type: "Dog", breed: "Dachshund",
        age: "2 years", gender: "Female",
        personality: "Sweet, curious and happiest close to her people.", image: "coco-dachshund.jpg"
    },
    {
        id: 11, name: "Pip", type: "Rabbit", breed: "Lop rabbit",
        age: "7 months", gender: "Male",
        personality: "Gentle and curious, with a soft spot for fresh greens.", image: "pip-lop-rabbit.jpg"
    },
    {
        id: 12, name: "Biscuit", type: "Rabbit", breed: "Golden domestic rabbit",
        age: "1 year", gender: "Female",
        personality: "A quiet little friend who likes peaceful spaces.", image: "biscuit-rabbit.jpg"
    },
    {
        id: 13, name: "Snowy", type: "Dog", breed: "Mixed-breed puppy",
        age: "4 months", gender: "Male",
        personality: "A tiny bundle of affection, learning about the world.", image: "snowy-puppy.jpg"
    }

];

const STORAGE_KEY = "petHavenApplications";
const petGrid = document.getElementById("petGrid");
const petSearch = document.getElementById("petSearch");
const petType = document.getElementById("petType");
const chosenPet = document.getElementById("chosenPet");
const adoptionForm = document.getElementById("adoptionForm");
const formMessage = document.getElementById("formMessage");
const applicationList = document.getElementById("applicationList");
const noApplications = document.getElementById("noApplications");
const applicationCount = document.getElementById("applicationCount");

// Read saved applications. If the browser has no saved data, start with an empty list.
function getApplications() {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData === null) {
        return [];
    }

    try {
        return JSON.parse(savedData);
    } catch (error) {
        return [];
    }
}

// Save the current application list in this browser.
function saveApplications(applications) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
}

// Create pet cards from the pet array.
function displayPets(petList) {
    petGrid.innerHTML = "";

    petList.forEach(function (pet) {
        const card = document.createElement("article");
        card.className = "pet-card";

        card.innerHTML = `
            <div class="pet-photo-wrap">
                <img class="pet-photo" src="${pet.image}" alt="${pet.name}, ${pet.breed}">
                <span class="pet-type">${pet.type}</span>
            </div>
            <div class="pet-info">
                <div class="pet-title-row">
                    <h3>${pet.name}</h3>
                    <span class="pet-age">${pet.age}</span>
                </div>
                <p class="pet-breed">${pet.breed} · ${pet.gender}</p>
                <p class="pet-description">${pet.personality}</p>
                <div class="pet-details">
                    <span>Personality profile</span>
                    <span>Adoption application open</span>
                </div>
                <button class="button button-primary choose-pet" type="button" data-pet-id="${pet.id}">
                    Apply for ${pet.name} →
                </button>
            </div>
        `;

        petGrid.appendChild(card);
    });

    document.getElementById("emptyPets").hidden = petList.length > 0;
    const resultLabel = document.getElementById("petResults");
    if (resultLabel) {
        resultLabel.textContent = petList.length === pets.length
            ? "Meet all " + pets.length + " lovely pets"
            : "Showing " + petList.length + " of " + pets.length + " pets";
    }
}

// Search by name or breed and filter by animal type.
function searchAndFilterPets() {
    const searchText = petSearch.value.toLowerCase().trim();
    const selectedType = petType.value;

    const matchingPets = pets.filter(function (pet) {
        const matchesSearch =
            pet.name.toLowerCase().includes(searchText) ||
            pet.breed.toLowerCase().includes(searchText);

        const matchesType =
            selectedType === "all" || pet.type === selectedType;

        return matchesSearch && matchesType;
    });

    displayPets(matchingPets);
}

// Fill the form's pet dropdown from the same pets array.
function fillPetOptions() {
    pets.forEach(function (pet) {
        const option = document.createElement("option");
        option.value = pet.name;
        option.textContent = pet.name + " - " + pet.breed;
        chosenPet.appendChild(option);
    });
}

// Select a pet and move the user to the application form.
function choosePet(petId) {
    const selectedPet = pets.find(function (pet) {
        return pet.id === Number(petId);
    });

    if (selectedPet) {
        chosenPet.value = selectedPet.name;
        document.getElementById("apply").scrollIntoView({ behavior: "smooth" });
    }
}

// Generate a simple readable application reference.
function createApplicationId() {
    return "PH-" + Date.now().toString().slice(-7);
}

// Render the applications saved in this browser.
function displayApplications() {
    const applications = getApplications();
    applicationList.innerHTML = "";
    applicationCount.textContent = applications.length;
    noApplications.hidden = applications.length > 0;

    applications.forEach(function (application) {
        const record = document.createElement("article");
        record.className = "application-record";

        record.innerHTML = `
            <div class="record-top">
                <h3>${escapeHTML(application.petName)} application</h3>
                <span class="record-status">Submitted</span>
            </div>
            <p class="record-meta">
                Applicant: ${escapeHTML(application.name)}<br>
                Submitted: ${escapeHTML(application.date)}<br>
                Reference: <span class="record-id">${escapeHTML(application.applicationId)}</span>
            </p>
            <button class="record-delete" type="button" data-application-id="${application.applicationId}">
                Delete this record
            </button>
        `;

        applicationList.appendChild(record);
    });
}

// Escape text before placing user-entered values inside HTML.
function escapeHTML(value) {
    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

// Handle a valid application form without refreshing the page.
adoptionForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!adoptionForm.checkValidity()) {
        adoptionForm.reportValidity();
        return;
    }

    const formData = new FormData(adoptionForm);
    const application = {
        applicationId: createApplicationId(),
        name: formData.get("applicantName").trim(),
        age: formData.get("applicantAge"),
        email: formData.get("applicantEmail").trim(),
        phone: formData.get("applicantPhone").trim(),
        petName: formData.get("chosenPet"),
        homeType: formData.get("homeType"),
        petExperience: formData.get("petExperience"),
        reason: formData.get("applicationReason").trim(),
        date: new Date().toLocaleString()
    };

    const applications = getApplications();
    applications.unshift(application);
    saveApplications(applications);
    displayApplications();

    formMessage.textContent =
        "Application saved successfully. Your reference number is " +
        application.applicationId + ".";
    formMessage.className = "form-message success";

    adoptionForm.reset();
    document.getElementById("applicationList").scrollIntoView({ behavior: "smooth" });
});

// Search and category controls.
petSearch.addEventListener("input", searchAndFilterPets);
petType.addEventListener("change", searchAndFilterPets);

// One event listener handles every pet button created inside the grid.
petGrid.addEventListener("click", function (event) {
    const button = event.target.closest(".choose-pet");

    if (button) {
        choosePet(button.getAttribute("data-pet-id"));
    }
});

// One event listener handles delete buttons in the application list.
applicationList.addEventListener("click", function (event) {
    const button = event.target.closest(".record-delete");

    if (button) {
        const recordId = button.getAttribute("data-application-id");
        const updatedApplications = getApplications().filter(function (application) {
            return application.applicationId !== recordId;
        });

        saveApplications(updatedApplications);
        displayApplications();
    }
});

// Clear all application records after the user confirms.
document.getElementById("clearApplications").addEventListener("click", function () {
    const applications = getApplications();

    if (applications.length === 0) {
        return;
    }

    const shouldClear = confirm("Delete all application records saved in this browser?");

    if (shouldClear) {
        saveApplications([]);
        displayApplications();
    }
});

// Mobile navigation button.
document.getElementById("menuButton").addEventListener("click", function () {
    const nav = document.getElementById("mainNav");
    const isOpen = nav.classList.toggle("open");
    this.setAttribute("aria-expanded", isOpen);
});

// Close the mobile menu after a navigation link is selected.
document.querySelectorAll(".main-nav a").forEach(function (link) {
    link.addEventListener("click", function () {
        document.getElementById("mainNav").classList.remove("open");
        document.getElementById("menuButton").setAttribute("aria-expanded", "false");
    });
});

// Start the page with pet cards, dropdown options and saved records.
fillPetOptions();
displayPets(pets);
displayApplications();
