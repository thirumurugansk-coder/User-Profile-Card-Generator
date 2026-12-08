const form = document.getElementById("profile-form");
const nameInput = document.getElementById("name");
const bioInput = document.getElementById("bio");
const imageInput = document.getElementById("image-url");
const bioCount = document.getElementById("bio-count");
const message = document.getElementById("form-message");
const createButton = document.getElementById("create-button");
const profileCard = document.getElementById("profile-card");

function showMessage(text, isError = false) {
  message.textContent = text;
  message.classList.toggle("error", isError);
}

function showProfile(profile) {
  profileCard.classList.remove("empty-card");
  profileCard.replaceChildren();

  const top = document.createElement("div");
  top.className = "card-topline";
  const topText = document.createElement("span");
  topText.textContent = "PROFILE / 001";
  const topMark = document.createElement("span");
  topMark.textContent = "✳";
  top.append(topText, topMark);

  const image = document.createElement("img");
  image.className = "avatar";
  image.src = profile.image_url;
  image.alt = "Profile image for " + profile.name;
  image.referrerPolicy = "no-referrer";
  image.addEventListener("error", () => {
    image.alt = "Profile image could not be loaded";
    image.style.display = "none";
  });

  const name = document.createElement("h3");
  name.className = "profile-name";
  // textContent safely displays user input instead of interpreting it as HTML.
  name.textContent = profile.name;

  const bio = document.createElement("p");
  bio.className = "profile-bio";
  bio.textContent = profile.bio;

  const bottom = document.createElement("div");
  bottom.className = "card-bottom";
  const bottomText = document.createElement("span");
  bottomText.textContent = "PROFILE STUDIO";
  const bottomMark = document.createElement("span");
  bottomMark.textContent = "✦";
  bottom.append(bottomText, bottomMark);

  profileCard.append(top, image, name, bio, bottom);
}

async function submitProfile(event) {
  event.preventDefault();
  showMessage("");

  const profileData = {
    name: nameInput.value,
    bio: bioInput.value,
    image_url: imageInput.value
  };

  createButton.disabled = true;
  try {
    const response = await fetch("/profile", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(profileData)
    });
    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || "Please check your details and try again.");
    }
    showProfile(result.profile);
    showMessage(result.message);
  } catch (error) {
    showMessage(error.message, true);
  } finally {
    createButton.disabled = false;
  }
}

bioInput.addEventListener("input", () => {
  bioCount.textContent = `${bioInput.value.length} / 300`;
});
form.addEventListener("submit", submitProfile);
