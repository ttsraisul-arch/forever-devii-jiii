/* ==========================================================================
   Main Interactive Controller — A Forever Surprise for Devii Jiii ❤️
   ========================================================================== */

(function () {
  "use strict";

  const MEMORIES = [
    {
      src: "assets/photos/devii1.jpeg",
      alt: "Devii Jiii smiling in golden sunlight wearing pink",
      tag: "Memory 01 of 05 · Golden Glow",
      title: "Sunlight Found Its Favorite Face",
      caption: "When the afternoon sun touched your smile, even golden hour looked softer just to match your warmth.",
      hindi: "जब धूप आपके चेहरे पर पड़ती है, तो लगता है जैसे रोशनी भी आपसे चमकना सीख रही हो।"
    },
    {
      src: "assets/photos/devii2.jpeg",
      alt: "Devii Jiii looking graceful in a pastel pink dupatta",
      tag: "Memory 02 of 05 · Pastel Grace",
      title: "Elegance Wrapped in Soft Pink",
      caption: "There is a quiet poetry in the way you carry yourself — gentle, dignified, and breathtaking without trying.",
      hindi: "आपकी सादगी और शालीनता में एक ऐसी ख़ूबसूरती है, जो बिना कुछ कहे ही दिल में उतर जाती है।"
    },
    {
      src: "assets/photos/devii3.jpeg",
      alt: "Devii Jiii by the window in an embroidered black kurti",
      tag: "Memory 03 of 05 · Window Poetry",
      title: "A Quiet Gaze Like Home",
      caption: "Standing by the window light, you look like the calmest chapter of a story I never want to end.",
      hindi: "खिड़की की हल्की रोशनी में आपका यह शांत अंदाज़ मेरी सबसे प्यारी कविताओं जैसा लगता है।"
    },
    {
      src: "assets/photos/devii4.jpeg",
      alt: "Devii Jiii in deep indigo patterned kurti in soft sunlight",
      tag: "Memory 04 of 05 · Serene Afternoon",
      title: "Timeless Calm & Grace",
      caption: "Every glance at this picture reminds me why my heart always feels steady whenever I think of you.",
      hindi: "इस तस्वीर को देखकर दिल को वही सुकून मिलता है जो सिर्फ़ आपकी मौजूदगी से मिल सकता है।"
    },
    {
      src: "assets/photos/devii5.jpeg",
      alt: "Devii Jiii draped in a stunning crimson red saree",
      tag: "Memory 05 of 05 · Crimson Magic",
      title: "Draped in Red, Unforgettable",
      caption: "The moment you wore that red saree, time stood still — radiant, joyful, and completely captivating.",
      hindi: "लाल साड़ी में आपका यह रूप देखकर मेरी नज़रें भी मुस्कुरा उठीं — आप सच में बेमिसाल लगती हैं।"
    }
  ];

  // Utility: burst from element center
  function burstFromElement(el, count = 30) {
    if (!window.petalSystem || !el) return;
    const rect = el.getBoundingClientRect();
    window.petalSystem.burst(rect.left + rect.width / 2, rect.top + rect.height / 2, count);
  }

  // ------------------------------------------------------------------------
  // 1. Music Toggle (Strictly user-initiated, zero autoplay)
  // ------------------------------------------------------------------------
  const musicToggleBtn = document.getElementById("musicToggleBtn");
  const musicToggleLabel = document.getElementById("musicToggleLabel");

  if (musicToggleBtn && window.romanticMelody) {
    musicToggleBtn.addEventListener("click", () => {
      const playing = window.romanticMelody.toggle();
      musicToggleBtn.classList.toggle("is-playing", playing);
      musicToggleBtn.setAttribute("aria-pressed", String(playing));
      musicToggleLabel.textContent = playing ? "Mute Melody" : "Play Melody";
    });
  }

  // ------------------------------------------------------------------------
  // 2. Surprise Landing CTA
  // ------------------------------------------------------------------------
  const openSurpriseBtn = document.getElementById("openSurpriseBtn");
  const envelopeSection = document.getElementById("envelope-section");

  if (openSurpriseBtn && envelopeSection) {
    openSurpriseBtn.addEventListener("click", () => {
      burstFromElement(openSurpriseBtn, 38);
      envelopeSection.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  // ------------------------------------------------------------------------
  // 3. Interactive Wax-Sealed Envelope & Love Letter
  // ------------------------------------------------------------------------
  const envelopeWrapper = document.getElementById("envelopeWrapper");
  const loveLetterCard = document.getElementById("loveLetterCard");
  const refoldEnvelopeBtn = document.getElementById("refoldEnvelopeBtn");
  const envelopePrompt = document.getElementById("envelopePrompt");

  function openEnvelope() {
    if (!envelopeWrapper || !loveLetterCard) return;
    const alreadyOpen = envelopeWrapper.classList.contains("is-open");
    if (alreadyOpen) return;

    envelopeWrapper.classList.add("is-open");
    envelopeWrapper.setAttribute("aria-expanded", "true");
    if (envelopePrompt) {
      envelopePrompt.textContent = "💌 Unsealed with love for Devii Jiii";
    }
    burstFromElement(envelopeWrapper, 32);

    window.setTimeout(() => {
      loveLetterCard.classList.add("is-revealed");
      loveLetterCard.setAttribute("aria-hidden", "false");
    }, 420);
  }

  function closeEnvelope() {
    if (!envelopeWrapper || !loveLetterCard) return;
    loveLetterCard.classList.remove("is-revealed");
    loveLetterCard.setAttribute("aria-hidden", "true");

    window.setTimeout(() => {
      envelopeWrapper.classList.remove("is-open");
      envelopeWrapper.setAttribute("aria-expanded", "false");
      if (envelopePrompt) {
        envelopePrompt.textContent = "✨ Tap the wax seal to open your letter ✨";
      }
      envelopeWrapper.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 300);
  }

  if (envelopeWrapper) {
    envelopeWrapper.addEventListener("click", openEnvelope);
    envelopeWrapper.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openEnvelope();
      }
    });
  }

  if (refoldEnvelopeBtn) {
    refoldEnvelopeBtn.addEventListener("click", closeEnvelope);
  }

  // ------------------------------------------------------------------------
  // 4. Our Memories: Spotlight Gallery + Scrapbook Polaroids + Lightbox
  // ------------------------------------------------------------------------
  const spotlightImg = document.getElementById("spotlightImg");
  const spotlightTag = document.getElementById("spotlightTag");
  const spotlightTitle = document.getElementById("spotlightTitle");
  const spotlightCaption = document.getElementById("spotlightCaption");
  const spotlightHindi = document.getElementById("spotlightHindi");
  const spotlightDots = document.getElementById("spotlightDots");
  const spotlightPrev = document.getElementById("spotlightPrev");
  const spotlightNext = document.getElementById("spotlightNext");
  const spotlightPlayBtn = document.getElementById("spotlightPlayBtn");
  const openLightboxFromSpotlight = document.getElementById("openLightboxFromSpotlight");

  let activeMemoryIndex = 0;
  let memoryTimerId = null;

  function renderSpotlightDots() {
    if (!spotlightDots) return;
    spotlightDots.innerHTML = "";
    MEMORIES.forEach((item, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "spotlight-dot" + (idx === activeMemoryIndex ? " is-active" : "");
      dot.setAttribute("aria-label", `Show memory ${idx + 1}: ${item.title}`);
      dot.setAttribute("aria-selected", String(idx === activeMemoryIndex));
      dot.addEventListener("click", () => {
        stopMemorySlideshow();
        setSpotlightMemory(idx);
      });
      spotlightDots.appendChild(dot);
    });
  }

  function setSpotlightMemory(index) {
    activeMemoryIndex = (index + MEMORIES.length) % MEMORIES.length;
    const item = MEMORIES[activeMemoryIndex];

    if (spotlightImg) {
      spotlightImg.classList.add("is-fading");
      window.setTimeout(() => {
        spotlightImg.src = item.src;
        spotlightImg.alt = item.alt;
        spotlightImg.classList.remove("is-fading");
      }, 220);
    }

    if (spotlightTag) spotlightTag.textContent = item.tag;
    if (spotlightTitle) spotlightTitle.textContent = item.title;
    if (spotlightCaption) spotlightCaption.textContent = item.caption;
    if (spotlightHindi) spotlightHindi.textContent = item.hindi;

    renderSpotlightDots();
  }

  function stopMemorySlideshow() {
    if (memoryTimerId) {
      clearInterval(memoryTimerId);
      memoryTimerId = null;
    }
    if (spotlightPlayBtn) {
      spotlightPlayBtn.setAttribute("aria-pressed", "false");
      spotlightPlayBtn.textContent = "▶ Play Slideshow";
    }
  }

  function toggleMemorySlideshow() {
    if (memoryTimerId) {
      stopMemorySlideshow();
      return;
    }
    if (spotlightPlayBtn) {
      spotlightPlayBtn.setAttribute("aria-pressed", "true");
      spotlightPlayBtn.textContent = "⏸ Pause Slideshow";
    }
    memoryTimerId = window.setInterval(() => {
      setSpotlightMemory(activeMemoryIndex + 1);
    }, 3600);
  }

  if (spotlightPrev) {
    spotlightPrev.addEventListener("click", () => {
      stopMemorySlideshow();
      setSpotlightMemory(activeMemoryIndex - 1);
    });
  }

  if (spotlightNext) {
    spotlightNext.addEventListener("click", () => {
      stopMemorySlideshow();
      setSpotlightMemory(activeMemoryIndex + 1);
    });
  }

  if (spotlightPlayBtn) {
    spotlightPlayBtn.addEventListener("click", toggleMemorySlideshow);
  }

  renderSpotlightDots();

  // Lightbox Modal
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxHindi = document.getElementById("lightboxHindi");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  let lightboxIndex = 0;

  function updateLightboxContent(index) {
    lightboxIndex = (index + MEMORIES.length) % MEMORIES.length;
    const item = MEMORIES[lightboxIndex];
    if (lightboxImg) {
      lightboxImg.src = item.src;
      lightboxImg.alt = item.alt;
    }
    if (lightboxCounter) lightboxCounter.textContent = `${lightboxIndex + 1} / ${MEMORIES.length}`;
    if (lightboxTitle) lightboxTitle.textContent = item.title;
    if (lightboxCaption) lightboxCaption.textContent = item.caption;
    if (lightboxHindi) lightboxHindi.textContent = item.hindi;
  }

  function openLightbox(index) {
    if (!lightboxModal) return;
    stopMemorySlideshow();
    updateLightboxContent(index);
    lightboxModal.hidden = false;
    document.body.style.overflow = "hidden";
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".polaroid-card").forEach((card) => {
    const idx = Number(card.getAttribute("data-index") || 0);
    card.addEventListener("click", () => {
      setSpotlightMemory(idx);
      openLightbox(idx);
    });
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        setSpotlightMemory(idx);
        openLightbox(idx);
      }
    });
  });

  if (openLightboxFromSpotlight) {
    openLightboxFromSpotlight.addEventListener("click", () => openLightbox(activeMemoryIndex));
  }

  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", () => updateLightboxContent(lightboxIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener("click", () => updateLightboxContent(lightboxIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (!lightboxModal || lightboxModal.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") updateLightboxContent(lightboxIndex - 1);
    if (e.key === "ArrowRight") updateLightboxContent(lightboxIndex + 1);
  });

  // ------------------------------------------------------------------------
  // 5. 100 Reasons Why I Love You
  // ------------------------------------------------------------------------
  const reasons = Array.isArray(window.LOVE_REASONS) ? window.LOVE_REASONS : [];
  const reasonNumber = document.getElementById("reasonNumber");
  const reasonCategory = document.getElementById("reasonCategory");
  const reasonProgressBar = document.getElementById("reasonProgressBar");
  const reasonCard = document.getElementById("reasonCard");
  const reasonEnglish = document.getElementById("reasonEnglish");
  const reasonHindi = document.getElementById("reasonHindi");
  const prevReasonBtn = document.getElementById("prevReasonBtn");
  const nextReasonBtn = document.getElementById("nextReasonBtn");
  const randomReasonBtn = document.getElementById("randomReasonBtn");
  const autoReasonBtn = document.getElementById("autoReasonBtn");
  const favoriteReasonBtn = document.getElementById("favoriteReasonBtn");
  const favoriteCountLabel = document.getElementById("favoriteCountLabel");
  const milestoneChips = document.querySelectorAll(".milestone-chip");

  let currentReasonIndex = 0;
  let autoReasonTimer = null;
  const lovedSet = new Set();

  function updateFavoriteButton() {
    if (!favoriteReasonBtn || !favoriteCountLabel) return;
    const isLoved = lovedSet.has(currentReasonIndex);
    favoriteReasonBtn.classList.toggle("is-loved", isLoved);
    favoriteReasonBtn.setAttribute("aria-pressed", String(isLoved));
    const icon = favoriteReasonBtn.querySelector(".heart-pill-btn__icon");
    if (icon) icon.textContent = isLoved ? "♥" : "♡";
    favoriteCountLabel.textContent = `${lovedSet.size} Loved`;
  }

  function renderReason(index, animate = true) {
    if (!reasons.length) return;
    currentReasonIndex = (index + reasons.length) % reasons.length;
    const item = reasons[currentReasonIndex];

    const applyContent = () => {
      if (reasonNumber) reasonNumber.textContent = String(currentReasonIndex + 1).padStart(2, "0");
      if (reasonCategory) reasonCategory.textContent = item.category;
      if (reasonEnglish) reasonEnglish.textContent = item.en;
      if (reasonHindi) reasonHindi.textContent = item.hi;
      if (reasonProgressBar) {
        reasonProgressBar.style.width = `${((currentReasonIndex + 1) / reasons.length) * 100}%`;
      }
      milestoneChips.forEach((chip) => {
        const jumpIdx = Number(chip.getAttribute("data-jump"));
        chip.classList.toggle("is-active", jumpIdx === currentReasonIndex);
      });
      updateFavoriteButton();
    };

    if (animate && reasonCard) {
      reasonCard.classList.add("is-transitioning");
      window.setTimeout(() => {
        applyContent();
        reasonCard.classList.remove("is-transitioning");
      }, 190);
    } else {
      applyContent();
    }
  }

  function stopAutoReason() {
    if (autoReasonTimer) {
      clearInterval(autoReasonTimer);
      autoReasonTimer = null;
    }
    if (autoReasonBtn) {
      autoReasonBtn.setAttribute("aria-pressed", "false");
      autoReasonBtn.textContent = "▶ Auto-Read";
    }
  }

  function toggleAutoReason() {
    if (autoReasonTimer) {
      stopAutoReason();
      return;
    }
    if (autoReasonBtn) {
      autoReasonBtn.setAttribute("aria-pressed", "true");
      autoReasonBtn.textContent = "⏸ Pause";
    }
    autoReasonTimer = window.setInterval(() => {
      renderReason(currentReasonIndex + 1);
    }, 4500);
  }

  if (prevReasonBtn) {
    prevReasonBtn.addEventListener("click", () => {
      stopAutoReason();
      renderReason(currentReasonIndex - 1);
    });
  }

  if (nextReasonBtn) {
    nextReasonBtn.addEventListener("click", () => {
      stopAutoReason();
      renderReason(currentReasonIndex + 1);
    });
  }

  if (randomReasonBtn) {
    randomReasonBtn.addEventListener("click", () => {
      stopAutoReason();
      if (reasons.length <= 1) return;
      let nextIdx = currentReasonIndex;
      while (nextIdx === currentReasonIndex) {
        nextIdx = Math.floor(Math.random() * reasons.length);
      }
      renderReason(nextIdx);
    });
  }

  if (autoReasonBtn) {
    autoReasonBtn.addEventListener("click", toggleAutoReason);
  }

  if (favoriteReasonBtn) {
    favoriteReasonBtn.addEventListener("click", () => {
      if (lovedSet.has(currentReasonIndex)) {
        lovedSet.delete(currentReasonIndex);
      } else {
        lovedSet.add(currentReasonIndex);
        burstFromElement(favoriteReasonBtn, 16);
      }
      updateFavoriteButton();
    });
  }

  milestoneChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      stopAutoReason();
      const targetIdx = Number(chip.getAttribute("data-jump") || 0);
      renderReason(targetIdx);
    });
  });

  renderReason(0, false);

  // ------------------------------------------------------------------------
  // 6. Final Surprise Actions
  // ------------------------------------------------------------------------
  const celebrateLoveBtn = document.getElementById("celebrateLoveBtn");
  const replayJourneyBtn = document.getElementById("replayJourneyBtn");

  if (celebrateLoveBtn) {
    celebrateLoveBtn.addEventListener("click", () => {
      burstFromElement(celebrateLoveBtn, 46);
      if (window.petalSystem) {
        window.setTimeout(() => {
          window.petalSystem.burst(window.innerWidth * 0.25, window.innerHeight * 0.45, 24);
          window.petalSystem.burst(window.innerWidth * 0.75, window.innerHeight * 0.45, 24);
        }, 220);
      }
    });
  }

  if (replayJourneyBtn) {
    replayJourneyBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ------------------------------------------------------------------------
  // 7. Scroll Reveal & Active Chapter Nav Highlight
  // ------------------------------------------------------------------------
  const revealEls = document.querySelectorAll(".reveal-on-scroll");
  const navLinks = document.querySelectorAll(".chapter-nav__link");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.12 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("data-section") === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px" }
    );

    document.querySelectorAll("section[id]").forEach((sec) => navObserver.observe(sec));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
