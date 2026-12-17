const EMAIL_DELIVERY_ENDPOINT = "https://script.google.com/macros/s/AKfycbyry_IDHxDsf-qW2l00h_9dkHLVn4MaRhYtX1JgMHG03sNDsGpdGDfo9mQFoFiRt2BW/exec";

const heroVideo = document.querySelector(".hero-video");
const heroVideoRetry = document.querySelector(".hero-video-retry");
if (heroVideo && heroVideoRetry) {
  const heroVideoSource = heroVideo.querySelector("source");
  const mobileVideoQuery = window.matchMedia("(max-width: 680px)");
  const hideHeroVideoRetry = () => {
    heroVideoRetry.hidden = true;
    heroVideoRetry.textContent = "Tap to play background video";
  };
  const showHeroVideoRetry = () => {
    heroVideoRetry.hidden = false;
  };
  const updateHeroVideo = () => {
    const mobile = mobileVideoQuery.matches;
    const source = mobile ? heroVideo.dataset.mobileSrc : heroVideo.dataset.desktopSrc;
    const poster = mobile ? heroVideo.dataset.mobilePoster : heroVideo.dataset.desktopPoster;
    if (heroVideoSource.getAttribute("src") !== source) {
      heroVideoSource.setAttribute("src", source);
      heroVideo.poster = poster;
      heroVideo.load();
    }

    const playback = heroVideo.play();
    if (playback) playback.catch(showHeroVideoRetry);
  };

  heroVideo.addEventListener("playing", hideHeroVideoRetry);
  heroVideo.addEventListener("error", showHeroVideoRetry);
  heroVideoRetry.addEventListener("click", () => {
    const playback = heroVideo.play();
    if (playback) {
      playback.then(hideHeroVideoRetry).catch(() => {
        heroVideoRetry.textContent = "Video couldn't start. Tap to retry";
        showHeroVideoRetry();
      });
    }
  });
  if (mobileVideoQuery.addEventListener) {
    mobileVideoQuery.addEventListener("change", updateHeroVideo);
  } else {
    mobileVideoQuery.addListener(updateHeroVideo);
  }
  updateHeroVideo();
}

const photos = [
  { file: "WhatsApp Image 2026-12-16 at 14.08.35.jpeg", title: "Heavy equipment on the ground", description: "Trucks and earthmoving machinery ready for demanding site work." },
  { file: "WhatsApp Image 2026-12-16 at 14.08.36 (1).jpeg", title: "Earthworks overview", description: "A wide view of ground preparation across an active project site." },
  { file: "WhatsApp Image 2026-12-16 at 14.08.36.jpeg", title: "Preparing the site", description: "Grading and shaping the open ground ahead of construction." },
  { file: "WhatsApp Image 2026-12-16 at 14.08.52 (1).jpeg", title: "Blockwork in progress", description: "Masonry and groundwork coming together on site." },
  { file: "WhatsApp Image 2026-12-16 at 14.08.52 (2).jpeg", title: "Building work underway", description: "A closer look at construction progress at a Besam work site." },
  { file: "WhatsApp Image 2026-12-16 at 14.08.52 (3).jpeg", title: "Grounds and masonry", description: "Block walls rising alongside the surrounding work area." },
  { file: "WhatsApp Image 2026-12-16 at 14.08.52.jpeg", title: "A closer look at the build", description: "Site details from an ongoing building project." },
  { file: "WhatsApp Image 2026-12-16 at 14.08.53 (1).jpeg", title: "Work along the wall line", description: "A view along blockwork taking shape at the site." },
  { file: "WhatsApp Image 2026-12-16 at 14.08.53 (2).jpeg", title: "Construction access", description: "Looking through the work area as the project progresses." },
  { file: "WhatsApp Image 2026-12-16 at 14.08.53 (3).jpeg", title: "Blockwork taking shape", description: "More on-site masonry and construction progress." },
  { file: "WhatsApp Image 2026-12-16 at 14.08.53.jpeg", title: "Site progress", description: "A ground-level view of ongoing work around Athi River." },
  { file: "WhatsApp Image 2026-12-16 at 14.08.54 (1).jpeg", title: "Building site detail", description: "A closer view of the work and materials on site." },
  { file: "WhatsApp Image 2026-12-16 at 14.08.54.jpeg", title: "More from the site", description: "Another look at a project in progress with Besam Logistics." }
];

const videos = [
  { file: "WhatsApp Video 2026-12-16 at 14.08.33.mp4", title: "Work in motion", type: "Field footage" }
];

const photoGrid = document.querySelector("#photo-grid");
if (photoGrid) {
  const photoGroup = document.createElement("div");
  photoGroup.className = "photo-group";
  photos.forEach(({ file, title, description }, index) => {
    const card = document.createElement("figure");
    card.className = "photo-card";
    const image = document.createElement("img");
    image.src = encodeURI(file);
    image.alt = `${title}. ${description}`;
    image.loading = "lazy";
    image.decoding = "async";
    const caption = document.createElement("figcaption");
    caption.className = "photo-caption";
    const heading = document.createElement("strong");
    heading.textContent = title;
    const explanation = document.createElement("span");
    explanation.textContent = description;
    caption.append(heading, explanation);
    const number = document.createElement("span");
    number.className = "photo-card-number";
    number.textContent = `${String(index + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`;
    card.append(image, caption, number);
    photoGroup.append(card);
  });

  const repeatedGroup = photoGroup.cloneNode(true);
  repeatedGroup.setAttribute("aria-hidden", "true");
  repeatedGroup.querySelectorAll("img").forEach((image) => {
    image.alt = "";
  });
  photoGrid.append(photoGroup, repeatedGroup);
}

const galleryMotionToggle = document.querySelector("#gallery-motion-toggle");
if (photoGrid && galleryMotionToggle) {
  const motionLabel = document.querySelector(".gallery-motion-controls span");
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    galleryMotionToggle.hidden = true;
    motionLabel.textContent = "Scroll sideways to browse";
  } else {
    galleryMotionToggle.addEventListener("click", () => {
      const isPaused = photoGrid.classList.toggle("is-paused");
      galleryMotionToggle.setAttribute("aria-pressed", String(isPaused));
      galleryMotionToggle.setAttribute("aria-label", `${isPaused ? "Resume" : "Pause"} automatic gallery movement`);
      galleryMotionToggle.textContent = isPaused ? "Resume" : "Pause";
    });
  }
}

const videoGrid = document.querySelector("#video-grid");
if (videoGrid) {
  videos.forEach(({ file, title, type }) => {
    const card = document.createElement("article");
    card.className = "video-card";
    const frame = document.createElement("div");
    frame.className = "video-frame";
    const video = document.createElement("video");
    video.src = encodeURI(file);
    video.controls = true;
    video.preload = "metadata";
    video.playsInline = true;
    video.setAttribute("aria-label", title);
    const caption = document.createElement("div");
    caption.className = "video-caption";
    const heading = document.createElement("strong");
    heading.textContent = title;
    const label = document.createElement("span");
    label.textContent = type;
    frame.append(video);
    caption.append(heading, label);
    card.append(frame, caption);
    videoGrid.append(card);
  });
}

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector(".primary-nav");
menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  primaryNav.classList.toggle("is-open", !isExpanded);
  document.body.classList.toggle("menu-open", !isExpanded);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  }
});

const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  const formStatus = contactForm.querySelector(".form-note");
  if (EMAIL_DELIVERY_ENDPOINT) {
    formStatus.textContent = "Your enquiry will be sent to both Besam email addresses.";
  }

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    if (!EMAIL_DELIVERY_ENDPOINT) {
      formStatus.textContent = "Automatic email delivery is not connected yet. Please call or WhatsApp us while setup is completed.";
      return;
    }

    contactForm.action = EMAIL_DELIVERY_ENDPOINT;
    contactForm.method = "post";
    contactForm.target = "_blank";
    contactForm.rel = "noopener";
    formStatus.textContent = "Submitting your enquiry to both Besam email addresses. A confirmation will open in a new tab.";
    contactForm.submit();
  });
}

const directionsLink = document.querySelector("#directions-link");
if (directionsLink) {
  const directionsStatus = document.querySelector("#directions-status");
  const directionsFallback = document.querySelector("#directions-fallback");
  const showDirectionsError = (message) => {
    directionsStatus.textContent = message;
    directionsFallback.hidden = false;
  };

  directionsLink.addEventListener("click", (event) => {
    event.preventDefault();
    directionsFallback.hidden = true;
    directionsStatus.textContent = "Checking your location...";

    if (!window.isSecureContext) {
      showDirectionsError("Location access requires a secure website connection. Open the destination map below, or try again on the secure site.");
      return;
    }

    if (!navigator.geolocation) {
      showDirectionsError("This browser does not support location access. Turn on location in your device settings, or open the destination map below.");
      return;
    }

    navigator.geolocation.getCurrentPosition((position) => {
      const { latitude, longitude } = position.coords;
      const route = new URLSearchParams({
        api: "1",
        origin: `${latitude},${longitude}`,
        destination: "Be Energy petrol station, HX2X+X52, Athi River, Kenya",
        travelmode: "driving",
        dir_action: "navigate"
      });
      directionsStatus.textContent = "Location found. Opening your route to BE-Energy in Google Maps...";
      window.location.assign(`https://www.google.com/maps/dir/?${route.toString()}`);
    }, (error) => {
      if (error.code === error.PERMISSION_DENIED) {
        showDirectionsError("Location access is blocked. Turn on device location and allow location for this site in your browser settings, then try again.");
      } else if (error.code === error.POSITION_UNAVAILABLE) {
        showDirectionsError("Your device location is off or unavailable. Turn on Location Services and try again, or open the destination map below.");
      } else {
        showDirectionsError("We couldn't get your location in time. Check that Location Services are on and try again, or open the destination map below.");
      }
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 });
  });
}

const year = document.querySelector("#year");
if (year) year.textContent = String(new Date().getFullYear());

const KARAOKE_WORD_MS = 1700;
const KARAOKE_PARAGRAPH_PAUSE_MS = 450;
const KARAOKE_LOOP_PAUSE_MS = 2000;
const karaokeWords = [];

document.querySelectorAll("#about .about-lede, #about .about-detail").forEach((paragraph, paragraphIndex) => {
  const walker = document.createTreeWalker(paragraph, NodeFilter.SHOW_TEXT);
  const textNodes = [];

  while (walker.nextNode()) textNodes.push(walker.currentNode);

  textNodes.forEach((node) => {
    const fragment = document.createDocumentFragment();
    (node.nodeValue.match(/\s+|[^\s]+/g) || []).forEach((part) => {
      if (/^\s+$/.test(part)) {
        fragment.append(document.createTextNode(part));
      } else {
        const word = document.createElement("span");
        word.className = "karaoke-word";
        word.textContent = part;
        fragment.append(word);
        karaokeWords.push({ element: word, paragraphIndex });
      }
    });
    node.replaceWith(fragment);
  });
});

if (karaokeWords.length) {
  let index = 0;
  let wordStartedAt = null;
  let waitingUntil = 0;
  let loopAt = 0;

  function animateKaraoke(now) {
    if (index >= karaokeWords.length) {
      if (now >= loopAt) {
        karaokeWords.forEach(({ element }) => element.style.setProperty("--karaoke-fill", "0%"));
        index = 0;
        wordStartedAt = now;
      }
    } else if (waitingUntil) {
      if (now >= waitingUntil) {
        waitingUntil = 0;
        wordStartedAt = now;
      }
    } else {
      if (wordStartedAt === null) wordStartedAt = now;

      const current = karaokeWords[index];
      const progress = Math.min((now - wordStartedAt) / KARAOKE_WORD_MS, 1);
      current.element.style.setProperty("--karaoke-fill", `${progress * 100}%`);

      if (progress === 1) {
        current.element.style.setProperty("--karaoke-fill", "0%");
        index++;
        wordStartedAt = null;

        if (index === karaokeWords.length) {
          loopAt = now + KARAOKE_LOOP_PAUSE_MS;
        } else if (karaokeWords[index].paragraphIndex !== current.paragraphIndex) {
          waitingUntil = now + KARAOKE_PARAGRAPH_PAUSE_MS;
        }
      }
    }

    requestAnimationFrame(animateKaraoke);
  }

  requestAnimationFrame(animateKaraoke);
}
