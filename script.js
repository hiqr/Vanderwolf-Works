const selectedFilters = new Set();

const container =
document.getElementById("selectedFilters");

const cards =
document.querySelectorAll(".art-card");

const searchInput =
document.getElementById("searchInput");

document
.querySelectorAll(".filter-btn")
.forEach(button => {

button.addEventListener("click", () => {

const filter =
button.dataset.filter;

selectedFilters.add(filter);

renderFilters();

filterGallery();

});

});

function renderFilters(){

container.innerHTML = "";

selectedFilters.forEach(filter=>{

const chip =
document.createElement("div");

chip.className =
`search-chip ${filter}`;

chip.innerHTML = `
${filter}
<span class="remove-chip">
×
</span>
`;

chip
.querySelector(".remove-chip")
.addEventListener("click", () => {

selectedFilters.delete(filter);

renderFilters();

filterGallery();

});

container.appendChild(chip);

});

}

function filterGallery(){

const text =
searchInput.value
.toLowerCase()
.trim();

cards.forEach(card=>{

const title =
card.dataset.title.toLowerCase();

const tags =
card.dataset.tags.split(" ");

const matchesText =
title.includes(text);

const matchesFilter =
selectedFilters.size === 0 ||
[...selectedFilters]
.every(tag => tags.includes(tag));

card.style.display =
(matchesText && matchesFilter)
? "block"
: "none";

});

}

searchInput.addEventListener(
"input",
filterGallery
);