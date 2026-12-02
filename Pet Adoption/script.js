
/* =====================================
   PET HAVEN
   JavaScript for End-Sem Project
===================================== */


// 1. ANIMAL CLASS

class Animal {

    constructor(name, type, breed, age, image) {
        this.name = name;
        this.type = type;
        this.breed = breed;
        this.age = age;
        this.image = image;
    }

}


// 2. PET CLASS USING INHERITANCE

class Pet extends Animal {

    constructor(name, type, breed, age, image) {
        super(name, type, breed, age, image);
    }

    displayPet() {

        return "<div class='pet-card'>" +
            "<img src='" + this.image + "'>" +
            "<h3>" + this.name + "</h3>" +
            "<p>" + this.type + "</p>" +
            "<p>" + this.breed + "</p>" +
            "<p>" + this.age + "</p>" +

            "<button onclick=\"selectPet('" + this.name + "')\">" +
            "Adopt " + this.name +
            "</button>" +

            "<button onclick=\"toggleFavourite('" + this.name + "')\">" +
            "Favourite" +
            "</button>" +

            "</div>";
    }

}


// 3. PET DATA

var pets = [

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


// 4. WILDLIFE FRIENDS

var friends = [

    new Animal("Arctic Fox", "Wildlife", "Fox", "", "arctic-fox-friend.jpg"),
    new Animal("Red Panda", "Wildlife", "Red Panda", "", "red-panda-friend.jpg"),
    new Animal("Squirrel", "Wildlife", "Squirrel", "", "squirrel-friend.jpg"),
    new Animal("Little Owl", "Wildlife", "Owl", "", "tiny-owl-friend.jpg")

];


// 5. VARIABLES

var favourites = [];
var showFavourites = false;
var sortPets = false;


// 6. ADD SEARCH CONTROLS USING JAVASCRIPT

var petGrid = document.getElementById("petGrid");

var category = document.createElement("select");
category.id = "petCategory";

category.innerHTML =
    "<option value='All'>All Pets</option>" +
    "<option value='Dog'>Dogs</option>" +
    "<option value='Cat'>Cats</option>" +
    "<option value='Rabbit'>Rabbits</option>";

petGrid.before(category);


// Sort button
var sortButton = document.createElement("button");
sortButton.innerHTML = "Sort A-Z";
sortButton.className = "button";

petGrid.before(sortButton);


// Favourite button
var favouriteButton = document.createElement("button");
favouriteButton.innerHTML = "Show Favourites";
favouriteButton.className = "button";

petGrid.before(favouriteButton);


// Pet count
var petCount = document.createElement("p");
petCount.id = "petCount";

petGrid.after(petCount);


// 7. ADD ALL PETS TO THE FORM DROPDOWN

var chosenPet = document.getElementById("chosenPet");

chosenPet.innerHTML = "<option value=''>Select a pet</option>";

for (var i = 0; i < pets.length; i++) {

    var option = document.createElement("option");

    option.value = pets[i].name;
    option.text = pets[i].name;

    chosenPet.appendChild(option);

}


// 8. DISPLAY PETS

function showPets() {

    var search = document.getElementById("petSearch").value.toLowerCase();
    var selectedCategory = category.value;

    var output = "";
    var count = 0;

    for (var i = 0; i < pets.length; i++) {

        var name = pets[i].name.toLowerCase();
        var breed = pets[i].breed.toLowerCase();
        var type = pets[i].type.toLowerCase();

        var searchMatch =
            name.indexOf(search) != -1 ||
            breed.indexOf(search) != -1 ||
            type.indexOf(search) != -1;

        var categoryMatch =
            selectedCategory == "All" ||
            pets[i].type == selectedCategory;

        var favouriteMatch =
            showFavourites == false ||
            favourites.indexOf(pets[i].name) != -1;

        if (searchMatch && categoryMatch && favouriteMatch) {

            output += pets[i].displayPet();

            count++;
        }
    }

    petGrid.innerHTML = output;

    petCount.innerHTML = "Pets available: " + count;

    if (count == 0) {
        document.getElementById("emptyPets").hidden = false;
    } else {
        document.getElementById("emptyPets").hidden = true;
    }

}


// 9. SELECT A PET

function selectPet(name) {

    chosenPet.value = name;

    document.getElementById("apply").scrollIntoView();

}


// 10. ADD OR REMOVE FAVOURITES

function toggleFavourite(name) {

    var position = favourites.indexOf(name);

    if (position == -1) {

        favourites.push(name);

    } else {

        favourites.splice(position, 1);
    }

    showPets();

}


// 11. SORT PETS ALPHABETICALLY

sortButton.onclick = function() {

    sortPets = !sortPets;

    if (sortPets == true) {

        // Arrange pet names in alphabetical order
        for (var i = 0; i < pets.length; i++) {

            for (var j = i + 1; j < pets.length; j++) {

                if (pets[i].name > pets[j].name) {

                    var temp = pets[i];

                    pets[i] = pets[j];
                    pets[j] = temp;
                }
            }
        }

        sortButton.innerHTML = "Sorted A-Z";

    } else {

        sortButton.innerHTML = "Sort A-Z";
    }

    showPets();

};


// 12. SHOW FAVOURITES

favouriteButton.onclick = function() {

    showFavourites = !showFavourites;

    if (showFavourites == true) {
        favouriteButton.innerHTML = "Show All Pets";
    } else {
        favouriteButton.innerHTML = "Show Favourites";
    }

    showPets();

};


// 13. SEARCH AND FILTER EVENTS

document.getElementById("petSearch").onkeyup = showPets;

category.onchange = showPets;


// 14. CREATE WILDLIFE GALLERY USING JAVASCRIPT

var gallery = document.createElement("section");

gallery.id = "friends";

gallery.innerHTML =
    "<h2>Our Wildlife Friends</h2>" +
    "<p>Wild animals belong in their natural habitats.</p>";

var galleryCards = document.createElement("div");

galleryCards.style.display = "flex";
galleryCards.style.flexWrap = "wrap";
galleryCards.style.justifyContent = "center";

for (var i = 0; i < friends.length; i++) {

    galleryCards.innerHTML +=
        "<div class='pet-card'>" +
        "<img src='" + friends[i].image + "'>" +
        "<h3>" + friends[i].name + "</h3>" +
        "</div>";
}

gallery.appendChild(galleryCards);

document.getElementById("apply").before(gallery);


// 15. PROMISE FOR APPLICATION PROCESSING

function processApplication(callback) {

    return new Promise(function(resolve, reject) {

        setTimeout(function() {

            callback();

            resolve("Application processed successfully");

        }, 1500);

    });

}


// 16. SUBMIT ADOPTION FORM

document.getElementById("adoptionForm").onsubmit = function(event) {

    event.preventDefault();

    var name = document.getElementById("applicantName").value;
    var pet = chosenPet.value;

    var message = document.getElementById("formMessage");

    message.innerHTML = "Processing your application...";

    processApplication(function() {
        console.log("Application processing completed");
    })

    .then(function(result) {

        message.innerHTML =
            "Thank you " + name +
            "! Your application for " + pet +
            " has been submitted.";

    })

    .catch(function(error) {

        message.innerHTML = "Something went wrong.";

    })

    .finally(function() {

        console.log("Application process ended");

    });

};


// 17. MOBILE MENU

document.getElementById("menuButton").onclick = function() {

    document.getElementById("mainNav").classList.toggle("open");

};


// 18. START WEBSITE

showPets();
