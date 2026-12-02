
/* PET HAVEN - JavaScript */

// Pet details
var pets = [
    ["Bruno", "Dog", "Labrador", "2 years", "bruno.jpg"],
    ["Coco", "Dog", "Dachshund", "1 year", "coco-dachshund.jpg"],
    ["Snowy", "Dog", "Puppy", "3 months", "snowy-puppy.jpg"],

    ["Lunar", "Cat", "Persian Cat", "1 year", "Lunar.jpg"],
    ["Mira", "Cat", "Siamese Cat", "2 years", "mira-siamese.jpg"],
    ["Pearl", "Cat", "Persian Cat", "1 year", "pearl.jpg"],
    ["Toffee", "Cat", "Cream Cat", "1 year", "toffee-cream-cat.jpg"],

    ["Biscuit", "Rabbit", "Brown Rabbit", "8 months", "biscuit-rabbit.jpg"],
    ["Pip", "Rabbit", "Lop Rabbit", "6 months", "pip-lop-rabbit.jpg"],
    ["Snowball", "Rabbit", "White Rabbit", "1 year", "snowball.jpg"]
];

// Favourite pets
var favourites = [];

// Show only favourite pets or all pets
var showFavouriteOnly = false;

// Sorting order
var alphabeticalOrder = false;


// Create pet count
var petCount = document.createElement("p");
petCount.id = "petCount";

document.getElementById("petGrid").before(petCount);


// Create sort button
var sortButton = document.createElement("button");
sortButton.innerHTML = "Sort A-Z";
sortButton.className = "button";

document.getElementById("petGrid").before(sortButton);


// Create favourite filter button
var favouriteButton = document.createElement("button");
favouriteButton.innerHTML = "Show Favourites";
favouriteButton.className = "button";

document.getElementById("petGrid").before(favouriteButton);


// Display pets
function showPets() {

    var search = document.getElementById("petSearch").value.toLowerCase();
    var category = document.getElementById("petType").value;

    var output = "";
    var count = 0;

    // Copy pet list
    var displayedPets = pets.slice();

    // Sort pets alphabetically
    if (alphabeticalOrder == true) {

        for (var i = 0; i < displayedPets.length; i++) {

            for (var j = i + 1; j < displayedPets.length; j++) {

                if (displayedPets[i][0] > displayedPets[j][0]) {

                    var temp = displayedPets[i];

                    displayedPets[i] = displayedPets[j];
                    displayedPets[j] = temp;
                }
            }
        }
    }

    // Search and filter
    for (var i = 0; i < displayedPets.length; i++) {

        var name = displayedPets[i][0].toLowerCase();
        var type = displayedPets[i][1].toLowerCase();
        var breed = displayedPets[i][2].toLowerCase();

        var matchesSearch =
            name.indexOf(search) != -1 ||
            type.indexOf(search) != -1 ||
            breed.indexOf(search) != -1;

        var matchesCategory =
            category == "All" ||
            displayedPets[i][1] == category;

        var matchesFavourite =
            showFavouriteOnly == false ||
            favourites.indexOf(displayedPets[i][0]) != -1;

        if (matchesSearch && matchesCategory && matchesFavourite) {

            output += "<div class='pet-card'>";

            output += "<img src='" + displayedPets[i][4] + "'>";
            output += "<h3>" + displayedPets[i][0] + "</h3>";
            output += "<p>" + displayedPets[i][1] + "</p>";
            output += "<p>" + displayedPets[i][2] + "</p>";
            output += "<p>" + displayedPets[i][3] + "</p>";

            output += "<button onclick=\"selectPet('" +
                displayedPets[i][0] + "')\">";

            output += "Adopt " + displayedPets[i][0];
            output += "</button>";

            output += "<button onclick=\"toggleFavourite('" +
                displayedPets[i][0] + "')\">";

            if (favourites.indexOf(displayedPets[i][0]) != -1) {
                output += "Remove Favourite";
            } else {
                output += "Add Favourite";
            }

            output += "</button>";

            output += "</div>";

            count++;
        }
    }

    document.getElementById("petGrid").innerHTML = output;

    // Display number of pets
    petCount.innerHTML = "Pets available: " + count;

    // Display message if no pets match
    if (count == 0) {
        document.getElementById("emptyPets").hidden = false;
    } else {
        document.getElementById("emptyPets").hidden = true;
    }
}


// Select pet for adoption
function selectPet(name) {

    document.getElementById("chosenPet").value = name;

    document.getElementById("apply").scrollIntoView();
}


// Add or remove favourite
function toggleFavourite(name) {

    var position = favourites.indexOf(name);

    if (position == -1) {

        favourites.push(name);

    } else {

        favourites.splice(position, 1);
    }

    showPets();
}


// Sort pets
sortButton.onclick = function() {

    alphabeticalOrder = !alphabeticalOrder;

    if (alphabeticalOrder == true) {
        sortButton.innerHTML = "Show Original Order";
    } else {
        sortButton.innerHTML = "Sort A-Z";
    }

    showPets();
};


// Show favourites
favouriteButton.onclick = function() {

    showFavouriteOnly = !showFavouriteOnly;

    if (showFavouriteOnly == true) {
        favouriteButton.innerHTML = "Show All Pets";
    } else {
        favouriteButton.innerHTML = "Show Favourites";
    }

    showPets();
};


// Search pets
document.getElementById("petSearch").onkeyup = showPets;


// Filter by animal type
document.getElementById("petType").onchange = showPets;


// Promise for application processing
function processApplication() {

    return new Promise(function(resolve) {

        setTimeout(function() {

            resolve("Application processed");

        }, 1500);

    });
}


// Submit adoption form
document.getElementById("adoptionForm").onsubmit = async function(event) {

    event.preventDefault();

    var name = document.getElementById("applicantName").value;
    var pet = document.getElementById("chosenPet").value;

    var message = document.getElementById("formMessage");

    message.innerHTML = "Processing your application...";

    await processApplication();

    message.innerHTML =
        "Thank you " + name +
        "! Your application for " + pet +
        " has been submitted.";

};


// Mobile menu
document.getElementById("menuButton").onclick = function() {

    document.getElementById("mainNav").classList.toggle("open");

};


// Start website
showPets();
