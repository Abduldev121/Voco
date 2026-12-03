const header = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector("#mobile-menu");
const closeControls = document.querySelectorAll("[data-menu-close]");

function updateHeaderScrollState() {
  header.classList.toggle("is-scrolled", window.scrollY > 24);
}

updateHeaderScrollState();
window.addEventListener("scroll", updateHeaderScrollState, { passive: true });

function setMenuOpen(isOpen) {
  header.classList.toggle("menu-open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  mobileMenu.setAttribute("aria-hidden", String(!isOpen));
  document.body.classList.toggle("menu-open", isOpen);

  if (isOpen) {
    mobileMenu.querySelector("a").focus();
  } else {
    menuToggle.focus();
  }
}

menuToggle.addEventListener("click", () => {
  setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

closeControls.forEach((control) => {
  control.addEventListener("click", () => setMenuOpen(false));
});

mobileMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && header.classList.contains("menu-open")) {
    setMenuOpen(false);
  }
});

const heroVideo = document.querySelector(".hero-video");

if (!heroVideo) {
  throw new Error("The video hero element is missing.");
}

if (!window.gsap) {
  throw new Error("GSAP failed to load. Check the animation script in Index.html.");
}

if (!window.ScrollTrigger) {
  throw new Error("GSAP ScrollTrigger failed to load. Check the animation script in Index.html.");
}

gsap.registerPlugin(ScrollTrigger);
window.addEventListener("load", () => ScrollTrigger.refresh(), { once: true });

let lenis = null;
let lenisTicker = null;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll(".header-cta").forEach((ctaButton) => {
  const ctaLabel = ctaButton.querySelector(".header-cta__label");
  const ctaArrowOut = ctaButton.querySelector(".header-cta__arrow-icon--out");
  const ctaArrowIn = ctaButton.querySelector(".header-cta__arrow-icon--in");

  if (!ctaLabel || !ctaArrowOut || !ctaArrowIn) {
    throw new Error("The header CTA animation elements are missing.");
  }

  const characters = Array.from(ctaLabel.textContent.trim(), (character) => {
    const clip = document.createElement("span");
    const track = document.createElement("span");
    clip.className = "header-cta__character";
    track.className = "header-cta__character-track";

    [character, character].forEach((value) => {
      const line = document.createElement("span");
      line.textContent = value === " " ? "\u00a0" : value;
      track.append(line);
    });

    clip.append(track);
    return clip;
  });
  ctaLabel.replaceChildren(...characters);

  if (!prefersReducedMotion) {
    const ctaCharacterTracks = ctaLabel.querySelectorAll(".header-cta__character-track");
    const ctaTimeline = gsap.timeline({ paused: true });
    ctaTimeline
      .to(ctaCharacterTracks, {
        yPercent: -50,
        duration: 0.65,
        stagger: 0.035,
        ease: "power3.inOut",
      }, 0)
      .fromTo(ctaArrowOut, {
        x: 0,
        y: 0,
      }, {
        x: 12,
        y: -12,
        duration: 0.55,
        ease: "power3.inOut",
      }, 0)
      .fromTo(ctaArrowIn, {
        x: -12,
        y: 12,
      }, {
        x: 0,
        y: 0,
        duration: 0.55,
        ease: "power3.inOut",
      }, 0);

    let ctaPointerOver = false;
    let ctaFocusVisible = false;
    const updateCtaAnimation = () => {
      if (ctaPointerOver || ctaFocusVisible) {
        ctaTimeline.play();
      } else {
        ctaTimeline.reverse();
      }
    };

    ctaButton.addEventListener("pointerenter", () => {
      ctaPointerOver = true;
      updateCtaAnimation();
    });
    ctaButton.addEventListener("pointerleave", () => {
      ctaPointerOver = false;
      updateCtaAnimation();
    });
    ctaButton.addEventListener("focus", () => {
      ctaFocusVisible = ctaButton.matches(":focus-visible");
      updateCtaAnimation();
    });
    ctaButton.addEventListener("blur", () => {
      ctaFocusVisible = false;
      updateCtaAnimation();
    });
  }
});

if (!prefersReducedMotion && window.Lenis) {
  lenis = new Lenis({
    lerp: 0.12,
    smoothWheel: true,
    syncTouch: false,
    anchors: { offset: 0 },
  });
  lenisTicker = (time) => lenis.raf(time * 1000);
  gsap.ticker.add(lenisTicker);
  gsap.ticker.lagSmoothing(0);
  lenis.on("scroll", ScrollTrigger.update);
} else if (!prefersReducedMotion) {
  console.warn("Lenis failed to load; continuing with native scrolling.");
}

if (!prefersReducedMotion) {
  const aboutSection = document.querySelector(".about");
  const tastingSection = document.querySelector(".tasting");
  const occasionsSection = document.querySelector(".occasions");
  const statementSection = document.querySelector(".restaurant-statement");
  const kitchenSection = document.querySelector(".kitchen");
  const staySection = document.querySelector(".stay");
  const reservationsSection = document.querySelector(".reservations");

  if (aboutSection) {
    const aboutTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: aboutSection,
        start: "top 78%",
        once: true,
      },
    });

    aboutTimeline
      .from(".about-eyebrow", {
        y: 18,
        opacity: 0,
        duration: 0.65,
        ease: "power3.out",
      })
      .from(".about-title span", {
        yPercent: 110,
        opacity: 0,
        duration: 1,
        stagger: 0.12,
        ease: "power4.out",
      }, 0.08)
      .from(".about-copy", {
        x: 50,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
      }, 0.25)
      .from(".about-copy p", {
        y: 24,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power2.out",
      }, 0.42)
      .from(".about-mark", {
        scaleX: 0,
        opacity: 0,
        transformOrigin: "right center",
        duration: 0.8,
        ease: "power3.out",
      }, 0.7);
  }

  if (tastingSection) {
    const tastingTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: tastingSection,
        start: "top 75%",
        once: true,
      },
    });

    tastingTimeline
      .from(tastingSection.querySelectorAll(".tasting-kicker, .tasting-heading h2, .tasting-intro"), {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
        ease: "power3.out",
      })
      .from(tastingSection.querySelectorAll(".tasting-card"), {
        y: 48,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power3.out",
      }, 0.3);
  }

  if (occasionsSection) {
    ScrollTrigger.create({
      trigger: occasionsSection,
      start: "top 75%",
      once: true,
      onEnter: () => {
        const occasionsTimeline = gsap.timeline();

        occasionsTimeline
          .fromTo(occasionsSection.querySelectorAll(".occasions-heading > *"), {
            y: 28,
            opacity: 0,
          }, {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.14,
            ease: "power3.out",
          })
          .fromTo(occasionsSection.querySelectorAll(".occasion-card"), {
            y: 42,
            opacity: 0,
          }, {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.12,
            ease: "power3.out",
          }, 0.25);
      },
    });
  }

  if (statementSection) {
    gsap.from(".restaurant-statement__content > *", {
      y: 30,
      opacity: 0,
      duration: 0.9,
      stagger: 0.14,
      ease: "power3.out",
      scrollTrigger: {
        trigger: statementSection,
        start: "top 75%",
        once: true,
      },
    });
  }

  if (kitchenSection) {
    const kitchenTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: kitchenSection,
        start: "top 75%",
        once: true,
      },
    });

    kitchenTimeline
      .from(".kitchen-copy > *", {
        x: -28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
      })
      .from(".kitchen-gallery img", {
        y: 32,
        opacity: 0,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
      }, 0.2);
  }

  if (staySection) {
    gsap.from(".stay-eyebrow, .stay h2, .stay-description, .stay-highlights li", {
      y: 28,
      opacity: 0,
      duration: 0.85,
      stagger: 0.12,
      ease: "power3.out",
      scrollTrigger: {
        trigger: staySection,
        start: "top 75%",
        once: true,
      },
    });
  }

  if (reservationsSection) {
    gsap.from(".reservations-heading, .reservation-card", {
      y: 30,
      opacity: 0,
      duration: 0.9,
      stagger: 0.16,
      ease: "power3.out",
      scrollTrigger: {
        trigger: reservationsSection,
        start: "top 75%",
        once: true,
      },
    });
  }
}

heroVideo.addEventListener("error", () => {
  console.error("Could not load assest/burger.mp4.", heroVideo.error);
}, { once: true });

window.addEventListener("pagehide", (event) => {
  if (event.persisted) {
    return;
  }

  heroVideo.pause();
  if (lenis) {
    gsap.ticker.remove(lenisTicker);
    lenis.destroy();
  }
}, { once: true });