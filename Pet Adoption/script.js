
/* Pet Haven JavaScript */

// Pet information
var pets = [
    ["Bruno", "Dog", "Labrador", "2 years", "bruno.jpg"],
    ["Coco", "Dog", "Dachshund", "1 year", "coco-dachshund.jpg"],
    ["Snowy", "Dog", "Puppy", "3 months", "snowy-puppy.jpg"],

    ["Lunar", "Cat", "Persian Cat", "1 year", "Lunar.jpg"],
    ["Mira", "Cat", "Siamese Cat", "2 years", "mira-siamese.jpg"],
    ["Toffee", "Cat", "Cream Cat", "1 year", "toffee-cream-cat.jpg"],
    ["Pearl", "Cat", "Persian Cat", "1 year", "pearl.jpg"],

    ["Biscuit", "Rabbit", "Brown Rabbit", "8 months", "biscuit-rabbit.jpg"],
    ["Pip", "Rabbit", "Lop Rabbit", "6 months", "pip-lop-rabbit.jpg"],
    ["Snowball", "Rabbit", "White Rabbit", "1 year", "snowball.jpg"]
];

// Display pets
function showPets() {
    var search = document.getElementById("petSearch").value.toLowerCase();
    var type = document.getElementById("petType").value;
    var output = "";
    var count = 0;

    for (var i = 0; i < pets.length; i++) {

        var name = pets[i][0].toLowerCase();
        var animal = pets[i][1].toLowerCase();
        var breed = pets[i][2].toLowerCase();

        if ((name.indexOf(search) != -1 ||
             animal.indexOf(search) != -1 ||
             breed.indexOf(search) != -1) &&
             (type == "All" || pets[i][1] == type)) {

            output += "<div class='pet-card'>";

            output += "<img src='" + pets[i][4] + "'>";
            output += "<h3>" + pets[i][0] + "</h3>";
            output += "<p>" + pets[i][1] + "</p>";
            output += "<p>" + pets[i][2] + "</p>";
            output += "<p>" + pets[i][3] + "</p>";

            output += "<button onclick=\"selectPet('" + pets[i][0] + "')\">";
            output += "Adopt " + pets[i][0];
            output += "</button>";

            output += "</div>";

            count++;
        }
    }

    document.getElementById("petGrid").innerHTML = output;

    if (count == 0) {
        document.getElementById("emptyPets").hidden = false;
    } else {
        document.getElementById("emptyPets").hidden = true;
    }
}

// Select a pet
function selectPet(name) {
    document.getElementById("chosenPet").value = name;
    document.getElementById("apply").scrollIntoView();
}

// Add pet names to the dropdown
function addPetNames() {
    for (var i = 0; i < pets.length; i++) {
        var option = document.createElement("option");

        option.value = pets[i][0];
        option.text = pets[i][0];

        document.getElementById("chosenPet").appendChild(option);
    }
}

// Submit the adoption form
document.getElementById("adoptionForm").onsubmit = function(event) {

    event.preventDefault();

    var name = document.getElementById("applicantName").value;
    var pet = document.getElementById("chosenPet").value;

    document.getElementById("formMessage").innerHTML =
        "Thank you " + name + "! Your application for " + pet + " has been submitted.";

    document.getElementById("adoptionForm").reset();
};

// Search pets
document.getElementById("petSearch").onkeyup = showPets;

// Filter pets
document.getElementById("petType").onchange = showPets;

// Mobile menu
document.getElementById("menuButton").onclick = function() {
    document.getElementById("mainNav").classList.toggle("open");
};

// Start the website
addPetNames();
showPets();
