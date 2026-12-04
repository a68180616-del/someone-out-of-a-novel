// READING PROGRESS BAR

const progressBar = document.getElementById("progress");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;

  const pageHeight =
    document.documentElement.scrollHeight -
    window.innerHeight;

  const progress =
    (scrollTop / pageHeight) * 100;

  progressBar.style.width = progress + "%";
});


// MOBILE NAVIGATION

const menuToggle =
  document.getElementById("menuToggle");

const navigation =
  document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("active");
});


// CLOSE MENU AFTER CLICKING A LINK

const navigationLinks =
  navigation.querySelectorAll("a");

navigationLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("active");
  });
});


// SMOOTH SCROLLING

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", function (event) {
    const target = document.querySelector(
      this.getAttribute("href")
    );

    if (target) {
      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth"
      });
    }
  });
});
