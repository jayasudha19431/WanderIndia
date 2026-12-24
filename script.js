const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");

const destinationCards = document.querySelectorAll(".card");

// Search destinations
function searchDestinations() {

    const searchText = searchInput.value.toLowerCase().trim();

    let found = 0;

    destinationCards.forEach(function(card) {

        const destinationName = card.innerText.toLowerCase();

        if (destinationName.includes(searchText)) {

            card.style.display = "block";
            found++;

        } else {

            card.style.display = "none";

        }

    });

    // Show message if no destination is found
    let message = document.getElementById("noResults");

    if (!message) {
        message = document.createElement("p");
        message.id = "noResults";
        message.style.marginTop = "20px";
        message.style.color = "#b54d32";

        document.querySelector(".destinations")
            .appendChild(message);
    }

    if (found === 0) {
        message.textContent = "No destinations found. Try another search!";
    } else {
        message.textContent = "";
    }
}

// Search button click
searchButton.addEventListener("click", searchDestinations);

// Search using Enter key
searchInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        searchDestinations();
    }

});
