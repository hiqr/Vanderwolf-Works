const selectedFilters = new Set();

const container =
document.getElementById("selectedFilters");

const gallery =
document.getElementById("gallery");

const sampleCards =
[...gallery.querySelectorAll(".art-card")];

for (let index = sampleCards.length; index < 20; index++) {
gallery.appendChild(
sampleCards[index % sampleCards.length].cloneNode(true)
);
}

const cards =
gallery.querySelectorAll(".art-card");

const searchInput =
document.getElementById("searchInput");

const showMoreButton =
document.querySelector(".show-more");

let visibleCardCount = 10;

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

cards.forEach((card, index)=>{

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
(index < visibleCardCount && matchesText && matchesFilter)
? "block"
: "none";

});

}

searchInput.addEventListener(
"input",
filterGallery
);

showMoreButton.addEventListener("click", () => {
visibleCardCount = cards.length;
showMoreButton.hidden = true;
filterGallery();
});

filterGallery();