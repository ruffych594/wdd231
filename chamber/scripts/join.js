// Join page: hidden timestamp and membership modals
// (menu and footer dates are handled by navigation.js and date.js)

// Hidden timestamp: when the form was loaded
document.querySelector("#timestamp").value = new Date().toISOString();

// Open the matching modal for each "Learn More" button
document.querySelectorAll(".info-link").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById(button.dataset.modal).showModal();
  });
});

// Close buttons and clicking the backdrop close the modal
document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.querySelector(".close-btn").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});
