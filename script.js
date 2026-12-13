"use strict";

const noMessages = [
  "¿Cómo que no? JAJAJA, creo que te equivocaste de botón. 🥺",
  "¿De verdad? Mira que me voy a poner triste. 😭",
  "Piénsalo otra vez, que eres demasiado importante para mí. ❤️",
  "¡Se acabaron las oportunidades! JAJAJA, ahora solamente queda una respuesta. 💗"
];

// Pon aquí los nombres de tus fotos; puedes añadir todas las que quieras.
const photoFiles = [
  "WhatsApp Image 2026-11-13 at 1.39.03 PM.jpeg",
  "WhatsApp Image 2026-12-01 at 11.39.36 AM.jpeg",
  "WhatsApp Image 2026-12-02 at 12.43.11 AM.jpeg",
  "WhatsApp Image 2026-12-10 at 11.36.36 PM.jpeg",
  "WhatsApp Image 2026-12-10 at 11.37.57 PM.jpeg",
  "WhatsApp Image 2026-12-12 at 1.34.09 AM.jpeg",
  "WhatsApp Image 2026-12-13 at 1.55.01 AM.jpeg",
  "WhatsApp Image 2026-12-13 at 1.55.02 AM (1).jpeg",
  "WhatsApp Image 2026-12-13 at 1.55.02 AM.jpeg"
];

const fallingFlowers = [
  { glyph: "✿", color: "#f04b65" },
  { glyph: "❀", color: "#4388f5" },
  { glyph: "✾", color: "#9860e8" },
  { glyph: "❁", color: "#20aaa4" }
];

const surpriseVideoUrl = "https://youtu.be/xMIxafL6AMo?si=BQy9SGJjDgGgCUxY";

const questionCard = document.querySelector("#question-card");
const celebration = document.querySelector("#celebration");
const flowerScene = document.querySelector("#flower-scene");
const roseArt = flowerScene.querySelector(".rose-art");
const flowerRevealButton = document.querySelector("#open-flower-surprise");
const yesButton = document.querySelector("#yes-button");
const noButton = document.querySelector("#no-button");
const responseHint = document.querySelector("#response-hint");
const afterNoHint = document.querySelector("#after-no-hint");
const announcement = document.querySelector("#announcement");
const noSound = document.querySelector("#no-sound");
const petalLayer = document.querySelector("#petal-layer");
const sparkleLayer = document.querySelector("#sparkle-layer");
const heartLayer = document.querySelector("#heart-layer");
const photoGallery = document.querySelector("#photo-gallery");
const galleryEmpty = document.querySelector("#gallery-empty");
const letterModal = document.querySelector("#letter-modal");
const openLetterButton = document.querySelector("#open-letter");
const closeLetterButton = document.querySelector("#close-letter");
const memoriesModal = document.querySelector("#memories-modal");
const openMemoriesButton = document.querySelector("#open-memories");
const closeMemoriesButton = document.querySelector("#close-memories");
const featuredMemoryButton = document.querySelector("#featured-memory-button");
const featuredMemoryMessage = document.querySelector("#featured-memory-message");
const flowerSurpriseModal = document.querySelector("#flower-surprise-modal");
const closeFlowerSurpriseButton = document.querySelector("#close-flower-surprise");
const flowerSurpriseVideo = document.querySelector("#flower-surprise-video");
const flowerVideoPlaceholder = document.querySelector("#flower-video-placeholder");
const flowerVideoLink = document.querySelector("#flower-video-link");
const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption");
const closeLightboxButton = document.querySelector("#close-lightbox");
const previousPhotoButton = document.querySelector("#previous-photo");
const nextPhotoButton = document.querySelector("#next-photo");
const music = document.querySelector("#background-music");
const musicControl = document.querySelector("#music-control");
const musicButton = document.querySelector("#music-button");
const musicLabel = document.querySelector("#music-label");
const musicIcon = document.querySelector("#music-icon");

let noAttempts = 0;
let accepted = false;
let musicFadeTimer = null;
let displayedPhotos = [];
let currentPhotoIndex = 0;
let lastFocusedElement = null;
let flowerDragState = null;

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function addAmbientDecorations() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const petalCount = reducedMotion ? 0 : (window.innerWidth < 600 ? 13 : 23);
  const sparkleCount = reducedMotion ? 0 : 30;
  const heartCount = reducedMotion ? 0 : 5;

  for (let index = 0; index < petalCount; index += 1) {
    const petal = document.createElement("span");
    const flower = fallingFlowers[index % fallingFlowers.length];
    petal.className = "petal petal--flower";
    petal.textContent = flower.glyph;
    petal.style.setProperty("--left", `${randomBetween(0, 100)}%`);
    petal.style.setProperty("--size", `${randomBetween(15, 25)}px`);
    petal.style.setProperty("--flower-color", flower.color);
    petal.style.setProperty("--duration", `${randomBetween(13, 26)}s`);
    petal.style.setProperty("--delay", `${randomBetween(-26, 0)}s`);
    petal.style.setProperty("--sway", `${randomBetween(-85, 85)}px`);
    petal.style.setProperty("--opacity", randomBetween(.35, .78).toFixed(2));
    petalLayer.append(petal);
  }

  for (let index = 0; index < sparkleCount; index += 1) {
    const sparkle = document.createElement("span");
    sparkle.className = "sparkle";
    sparkle.style.setProperty("--left", `${randomBetween(2, 98)}%`);
    sparkle.style.setProperty("--top", `${randomBetween(3, 97)}%`);
    sparkle.style.setProperty("--size", `${randomBetween(2, 4)}px`);
    sparkle.style.setProperty("--duration", `${randomBetween(1.8, 4.5)}s`);
    sparkle.style.setProperty("--delay", `${randomBetween(-4, 0)}s`);
    sparkleLayer.append(sparkle);
  }

  for (let index = 0; index < heartCount; index += 1) {
    const heart = document.createElement("span");
    heart.className = "ambient-heart";
    heart.textContent = index % 2 === 0 ? "♡" : "♥";
    heart.style.setProperty("--left", `${randomBetween(4, 96)}%`);
    heart.style.setProperty("--size", `${randomBetween(11, 20)}px`);
    heart.style.setProperty("--duration", `${randomBetween(14, 23)}s`);
    heart.style.setProperty("--delay", `${randomBetween(-23, 0)}s`);
    heartLayer.append(heart);
  }
}

function createPhotoGallery() {
  const photos = photoFiles.filter((fileName) => typeof fileName === "string" && fileName.trim());

  photos.forEach((fileName, index) => {
    const frame = document.createElement("figure");
    const imageButton = document.createElement("button");
    const image = document.createElement("img");
    const caption = document.createElement("figcaption");
    const safeName = fileName.split(/[\\/]/).pop();

    frame.className = "photo-frame";
    frame.style.setProperty("--photo-delay", `${index * 85}ms`);
    imageButton.className = "photo-open";
    imageButton.type = "button";
    imageButton.setAttribute("aria-label", `Ampliar recuerdo ${index + 1}`);
    image.alt = `Un recuerdo especial, fotografía ${index + 1}`;
    image.loading = "lazy";
    image.decoding = "async";
    caption.className = "photo-caption";
    caption.textContent = `un recuerdo bonito · ${index + 1}`;
    imageButton.append(image);
    frame.append(imageButton, caption);
    photoGallery.append(frame);

    image.addEventListener("load", () => {
      frame.dataset.loaded = "true";
      updateGalleryState();
      frame.addEventListener("click", () => openLightbox(image));
    }, { once: true });
    image.addEventListener("error", () => {
      frame.remove();
      updateGalleryState();
    }, { once: true });
    image.src = `imagenes/${encodeURIComponent(safeName)}`;
  });

  updateGalleryState();
}

function updateGalleryState() {
  const loadedFrames = photoGallery.querySelectorAll(".photo-frame[data-loaded='true']");
  galleryEmpty.hidden = loadedFrames.length > 0;
}

function showNoResponse() {
  if (noAttempts >= noMessages.length || accepted) return;

  noSound.pause();
  noSound.currentTime = 0;
  noSound.play().catch((error) => {
    console.error("No se pudo reproducir sonidos/no.mp3. Añade el archivo para activar el sonido.", error);
  });

  noAttempts += 1;
  const message = noMessages[noAttempts - 1];
  responseHint.classList.remove("message-pop");
  void responseHint.offsetWidth;
  responseHint.textContent = message;
  responseHint.classList.add("message-pop");
  announcement.textContent = message;
  yesButton.classList.remove("yes-encouraged");
  void yesButton.offsetWidth;
  yesButton.classList.add("yes-encouraged");

  if (noAttempts === 4) {
    noButton.classList.add("is-disappearing");
    afterNoHint.hidden = false;
    afterNoHint.classList.add("message-pop");
    window.setTimeout(() => {
      noButton.hidden = true;
      noButton.classList.remove("is-disappearing");
    }, 420);
  }
}

function makeCelebrationBurst() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const colors = ["#d96f80", "#e7a5aa", "#c98779", "#e9c18e"];
  for (let index = 0; index < 38; index += 1) {
    const isHeart = Math.random() > .38;
    const particle = document.createElement("span");
    particle.className = isHeart ? "celebration-heart" : "celebration-petal";
    if (isHeart) {
      particle.textContent = Math.random() > .5 ? "♥" : "♡";
      particle.style.setProperty("--left", `${randomBetween(0, 100)}%`);
      particle.style.setProperty("--size", `${randomBetween(14, 31)}px`);
      particle.style.setProperty("--color", colors[Math.floor(Math.random() * colors.length)]);
      particle.style.setProperty("--duration", `${randomBetween(3.2, 6.5)}s`);
      particle.style.setProperty("--drift", `${randomBetween(-100, 100)}px`);
    } else {
      const flower = fallingFlowers[Math.floor(Math.random() * fallingFlowers.length)];
      particle.classList.add("celebration-petal--flower");
      particle.textContent = flower.glyph;
      particle.style.setProperty("--left", `${randomBetween(0, 100)}%`);
      particle.style.setProperty("--size", `${randomBetween(15, 24)}px`);
      particle.style.setProperty("--flower-color", flower.color);
      particle.style.setProperty("--duration", `${randomBetween(4.5, 7)}s`);
      particle.style.setProperty("--sway", `${randomBetween(-60, 60)}px`);
      particle.style.setProperty("--opacity", ".9");
    }

    particle.setAttribute("aria-hidden", "true");
    document.body.append(particle);
    window.setTimeout(() => particle.remove(), 7500);
  }
}

function fadeInMusic() {
  musicControl.hidden = false;
  music.volume = 0;
  music.currentTime = 0;
  const playRequest = music.play();

  if (!playRequest || typeof playRequest.then !== "function") return;

  playRequest.then(() => {
    let volume = 0;
    musicFadeTimer = window.setInterval(() => {
      volume = Math.min(volume + .05, .65);
      music.volume = volume;
      if (volume >= .65) {
        window.clearInterval(musicFadeTimer);
        musicFadeTimer = null;
      }
    }, 120);
  }).catch(() => {
    musicLabel.textContent = "No se pudo cargar la canción";
    musicButton.setAttribute("aria-label", "No se pudo cargar la música");
    musicButton.disabled = true;
  });
}

function acceptInvitation() {
  if (accepted) return;

  accepted = true;
  document.body.classList.add("is-celebrating");
  flowerScene.classList.add("flower-open");
  makeCelebrationBurst();
  fadeInMusic();
  questionCard.classList.add("is-leaving");

  window.setTimeout(() => {
    questionCard.hidden = true;
    celebration.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, 620);
}

function openLetter() {
  lastFocusedElement = document.activeElement;
  letterModal.hidden = false;
  document.body.classList.add("modal-open");
  openLetterButton.classList.add("is-open");
  closeLetterButton.focus();
}

function closeLetter() {
  letterModal.classList.add("is-closing");
  openLetterButton.classList.remove("is-open");
  window.setTimeout(() => {
    letterModal.hidden = true;
    letterModal.classList.remove("is-closing");
    document.body.classList.remove("modal-open");
    if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
  }, 360);
}

function openMemories() {
  lastFocusedElement = document.activeElement;
  memoriesModal.hidden = false;
  document.body.classList.add("modal-open");
  closeMemoriesButton.focus();
}

function closeMemories() {
  memoriesModal.classList.add("is-closing");
  window.setTimeout(() => {
    memoriesModal.hidden = true;
    memoriesModal.classList.remove("is-closing");
    document.body.classList.remove("modal-open");
    if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
  }, 360);
}

function revealFlowerSurpriseButton() {
  if (!flowerRevealButton.hidden) return;
  flowerRevealButton.hidden = false;
  announcement.textContent = "Has descubierto una sorpresa.";
}

function handleFlowerPointerDown(event) {
  if (!roseArt.contains(event.target) || (event.pointerType === "mouse" && event.button !== 0)) return;

  flowerDragState = {
    pointerId: event.pointerId,
    startX: event.clientX,
    startY: event.clientY
  };
  flowerScene.classList.add("is-dragging");
  flowerScene.setPointerCapture(event.pointerId);
}

function handleFlowerPointerMove(event) {
  if (!flowerDragState || flowerDragState.pointerId !== event.pointerId) return;

  const deltaX = event.clientX - flowerDragState.startX;
  const deltaY = event.clientY - flowerDragState.startY;
  if (Math.hypot(deltaX, deltaY) < 10) return;

  roseArt.style.setProperty("--drag-x", `${Math.max(-46, Math.min(46, deltaX))}px`);
  roseArt.style.setProperty("--drag-y", `${Math.max(-28, Math.min(28, deltaY))}px`);
  revealFlowerSurpriseButton();
}

function handleFlowerPointerEnd(event) {
  if (!flowerDragState || flowerDragState.pointerId !== event.pointerId) return;
  flowerDragState = null;
  flowerScene.classList.remove("is-dragging");
}

function getVideoEmbedUrl(rawUrl) {
  let url;
  try {
    url = new URL(rawUrl);
  } catch {
    return null;
  }

  if (url.protocol !== "http:" && url.protocol !== "https:") return null;

  const hostname = url.hostname.toLowerCase();
  if (hostname === "youtu.be") {
    const videoId = url.pathname.split("/").filter(Boolean)[0];
    if (videoId) return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`;
  }

  if (hostname === "youtube.com" || hostname.endsWith(".youtube.com") || hostname === "youtube-nocookie.com") {
    let videoId = url.searchParams.get("v");
    if (!videoId) {
      const pathMatch = url.pathname.match(/^\/(?:embed|shorts)\/([^/]+)/);
      if (pathMatch) videoId = pathMatch[1];
    }
    if (videoId) return `https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}`;
  }

  if (hostname === "vimeo.com" || hostname.endsWith(".vimeo.com")) {
    const pathMatch = url.pathname.match(/\/(\d+)/);
    if (pathMatch) return `https://player.vimeo.com/video/${pathMatch[1]}`;
  }

  return url.href;
}

function openFlowerSurprise() {
  lastFocusedElement = document.activeElement;
  flowerSurpriseModal.hidden = false;
  document.body.classList.add("modal-open");
  flowerVideoPlaceholder.hidden = false;
  flowerVideoPlaceholder.textContent = "Aquí aparecerá tu video. Pega su enlace en surpriseVideoUrl en script.js.";
  flowerSurpriseVideo.hidden = true;
  flowerVideoLink.hidden = true;

  const url = surpriseVideoUrl.trim();
  if (url) {
    const embedUrl = getVideoEmbedUrl(url);
    if (embedUrl) {
      flowerSurpriseVideo.src = embedUrl;
      flowerSurpriseVideo.hidden = false;
      flowerVideoPlaceholder.hidden = true;
      flowerVideoLink.href = url;
      flowerVideoLink.hidden = false;
    } else {
      flowerVideoPlaceholder.textContent = "El enlace no es válido. Usa una dirección que empiece con http:// o https://.";
    }
  }

  closeFlowerSurpriseButton.focus();
}

function closeFlowerSurprise() {
  flowerSurpriseModal.classList.add("is-closing");
  window.setTimeout(() => {
    flowerSurpriseModal.hidden = true;
    flowerSurpriseModal.classList.remove("is-closing");
    flowerSurpriseVideo.src = "about:blank";
    document.body.classList.remove("modal-open");
    if (lastFocusedElement instanceof HTMLElement) lastFocusedElement.focus();
  }, 360);
}

function openLightbox(image) {
  displayedPhotos = Array.from(photoGallery.querySelectorAll(".photo-frame[data-loaded='true'] img"));
  currentPhotoIndex = displayedPhotos.indexOf(image);
  if (currentPhotoIndex < 0) return;
  renderLightboxPhoto();
  lightbox.hidden = false;
  closeLightboxButton.focus();
}

function renderLightboxPhoto() {
  const image = displayedPhotos[currentPhotoIndex];
  if (!image) return;
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent = image.closest(".photo-frame").querySelector(".photo-caption").textContent;
  const hasMultiple = displayedPhotos.length > 1;
  previousPhotoButton.hidden = !hasMultiple;
  nextPhotoButton.hidden = !hasMultiple;
}

function closeLightbox() {
  lightbox.hidden = true;
  lightboxImage.removeAttribute("src");
}

function moveLightboxPhoto(direction) {
  if (displayedPhotos.length < 2) return;
  currentPhotoIndex = (currentPhotoIndex + direction + displayedPhotos.length) % displayedPhotos.length;
  renderLightboxPhoto();
}

openLetterButton.addEventListener("click", openLetter);
closeLetterButton.addEventListener("click", closeLetter);
openMemoriesButton.addEventListener("click", openMemories);
closeMemoriesButton.addEventListener("click", closeMemories);
flowerScene.addEventListener("pointerdown", handleFlowerPointerDown);
flowerScene.addEventListener("pointermove", handleFlowerPointerMove);
flowerScene.addEventListener("pointerup", handleFlowerPointerEnd);
flowerScene.addEventListener("pointercancel", handleFlowerPointerEnd);
flowerScene.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    revealFlowerSurpriseButton();
  }
});
flowerRevealButton.addEventListener("click", openFlowerSurprise);
closeFlowerSurpriseButton.addEventListener("click", closeFlowerSurprise);
featuredMemoryButton.addEventListener("click", () => {
  const revealMessage = featuredMemoryMessage.hidden;
  featuredMemoryMessage.hidden = !revealMessage;
  featuredMemoryButton.setAttribute("aria-expanded", String(revealMessage));
  featuredMemoryButton.classList.toggle("is-open", revealMessage);
});
letterModal.addEventListener("click", (event) => {
  if (event.target === letterModal) closeLetter();
});
memoriesModal.addEventListener("click", (event) => {
  if (event.target === memoriesModal) closeMemories();
});
flowerSurpriseModal.addEventListener("click", (event) => {
  if (event.target === flowerSurpriseModal) closeFlowerSurprise();
});
noButton.addEventListener("click", showNoResponse);
yesButton.addEventListener("click", acceptInvitation);
closeLightboxButton.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
previousPhotoButton.addEventListener("click", () => moveLightboxPhoto(-1));
nextPhotoButton.addEventListener("click", () => moveLightboxPhoto(1));

musicButton.addEventListener("click", () => {
  if (music.paused) {
    music.play().then(() => {
      musicLabel.textContent = "Pausar canción";
      musicIcon.textContent = "Ⅱ";
      musicButton.setAttribute("aria-label", "Pausar música");
    }).catch(() => {
      musicLabel.textContent = "No se pudo reanudar";
    });
    return;
  }

  music.pause();
  musicLabel.textContent = "Reanudar canción";
  musicIcon.textContent = "▶";
  musicButton.setAttribute("aria-label", "Reanudar música");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    if (!lightbox.hidden) closeLightbox();
    else if (!flowerSurpriseModal.hidden) closeFlowerSurprise();
    else if (!memoriesModal.hidden) closeMemories();
    else if (!letterModal.hidden) closeLetter();
    return;
  }

  if (lightbox.hidden) return;
  if (event.key === "ArrowRight") moveLightboxPhoto(1);
  if (event.key === "ArrowLeft") moveLightboxPhoto(-1);
});

addAmbientDecorations();
createPhotoGallery();
