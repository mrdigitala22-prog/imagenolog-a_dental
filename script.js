const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const header = document.getElementById("header");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  const icon = menuBtn.querySelector("i");
  icon.classList.toggle("fa-bars");
  icon.classList.toggle("fa-xmark");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    const icon = menuBtn.querySelector("i");
    icon.classList.add("fa-bars");
    icon.classList.remove("fa-xmark");
  });
});

window.addEventListener("scroll", () => {
  header.style.top = window.scrollY > 80 ? "10px" : "18px";
});

const tabs = document.querySelectorAll(".tab");
const serviceCards = document.querySelectorAll(".service-card");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => item.classList.remove("active"));
    tab.classList.add("active");

    const filter = tab.dataset.filter;

    serviceCards.forEach((card) => {
      const category = card.dataset.category;
      card.style.display = filter === "todos" || filter === category ? "block" : "none";
    });
  });
});

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();
  const phoneNumber = "527352058766";

  const whatsappMessage = `Hola, mi nombre es ${name}.\nMe gustaría recibir información sobre: ${service}.\n\nMensaje:\n${message}`;
  const encodedMessage = encodeURIComponent(whatsappMessage);

  window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");
  contactForm.reset();
});

const elementsToReveal = document.querySelectorAll(
  ".section-header, .service-card, .about-image, .about-content, .location-card, .map-box, .contact-form-box, .contact-direct, .trust-item"
);

elementsToReveal.forEach((element) => element.classList.add("reveal"));

function revealOnScroll() {
  const windowHeight = window.innerHeight;

  elementsToReveal.forEach((element) => {
    const elementTop = element.getBoundingClientRect().top;
    if (elementTop < windowHeight - 80) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
