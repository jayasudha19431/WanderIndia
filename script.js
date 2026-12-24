// Select the Explore button
const exploreButton = document.querySelector("button");

// Select the destination section
const destinationSection = document.querySelector(".destinations");

// When the button is clicked
exploreButton.addEventListener("click", function() {

    destinationSection.scrollIntoView({
        behavior: "smooth"
    });

});
