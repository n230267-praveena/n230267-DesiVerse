// 1. Welcome message
console.log("Welcome to DesiVerse!");

// 2. Explore button interaction
const exploreButton = document.querySelector(".hero-btn");

exploreButton.addEventListener("click", function() {
    console.log("Let's explore India!");
});

// 3. Change hero heading when clicked
const heroHeading = document.querySelector("#home h2");

heroHeading.addEventListener("click", function() {
    heroHeading.textContent = "India Has Endless Stories!";
});

// 4. Category card interaction
const cards = document.querySelectorAll(".category-card");

cards.forEach(function(card) {
    card.addEventListener("click", function() {
        const categoryName = card.querySelector("h3").textContent;

        alert("Welcome to " + categoryName + "!");
    });
});

// 5. Footer current year
const footer = document.querySelector("footer");

footer.innerHTML =
    "<p>&copy; " + new Date().getFullYear() +
    " DesiVerse. All rights reserved.</p>";
    // Contact Form Submission

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;

    alert("Thank you, " + name + "! Your message has been received.");

    contactForm.reset();
});