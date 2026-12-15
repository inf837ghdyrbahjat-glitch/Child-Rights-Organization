// Open and close the mobile navigation menu.
const menu = document.querySelector("#menu");
const nav = document.querySelector("#nav");
if (menu) menu.addEventListener("click", () => nav.classList.toggle("open"));

// Check the contact form fields before showing a confirmation.
const form = document.querySelector("#contact-form");
if (form) {
  form.addEventListener("submit", function(event) {
    event.preventDefault();
    document.querySelector("#status").textContent =
      "Thank you. The form is valid (demo only; no message was sent).";
    form.reset();
  });
}