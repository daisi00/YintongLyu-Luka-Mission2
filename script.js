// Variables declared with const and let
const artworkNames = [
  "Cottage in the Snow",
  "Volcano",
  "Water Drop",
  "Creating with Little Artists",
];

const artButton = document.getElementById("art-button");
const artMessage = document.getElementById("art-message");
const talentButton = document.querySelector("#talent-button");
const talentMessage = document.querySelector("#talent-message");
const tennisImage = document.getElementById("tennis-image");

let talentIsShowing = false;

// Function using a loop
function countArtStories() {
  let artworkCount = 0;

  for (let i = 0; i < artworkNames.length; i++) {
    artworkCount = artworkCount + 1;
  }

  if (artworkCount >= 4) {
    artMessage.textContent = `There are ${artworkCount} art stories in this collection.`;
  } else {
    artMessage.textContent = "There are fewer than four art stories.";
  }
}

// Function using DOM values and styles
function changeTalentDisplay() {
  if (talentIsShowing === false) {
    tennisImage.style.display = "block";
    talentMessage.textContent = "TENNIS!";
    talentButton.textContent = "Hide the evidence";
    talentIsShowing = true;
  } else {
    tennisImage.style.display = "none";
    talentMessage.textContent = "The photograph is currently hidden.";
    talentButton.textContent = "Show the evidence";
    talentIsShowing = false;
  }
}

// Click events added with event listeners
artButton.addEventListener("click", countArtStories);
talentButton.addEventListener("click", changeTalentDisplay);
