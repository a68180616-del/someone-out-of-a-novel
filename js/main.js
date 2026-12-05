/* =========================================
   THE FIRST QUESTION
   INTERACTIVE EXPERIENCE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const body = document.body;

  /* READING PROGRESS */

  const progressBar = document.getElementById("progress");

  function updateProgress() {
    if (!progressBar) return;

    const pageHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    const progress = pageHeight > 0
      ? (window.scrollY / pageHeight) * 100
      : 0;

    progressBar.style.width = progress + "%";
  }

  window.addEventListener("scroll", updateProgress);
  updateProgress();


  /* MOBILE NAVIGATION */

  const menuToggle = document.getElementById("menuToggle");
  const navigation = document.getElementById("navigation");

  if (menuToggle && navigation) {

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("active");

      menuToggle.setAttribute("aria-expanded", isOpen);
      menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navigation.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });

  }


  /* SMOOTH PAGE NAVIGATION */

  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

      const selector = link.getAttribute("href");
      if (!selector || selector === "#") return;

      const target = document.querySelector(selector);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }

    });

  });


  /* CHAPTER REVEALS */

  const revealItems = document.querySelectorAll(
    ".chapter, .intro, .interlude, .ending, .gothic-note"
  );

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if ("IntersectionObserver" in window && !reduceMotion) {

    revealItems.forEach(item => {
      item.classList.add("reveal");
    });

    const revealObserver = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }

      });

    }, {
      threshold: 0.12
    });

    revealItems.forEach(item => revealObserver.observe(item));

  }


  /* SECRET MESSAGE */

  document.querySelectorAll(".gothic-whisper").forEach(secret => {

    const originalText = secret.textContent.trim();

    const hiddenText =
      "Somewhere between fiction and reality, you became my favourite plot.";

    secret.style.cursor = "pointer";
    secret.setAttribute("role", "button");
    secret.setAttribute("tabindex", "0");
    secret.setAttribute("aria-label", "Reveal a hidden message");

    function revealSecret() {

      secret.textContent =
        secret.textContent.trim() === originalText
          ? hiddenText
          : originalText;

    }

    secret.addEventListener("click", revealSecret);

    secret.addEventListener("keydown", event => {

      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        revealSecret();
      }

    });

  });


  /* PHOTOGRAPH LIGHTBOX */

  const bookImage = document.querySelector(".book-memory img");

  if (bookImage) {

    const lightbox = document.createElement("div");
    lightbox.className = "image-lightbox";

    lightbox.innerHTML = `
      <button class="lightbox-close" aria-label="Close image">×</button>
      <img src="${bookImage.src}" alt="${bookImage.alt}">
      <p> A MEMORY BETWEEN THE PAGES </p>
    `;

    body.appendChild(lightbox);

    function openImage() {
      lightbox.classList.add("active");
      body.classList.add("lightbox-open");
    }

    function closeImage() {
      lightbox.classList.remove("active");
      body.classList.remove("lightbox-open");
    }

    bookImage.addEventListener("click", openImage);

    lightbox.querySelector(".lightbox-close")
      .addEventListener("click", closeImage);

    lightbox.addEventListener("click", event => {
      if (event.target === lightbox) {
        closeImage();
      }
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeImage();
      }
    });

  }


  /* FLOATING CHAPTER NAVIGATOR */

  const chapters = document.querySelectorAll(
    "main .chapter"
  );

  if (chapters.length > 0) {

    const navigator = document.createElement("aside");
    navigator.className = "chapter-navigator";

    navigator.innerHTML = `
      <button class="navigator-toggle" aria-label="Toggle chapter navigator">
        ☷
      </button>
      <div class="navigator-panel">
        <p>THE PAGES</p>
        <div class="navigator-links"></div>
      </div>
    `;

    body.appendChild(navigator);

    const linksContainer =
      navigator.querySelector(".navigator-links");

    chapters.forEach((chapter, index) => {

      const heading = chapter.querySelector("h2");
      const label = chapter.querySelector(".chapter-label span:last-child");

      const title = heading
        ? heading.textContent.trim()
        : label
          ? label.textContent.trim()
          : "Page " + (index + 1);

      const link = document.createElement("button");

      link.className = "navigator-link";
      link.textContent = title;
      link.setAttribute("aria-label", "Go to " + title);

      link.addEventListener("click", () => {
        chapter.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      });

      linksContainer.appendChild(link);

    });

    const toggle = navigator.querySelector(".navigator-toggle");

    toggle.addEventListener("click", () => {
      navigator.classList.toggle("expanded");
    });

    const chapterObserver = new IntersectionObserver(entries => {

      entries.forEach(entry => {

        if (entry.isIntersecting) {

          const index = Array.from(chapters).indexOf(entry.target);

          linksContainer.querySelectorAll("button").forEach((link, i) => {
            link.classList.toggle("current", i === index);
          });

        }

      });

    }, {
      threshold: 0.35
    });

    chapters.forEach(chapter => {
      chapterObserver.observe(chapter);
    });

  }


  /* SUBTLE MOUSE LIGHT */

  if (window.matchMedia("(pointer: fine)").matches) {

    const glow = document.createElement("div");
    glow.className = "cursor-glow";

    body.appendChild(glow);

    document.addEventListener("mousemove", event => {

      glow.style.left = event.clientX + "px";
      glow.style.top = event.clientY + "px";

    });

  }


  /* HERO PARALLAX */

  const heroContent = document.querySelector(".hero-content");

  if (heroContent && !reduceMotion) {

    window.addEventListener("scroll", () => {

      const scroll = window.scrollY;

      if (scroll < window.innerHeight) {
        heroContent.style.transform =
          `translateY(${scroll * 0.18}px)`;

        heroContent.style.opacity =
          Math.max(0, 1 - scroll / window.innerHeight);
      }

    }, { passive: true });

  }


  /* PAGE LOADED */

  body.classList.add("experience-ready");

});
// CINEMATIC OPENING SCREEN

const openingScreen =
  document.getElementById("openingScreen");

const enterStory =
  document.getElementById("enterStory");

if (openingScreen && enterStory) {
  document.body.classList.add("opening-active");

  enterStory.addEventListener("click", () => {
    openingScreen.classList.add("closed");
    document.body.classList.remove("opening-active");

    setTimeout(() => {
      openingScreen.remove();
    }, 1300);
  });
}
