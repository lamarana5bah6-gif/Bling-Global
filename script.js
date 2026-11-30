// BLING GLOBAL — navigation, footer year and WhatsApp project enquiry

const menuButton = document.querySelector('.menu');
const nav = document.querySelector('nav');
if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', open);
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open menu');
  }));
}

const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

/* BLING GLOBAL — Contact form to WhatsApp
   This opens WhatsApp with a pre-filled message.
   The visitor reviews it and presses Send in WhatsApp.
*/
(function () {
  const form = document.getElementById("bg-enquiry-form");
  if (!form) return;

  const error = document.getElementById("bg-form-error");
  const whatsappNumber = "23275882009";

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    error.textContent = "";

    if (!form.reportValidity()) return;

    const name = document.getElementById("bg-name").value.trim();
    const business = document.getElementById("bg-business").value.trim() || "Not provided";
    const service = document.getElementById("bg-service").value;
    const message = document.getElementById("bg-message").value.trim();

    const text = [
      "Hello BLING GLOBAL, I'd like to make a project enquiry.",
      "",
      "Name: " + name,
      "Business: " + business,
      "Service: " + service,
      "Project details: " + message
    ].join("\n");

    const url = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(text);
    const opened = window.open(url, "_blank", "noopener,noreferrer");

    if (!opened) {
      error.textContent = "Your browser blocked the new tab. Please use the WhatsApp number shown beside this form.";
    }
  });
})();
