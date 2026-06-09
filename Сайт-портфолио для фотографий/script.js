const header = document.querySelector("[data-header]");
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector(".site-nav");
const folderSection = document.querySelector("[data-folder-section]");
const folderScene = document.querySelector("[data-folder-scene]");
const folderCards = [...document.querySelectorAll("[data-folder-card]")];
const desktopFolder = document.querySelector(".desktop-folder");
const lightbox = document.querySelector("[data-lightbox-modal]");
const lightboxImage = document.querySelector("[data-lightbox-image]");
const closeLightbox = document.querySelector(".lightbox-close");
const galleryPrev = document.querySelector("[data-gallery-prev]");
const galleryNext = document.querySelector("[data-gallery-next]");
const galleryCounter = document.querySelector("[data-gallery-counter]");
const openGalleryButton = document.querySelector("[data-open-gallery]");

const galleryPhotos = [
  "assets/portfolio/photo-01.jpg",
  "assets/portfolio/photo-02.jpg",
  "assets/portfolio/photo-03.jpg",
  "assets/portfolio/photo-04.jpg",
  "assets/portfolio/photo-05.jpg",
  "assets/portfolio/photo-06.jpg",
  "assets/portfolio/photo-07.jpg",
  "assets/portfolio/photo-08.jpg",
  "assets/portfolio/photo-09.jpg",
  "assets/portfolio/photo-10.jpg",
  "assets/portfolio/photo-11.jpg",
  "assets/portfolio/photo-12.jpg",
  "assets/portfolio/photo-13.jpg",
  "assets/portfolio/photo-14.jpg",
  "assets/portfolio/photo-15.jpg",
  "assets/portfolio/photo-16.jpg",
  "assets/portfolio/photo-17.jpg",
  "assets/portfolio/photo-18.jpg",
  "assets/portfolio/photo-19.jpg",
  "assets/portfolio/photo-20.jpg",
  "assets/portfolio/photo-21.jpg",
  "assets/portfolio/photo-22.jpg",
  "assets/portfolio/photo-23.jpg",
  "assets/portfolio/photo-24.jpg",
  "assets/portfolio/photo-25.jpg",
  "assets/portfolio/photo-26.jpg",
  "assets/portfolio/photo-27.jpg",
  "assets/portfolio/photo-28.jpg",
  "assets/portfolio/photo-29.jpg",
  "assets/portfolio/photo-30.jpg",
  "assets/portfolio/photo-31.jpg",
  "assets/portfolio/photo-32.jpg",
  "assets/portfolio/photo-33.jpg",
  "assets/portfolio/photo-34.jpg",
  "assets/portfolio/photo-35.jpg",
  "assets/portfolio/photo-36.jpg",
  "assets/portfolio/photo-37.jpg",
  "assets/portfolio/photo-38.jpg",
  "assets/portfolio/photo-39.jpg",
  "assets/portfolio/photo-40.jpg",
  "assets/portfolio/photo-41.jpg",
  "assets/portfolio/photo-42.jpg",
  "assets/portfolio/photo-43.jpg",
  "assets/portfolio/photo-44.jpg",
  "assets/portfolio/photo-45.jpg",
  "assets/portfolio/photo-46.jpg",
  "assets/portfolio/photo-47.jpg"
];

const desktopTargets = [
  [-360, -220, -8],
  [-250, -245, 5],
  [-70, -225, -4],
  [120, -238, 7],
  [330, -205, -5],
  [-380, -20, 6],
  [-300, -45, -7],
  [-112, -30, 4],
  [96, -50, -6],
  [292, -36, 8],
  [390, -2, -4],
  [-330, 170, -5],
  [-160, 160, 7],
  [52, 174, -6],
  [258, 154, 4],
  [368, 170, 8],
];

const mobileTargets = [
  [-122, -205, -6],
  [10, -220, 5],
  [126, -192, -4],
  [-126, -82, 7],
  [2, -96, -5],
  [126, -66, 6],
  [-118, 42, -7],
  [14, 28, 4],
  [124, 58, -6],
  [-118, 154, 8],
  [10, 145, -4],
  [126, 160, 5],
  [-62, 252, -5],
  [78, 250, 7],
  [-142, 258, 4],
  [150, 258, -6],
];

let activeGalleryIndex = 0;

const clamp = (value, min = 0, max = 1) => Math.max(min, Math.min(max, value));
const easeOut = (value) => 1 - Math.pow(1 - clamp(value), 3);

const setMenu = (isOpen) => {
  menuToggle?.classList.toggle("is-open", isOpen);
  siteNav?.classList.toggle("is-open", isOpen);
  menuToggle?.setAttribute("aria-expanded", String(isOpen));
};

menuToggle?.addEventListener("click", () => {
  setMenu(!siteNav.classList.contains("is-open"));
});

siteNav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    setMenu(false);
  }
});

const updateHeaderState = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 12);
};

const updateFolderScene = () => {
  if (!folderSection || !folderScene || !desktopFolder) return;

  const sectionTop = folderSection.offsetTop;
  const maxScroll = Math.max(1, folderSection.offsetHeight - window.innerHeight);
  const progress = clamp((window.scrollY - sectionTop) / maxScroll);
  const isNearScene = progress > 0.02 && progress < 0.98;
  const targets = window.innerWidth <= 720 ? mobileTargets : desktopTargets;
  const emergeY = window.innerWidth <= 720 ? 188 : 218;

  folderSection.classList.toggle("is-active", isNearScene);
  desktopFolder.style.setProperty("--folder-lift", String(easeOut(progress)));

  folderCards.forEach((card, index) => {
    const [targetX, targetY, targetRot] = targets[index];
    const local = clamp((progress - index * 0.012) / 0.62);
    const eased = easeOut(local);
    const flyArc = Math.sin(eased * Math.PI) * (window.innerWidth <= 720 ? 42 : 78);
    const x = targetX * eased;
    const y = emergeY + (targetY - emergeY) * eased - flyArc;
    const rotation = targetRot * eased;
    const scale = 0.44 + eased * 0.56;
    const opacity = clamp((local - 0.04) / 0.22);

    card.style.setProperty("--card-x", `${x}px`);
    card.style.setProperty("--card-y", `${y}px`);
    card.style.setProperty("--card-rot", `${rotation}deg`);
    card.style.setProperty("--card-scale", String(scale));
    card.style.setProperty("--card-opacity", String(opacity));
    card.style.pointerEvents = opacity > 0.36 ? "auto" : "none";
    card.style.zIndex = String(4 + Math.round(eased * 12) + index);
  });
};

const formatGalleryCounter = (index) => {
  const current = String(index + 1).padStart(2, "0");
  const total = String(galleryPhotos.length).padStart(2, "0");
  return `${current} / ${total}`;
};

const showGalleryPhoto = (index) => {
  if (!lightboxImage || !galleryCounter) return;
  activeGalleryIndex = (index + galleryPhotos.length) % galleryPhotos.length;
  lightboxImage.setAttribute("src", galleryPhotos[activeGalleryIndex]);
  lightboxImage.setAttribute("alt", `Фотография из портфолио ${activeGalleryIndex + 1}`);
  galleryCounter.textContent = formatGalleryCounter(activeGalleryIndex);
};

const openGallery = (index) => {
  if (!lightbox) return;
  showGalleryPhoto(index);
  lightbox.hidden = false;
  document.body.classList.add("is-locked");
  closeLightbox?.focus();
};

const hideLightbox = () => {
  if (!lightbox || !lightboxImage) return;
  lightbox.hidden = true;
  lightboxImage.setAttribute("src", "");
  document.body.classList.remove("is-locked");
};

folderCards.forEach((card) => {
  card.addEventListener("click", () => {
    openGallery(Number(card.getAttribute("data-gallery-index") || 0));
  });
});

openGalleryButton?.addEventListener("click", () => {
  openGallery(0);
});

galleryPrev?.addEventListener("click", () => {
  showGalleryPhoto(activeGalleryIndex - 1);
});

galleryNext?.addEventListener("click", () => {
  showGalleryPhoto(activeGalleryIndex + 1);
});

closeLightbox?.addEventListener("click", hideLightbox);

lightbox?.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    hideLightbox();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenu(false);
    hideLightbox();
  }

  if (!lightbox?.hidden && event.key === "ArrowLeft") {
    showGalleryPhoto(activeGalleryIndex - 1);
  }

  if (!lightbox?.hidden && event.key === "ArrowRight") {
    showGalleryPhoto(activeGalleryIndex + 1);
  }
});

updateHeaderState();
updateFolderScene();

window.addEventListener("scroll", () => {
  updateHeaderState();
  updateFolderScene();
}, { passive: true });

window.addEventListener("resize", updateFolderScene);
window.addEventListener("load", updateFolderScene);
