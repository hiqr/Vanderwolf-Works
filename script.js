const selectedFilters = new Set();

const container =
document.getElementById("selectedFilters");

const gallery =
document.getElementById("gallery");

const sampleCards =
[...gallery.querySelectorAll(".art-card")];

const artworkImages = [
  "images/character.jpg",
  "images/character1.jpg",
  "images/character10.jpg",
  "images/character11.jpg",
  "images/character2.jpg",
  "images/character5.jpg",
  "images/character6.jpg",
  "images/character9.jpg",
  "images/characters1.jpg",
  "images/characters10.jpg",
  "images/characters11.jpg",
  "images/characters12.jpg",
  "images/characters14.jpg",
  "images/characters15.jpg",
  "images/characters17.jpg",
  "images/characters19.jpg",
  "images/characters2.jpg",
  "images/characters20.jpg",
  "images/characters3.jpg",
  "images/characters4.jpg",
  "images/characters5.jpg",
  "images/characters6.jpg",
  "images/characters7.jpg",
  "images/characters8.jpg",
  "images/characters9.jpg",
  "images/charactersmultiple.jpg",
  "images/environment%20comm.jpg",
  "images/environment%20comm2.jpg",
  "images/espurr.jpg",
  "images/p4.jpg",
  "images/portrait.jpg",
  "images/sun%20moon.jpg",
  "images/traditionalcharacter.jpg"
];

const galleryCardCount = 40;

for (let index = sampleCards.length; index < galleryCardCount; index++) {
gallery.appendChild(
sampleCards[index % sampleCards.length].cloneNode(true)
);
}

const cards =
gallery.querySelectorAll(".art-card");

cards.forEach((card, index) => {
const imagePath = artworkImages[index % artworkImages.length];
const category = imagePath.includes("environment") ? "environment" : "character";
const filterTag = category === "environment" ? "environments" : "characters";

card.querySelector(".image").src = imagePath;
card.querySelector("h3").textContent = category.toUpperCase();
card.dataset.title = category;
card.dataset.tags = filterTag;

const tags = card.querySelector(".tags");
const tag = document.createElement("span");
tag.className = `tag ${filterTag}`;
tag.textContent = category;
tags.textContent = "";
tags.appendChild(tag);
});

const searchInput =
document.getElementById("searchInput");

const showMoreButton =
document.querySelector(".show-more");

let visibleCardCount = 20;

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