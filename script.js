const searchInput = document.getElementById("searchInput");
const blogCards = document.querySelectorAll(".blog-card");
const filterButtons = document.querySelectorAll(".filter-btn");

searchInput.addEventListener("input", function () {

    const searchText = searchInput.value.toLowerCase();

    blogCards.forEach(function (card) {

        const title = card.querySelector("h3").textContent.toLowerCase();
        const description = card.querySelector("p").textContent.toLowerCase();

        if (title.includes(searchText) || description.includes(searchText)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});


filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const category = button.dataset.category;

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        blogCards.forEach(function (card) {

            if (category === "All" || card.dataset.category === category) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

});


const modal = document.getElementById("articleModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const closeModal = document.getElementById("closeModal");

const readButtons = document.querySelectorAll(".read-btn");

readButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        modalTitle.textContent = button.dataset.title;
        modalDescription.textContent = button.dataset.description;

        modal.style.display = "flex";

    });

});


closeModal.addEventListener("click", function () {
    modal.style.display = "none";
});


modal.addEventListener("click", function (event) {
    if (event.target === modal) {
        modal.style.display = "none";
    }
});
