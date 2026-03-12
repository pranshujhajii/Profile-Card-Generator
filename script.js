//! 1. Select the target element
const appContainer = document.querySelector(".profile-card");
const generateButton = document.getElementById("generate-button");

//! 2. Create a new HTML element (document.createElement())
function createProfileCard() {
  //Create the profile card container
  const profileCard = document.createElement("div");
  // Add class name to div
  profileCard.className = "container";
  //Create an image element for the profile card
  const profileImage = document.createElement("img");
  // Add image to created image element
  profileImage.src = "";
  //Create the CardName
  const profileName = document.createElement("h2");
  profileName.className = "card-name";
  profileName.innerHTML = "Pranshu Jha";
  //Create a paragraph element
  const profileDescription = document.createElement("p");
  profileDescription.className = "card-intro";
  profileDescription.innerHTML =
    "A beginner Web Developer with experience in HTML, CSS & JavaScript(Basic)";
  //! 3. Add content to the element create (innerHTML/textContent)
  //! 4. Add classes or ids if needed
  //! 5. Append the element to build the structure
    profileCard.appendChild(profileImage);
    profileCard.appendChild(profileName);
    profileCard.appendChild(profileDescription);
    appContainer.appendChild(profileCard);
}
//! 5. Append the element to build the structure
//! 6. Append to the DOM (The user will on the page)
generateButton.addEventListener("click",createProfileCard);
