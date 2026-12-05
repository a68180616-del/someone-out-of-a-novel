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

/* THE FIRST QUESTION — INTERACTIVE EXPERIENCE */

document.addEventListener("DOMContentLoaded", () => {

  // Reveal elements as they enter the screen
  const revealItems = document.querySelectorAll(
    ".chapter, .gothic-note, .chapter-label"
  );

  revealItems.forEach(item => {
    item.classList.add("reveal");
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15
  });

  revealItems.forEach(item => observer.observe(item));


  // Smooth scrolling
  document.documentElement.style.scrollBehavior = "smooth";


  // Secret message interaction
  document.querySelectorAll(".gothic-whisper").forEach(secret => {
    secret.style.cursor = "pointer";
    secret.title = "There is more to this.";

    secret.addEventListener("click", () => {
      secret.textContent =
        secret.textContent === "I'm watching uhh."
          ? "Somewhere between fiction and reality, you became my favourite plot."
          : "I'm watching uhh.";
    });
  });


  // Subtle mouse glow
  const glow = document.createElement("div");
  glow.className = "cursor-glow";
  document.body.appendChild(glow);

  document.addEventListener("mousemove", event => {
    glow.style.left = event.clientX + "px";
    glow.style.top = event.clientY + "px";
  });

});
