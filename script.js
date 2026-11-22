function sayHello() {
  document.getElementById("message").textContent = "Hello! Button kaam kar raha hai 🎉";
}

const links = document.querySelectorAll("nav a");
const sections = document.querySelectorAll("section");

function setActive() {
  let current = sections[0].id;
  sections.forEach(function (s) {
    if (window.scrollY >= s.offsetTop - 150) {
      current = s.id;
    }
  });
  links.forEach(function (a) {
    a.classList.toggle("active", a.getAttribute("href") === "#" + current);
  });
}

window.addEventListener("scroll", setActive);
setActive();