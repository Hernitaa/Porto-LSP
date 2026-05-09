const sections = document.querySelectorAll("section, header");
const navLinks = document.querySelectorAll(".nav-menu a");
window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;

    if (pageYOffset >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active");
    }
  });
});

function filterProject(category) {
  const projects = document.querySelectorAll(".project");
  projects.forEach((project) => {
    if (
      category === "all" ||
      project.classList.contains(category)
    ) {
      project.style.display = "block";
    } else {
      project.style.display = "none";
    }
  });
}

const contactForm = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");
contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  successMessage.style.opacity = "1";

  contactForm.reset();

  setTimeout(() => {
    successMessage.style.opacity = "0";
  }, 3000);
});

function toggleMenu() {
  const menu = document.getElementById("menu");

  if (menu.style.display === "flex") {
    menu.style.display = "none";
  } else {
    menu.style.display = "flex";
  }
}
