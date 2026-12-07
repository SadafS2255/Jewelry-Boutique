// Select the jewelry care button and tips
const button = document.querySelector("#careButton");
const tips = document.querySelector("#careTips");

// Show or hide the tips when clicked
button.addEventListener("click", function () {
const isHidden = tips.classList.toggle("hidden");
button.setAttribute("aria-expanded", String(!isHidden));
});