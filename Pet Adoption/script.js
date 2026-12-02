/* =====================================
   PET HAVEN - JavaScript (End-Sem Project)
    
===================================== */


// 1. PARENT CLASS

class Animal {

    constructor(name, type, breed, age, image) {
        this.name = name;
        this.type = type;
        this.breed = breed;
        this.age = age;
        this.image = image;
    }

}


// 2. CHILD CLASS (INHERITANCE)

class Pet extends Animal {

    constructor(name, type, breed, age, image) {
        super(name, type, breed, age, image);
        this.adopted = false;   // only pets can be adopted, wildlife cannot
    }

    displayPet(isFavourite) {

        let html = "<div class='pet-card'>";
        html += "<img src='" + this.image + "' alt='" + this.name + "'>";
        html += "<h3>" + this.name + "</h3>";
        html += "<p>" + this.type + "</p>";
        html += "<p>" + this.breed + "</p>";
        html += "<p>" + this.age + "</p>";

        if (this.adopted) {
            html += "<button disabled>Adopted</button>";
        } else {
            html += "<button onclick=\"selectPet('" + this.name + "')\">Adopt " + this.name + "</button>";
        }

        html += "<button onclick=\"toggleFavourite('" + this.name + "')\">";
        html += isFavourite ? "&#9829; Favourited" : "Add Favourite";
        html += "</button>";

        html += "</div>";

        return html;
    }

}


// 3. DATA (ARRAY OF OBJECTS)

const pets = [

    new Pet("Bruno", "Dog", "Labrador", "2 years", "bruno.jpg"),
    new Pet("Coco", "Dog", "Dachshund", "1 year", "coco-dachshund.jpg"),
    new Pet("Snowy", "Dog", "Puppy", "3 months", "snowy-puppy.jpg"),

    new Pet("Lunar", "Cat", "Persian Cat", "1 year", "Lunar.jpg"),
    new Pet("Mira", "Cat", "Siamese Cat", "2 years", "mira-siamese.jpg"),
    new Pet("Pearl", "Cat", "Persian Cat", "1 year", "pearl.jpg"),
    new Pet("Toffee", "Cat", "Cream Cat", "1 year", "toffee-cream-cat.jpg"),

    new Pet("Biscuit", "Rabbit", "Brown Rabbit", "8 months", "biscuit-rabbit.jpg"),
    new Pet("Pip", "Rabbit", "Lop Rabbit", "6 months", "pip-lop-rabbit.jpg"),
    new Pet("Snowball", "Rabbit", "White Rabbit", "1 year", "snowball.jpg")

];

const friends = [

    new Animal("Arctic Fox", "Wildlife", "Fox", "", "arctic-fox-friend.jpg"),
    new Animal("Red Panda", "Wildlife", "Red Panda", "", "red-panda-friend.jpg"),
    new Animal("Squirrel", "Wildlife", "Squirrel", "", "squirrel-friend.jpg"),
    new Animal("Little Owl", "Wildlife", "Owl", "", "tiny-owl-friend.jpg")

];


// 4. STATE VARIABLES

const favourites = [];
let showFavourites = false;
let sortPets = false;


// 5. PAGE ELEMENTS

const petGrid = document.getElementById("petGrid");
const chosenPet = document.getElementById("chosenPet");


// 6. CONTROLS CREATED USING JAVASCRIPT

const category = document.createElement("select");
category.id = "petCategory";
category.innerHTML =
    "<option value='All'>All Pets</option>" +
    "<option value='Dog'>Dogs</option>" +
    "<option value='Cat'>Cats</option>" +
    "<option value='Rabbit'>Rabbits</option>";
petGrid.before(category);

const sortButton = document.createElement("button");
sortButton.id = "sortButton";
sortButton.className = "button";
sortButton.innerHTML = "Sort A-Z";
petGrid.before(sortButton);

const favouriteButton = document.createElement("button");
favouriteButton.id = "favouriteButton";
favouriteButton.className = "button";
favouriteButton.innerHTML = "Show Favourites";
petGrid.before(favouriteButton);

const petCount = document.createElement("p");
petCount.id = "petCount";
petGrid.after(petCount);


// 7. FILL FORM DROPDOWN (only pets that are still available)

function fillDropdown() {

    const current = chosenPet.value;

    chosenPet.innerHTML = "<option value=''>Select a pet</option>";

    for (let pet of pets) {

        if (!pet.adopted) {
            const option = document.createElement("option");
            option.value = pet.name;
            option.text = pet.name + " (" + pet.breed + ")";
            chosenPet.appendChild(option);
        }
    }

    chosenPet.value = current;   // keep selection if still available
}


// 8. DISPLAY PETS (search + filter + sort)

function showPets() {

    const search = document.getElementById("petSearch").value.toLowerCase();
    const selectedCategory = category.value;

    // work on a COPY so the original order is never changed
    const list = pets.slice();

    if (sortPets) {
        list.sort(function (a, b) {
            return a.name.localeCompare(b.name);
        });
    }

    let output = "";
    let count = 0;

    for (let pet of list) {

        const searchMatch =
            pet.name.toLowerCase().includes(search) ||
            pet.breed.toLowerCase().includes(search) ||
            pet.type.toLowerCase().includes(search);

        const categoryMatch =
            selectedCategory === "All" || pet.type === selectedCategory;

        const isFavourite = favourites.includes(pet.name);

        const favouriteMatch = !showFavourites || isFavourite;

        if (searchMatch && categoryMatch && favouriteMatch) {
            output += pet.displayPet(isFavourite);
            count++;
        }
    }

    petGrid.innerHTML = output;
    petCount.innerHTML = "Pets found: " + count;
    document.getElementById("emptyPets").hidden = count !== 0;
}


// 9. SELECT A PET FOR ADOPTION

function selectPet(name) {

    chosenPet.value = name;
    document.getElementById("apply").scrollIntoView();
}


// 10. ADD / REMOVE FAVOURITE

function toggleFavourite(name) {

    const position = favourites.indexOf(name);

    if (position === -1) {
        favourites.push(name);
    } else {
        favourites.splice(position, 1);
    }

    showPets();
}


// 11. BUTTON EVENTS

sortButton.onclick = function () {

    sortPets = !sortPets;
    sortButton.innerHTML = sortPets ? "Show Original Order" : "Sort A-Z";

    showPets();
};

favouriteButton.onclick = function () {

    showFavourites = !showFavourites;
    favouriteButton.innerHTML = showFavourites ? "Show All Pets" : "Show Favourites";

    showPets();
};

document.getElementById("petSearch").onkeyup = showPets;
category.onchange = showPets;


// 12. WILDLIFE GALLERY CREATED USING JAVASCRIPT

const gallery = document.createElement("section");
gallery.id = "friends";
gallery.innerHTML =
    "<div class='section-heading'>" +
    "<h2>Our Wildlife Friends</h2>" +
    "<p>Wild animals belong in their natural habitats. This gallery is for viewing, not adoption.</p>" +
    "</div>";

const galleryCards = document.createElement("div");
galleryCards.className = "gallery";

for (let animal of friends) {
    galleryCards.innerHTML +=
        "<div class='pet-card'>" +
        "<img src='" + animal.image + "' alt='" + animal.name + "'>" +
        "<h3>" + animal.name + "</h3>" +
        "</div>";
}

gallery.appendChild(galleryCards);
document.getElementById("apply").before(gallery);


// 13. PROMISE WITH CALLBACK (can succeed OR fail)

function processApplication(callback) {

    return new Promise(function (resolve, reject) {

        setTimeout(function () {

            const isSuccess = Math.random() > 0.2;   // 80% success

            if (isSuccess) {
                callback();   // callback runs only on success
                resolve("Application processed successfully");
            } else {
                reject("Server is busy");
            }

        }, 1500);

    });
}


// 14. SUBMIT ADOPTION FORM

document.getElementById("adoptionForm").onsubmit = function (event) {

    event.preventDefault();

    const name = document.getElementById("applicantName").value;
    const age = Number(document.getElementById("applicantAge").value);
    const phone = document.getElementById("applicantPhone").value;
    const petName = chosenPet.value;

    const message = document.getElementById("formMessage");

    // validation
    if (age < 18) {
        message.textContent = "You must be at least 18 years old to adopt a pet.";
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        message.textContent = "Enter a valid 10-digit phone number.";
        return;
    }

    message.textContent = "Processing your application...";

    processApplication(function () {
        console.log("Application processing completed");
    })

    .then(function (result) {

        // mark pet as adopted
        for (let pet of pets) {
            if (pet.name === petName) {
                pet.adopted = true;
            }
        }

        message.textContent =
            "Thank you " + name + "! Your application for " + petName + " has been submitted.";

        document.getElementById("adoptionForm").reset();
        fillDropdown();
        showPets();

    })

    .catch(function (error) {

        message.textContent = "Could not submit: " + error + ". Please try again.";

    })

    .finally(function () {

        console.log("Application process ended");

    });

};


// 15. MOBILE MENU

document.getElementById("menuButton").onclick = function () {

    document.getElementById("mainNav").classList.toggle("open");
};


// 16. START WEBSITE

fillDropdown();
showPets();
