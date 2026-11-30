// =========================================================================
// DONNÉES COMPLÈTES DES 4 SÉRIES PHOTO DE BAPT4PIC (39 PHOTOS INTÉGRÉES)
// =========================================================================
const SERIES_DATA = {
  boxe: {
    title: "Boxe 2026",
    description: "Intensité du ring, préparation en vestiaire et impacts sous les projecteurs.",
    photos: [
      { src: "images/boxe/photo-principale-boxe.jpg", caption: "Boxe 2026 — Couverture" },
      { src: "images/boxe/IMG_9855.jpg", caption: "Boxe 2026 — 01" },
      { src: "images/boxe/IMG_9851.jpg", caption: "Boxe 2026 — 02" },
      { src: "images/boxe/IMG_9843.jpg", caption: "Boxe 2026 — 03" },
      { src: "images/boxe/IMG_9823.jpg", caption: "Boxe 2026 — 04" },
      { src: "images/boxe/IMG_9812.jpg", caption: "Boxe 2026 — 05" },
      { src: "images/boxe/IMG_9810.jpg", caption: "Boxe 2026 — 06" },
      { src: "images/boxe/IMG_9790.jpg", caption: "Boxe 2026 — 07" },
      { src: "images/boxe/IMG_9783.jpg", caption: "Boxe 2026 — 08" },
      { src: "images/boxe/IMG_9773.jpg", caption: "Boxe 2026 — 09" },
      { src: "images/boxe/IMG_9732.jpg", caption: "Boxe 2026 — 10" },
      { src: "images/boxe/IMG_9721.jpg", caption: "Boxe 2026 — 11" },
      { src: "images/boxe/IMG_9658-2.jpg", caption: "Boxe 2026 — 12" },
      { src: "images/boxe/IMG_9633.jpg", caption: "Boxe 2026 — 13" },
      { src: "images/boxe/IMG_9607.jpg", caption: "Boxe 2026 — 14" },
      { src: "images/boxe/IMG_9534.jpg", caption: "Boxe 2026 — 15" },
      { src: "images/boxe/IMG_9523.jpg", caption: "Boxe 2026 — 16" },
      { src: "images/boxe/IMG_9518.jpg", caption: "Boxe 2026 — 17" }
    ]
  },
  basket: {
    title: "Basket 2026",
    description: "Action sur le parquet, duels défensifs et envolées au cercle.",
    photos: [
      { src: "images/basket/photo-principale-basket.jpg", caption: "Basket 2026 — Couverture" },
      { src: "images/basket/IMG_9381.jpg", caption: "Basket 2026 — 01" },
      { src: "images/basket/IMG_9377.jpg", caption: "Basket 2026 — 02" },
      { src: "images/basket/IMG_9367.jpg", caption: "Basket 2026 — 03" },
      { src: "images/basket/IMG_9353.jpg", caption: "Basket 2026 — 04" },
      { src: "images/basket/IMG_9346.jpg", caption: "Basket 2026 — 05" },
      { src: "images/basket/IMG_9332.jpg", caption: "Basket 2026 — 06" },
      { src: "images/basket/IMG_9316.jpg", caption: "Basket 2026 — 07" },
      { src: "images/basket/IMG_9289.jpg", caption: "Basket 2026 — 08" }
    ]
  },
  marseille: {
    title: "Marseille",
    description: "Atmosphère urbaine, pétanque et lumière méditerranéenne à Marseille.",
    photos: [
      { src: "images/marseille/photo-principale-marseille.jpg", caption: "Marseille — Couverture" },
      { src: "images/marseille/IMG_9498.jpg", caption: "Marseille — 01" },
      { src: "images/marseille/IMG_9496.jpg", caption: "Marseille — 02" },
      { src: "images/marseille/IMG_9486.jpg", caption: "Marseille — 03" },
      { src: "images/marseille/IMG_9483.jpg", caption: "Marseille — 04" },
      { src: "images/marseille/IMG_9450.jpg", caption: "Marseille — 05" },
      { src: "images/marseille/IMG_9438.jpg", caption: "Marseille — 06" },
      { src: "images/marseille/IMG_9411.jpg", caption: "Marseille — 07" },
      { src: "images/marseille/IMG_9406.jpg", caption: "Marseille — 08" },
      { src: "images/marseille/IMG_9404.jpg", caption: "Marseille — 09" },
      { src: "images/marseille/IMG_9387.jpg", caption: "Marseille — 10" }
    ]
  },
  tennis: {
    title: "Tennis",
    description: "Concentration, vitesse d'exécution et précision du service.",
    photos: [
      { src: "images/tennis/photo-principale-tennis.jpg", caption: "Tennis — Couverture" }
    ]
  }
};

// =========================================================================
// ÉLÉMENTS DOM & NAVIGATION
// =========================================================================
const pageViews = document.querySelectorAll(".page-view");
const seriesTriggers = document.querySelectorAll("[data-open-series]");
const navTriggers = document.querySelectorAll("[data-nav]");
const pillBtns = document.querySelectorAll(".pill-btn");
const drawerLinks = document.querySelectorAll(".drawer-link");
const floatingArrow = document.getElementById("floatingHomeArrow");

// Menu Burger (haut à gauche)
const burgerBtn = document.getElementById("burgerBtn");
const burgerDrawer = document.getElementById("burgerDrawer");
const drawerBackdrop = document.getElementById("drawerBackdrop");

// Galerie
const galleryTitle = document.getElementById("galleryTitle");
const galleryDesc = document.getElementById("galleryDesc");
const photoCount = document.getElementById("photoCount");
const masonryGrid = document.getElementById("masonryGrid");

// Lightbox
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbCaption = document.getElementById("lbCaption");
const lbClose = document.getElementById("lbClose");
const lbPrev = document.getElementById("lbPrev");
const lbNext = document.getElementById("lbNext");

let currentPhotos = [];
let currentIndex = 0;

function openDrawer() {
  burgerBtn.classList.add("is-open");
  burgerBtn.setAttribute("aria-expanded", "true");
  burgerBtn.setAttribute("aria-label", "Fermer le menu de navigation");
  burgerDrawer.classList.add("open");
  burgerDrawer.setAttribute("aria-hidden", "false");
  drawerBackdrop.classList.add("open");
  drawerBackdrop.setAttribute("aria-hidden", "false");
}

function closeDrawer() {
  burgerBtn.classList.remove("is-open");
  burgerBtn.setAttribute("aria-expanded", "false");
  burgerBtn.setAttribute("aria-label", "Ouvrir le menu de navigation");
  burgerDrawer.classList.remove("open");
  burgerDrawer.setAttribute("aria-hidden", "true");
  drawerBackdrop.classList.remove("open");
  drawerBackdrop.setAttribute("aria-hidden", "true");
}

function toggleDrawer() {
  if (burgerDrawer.classList.contains("open")) {
    closeDrawer();
  } else {
    openDrawer();
  }
}

burgerBtn.addEventListener("click", toggleDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);

function setActiveDrawerItem(key) {
  drawerLinks.forEach(link => {
    link.classList.toggle("active", link.dataset.drawerKey === key);
  });
}

function getActiveViewId() {
  const active = document.querySelector(".page-view.active");
  return active ? active.id : "view-home";
}

function updateFloatingArrowVisibility() {
  const activeId = getActiveViewId();
  if (activeId !== "view-home" || window.scrollY > 140) {
    floatingArrow.classList.add("visible");
  } else {
    floatingArrow.classList.remove("visible");
  }
}

function switchPage(viewId, pushState = true) {
  closeDrawer();
  pageViews.forEach(v => v.classList.remove("active"));
  const target = document.getElementById(viewId);
  if (target) target.classList.add("active");

  if (viewId === "view-home") setActiveDrawerItem("home");
  if (viewId === "view-apropos") setActiveDrawerItem("apropos");
  if (viewId === "view-contact") setActiveDrawerItem("contact");

  window.scrollTo({ top: 0, behavior: "smooth" });
  updateFloatingArrowVisibility();

  if (pushState) {
    const hash = viewId === "view-home" ? "#accueil" : `#${viewId.replace("view-", "")}`;
    history.pushState({ viewId }, "", hash);
  }
}

function openSeriesPage(seriesKey, pushState = true) {
  const series = SERIES_DATA[seriesKey];
  if (!series) return;

  closeDrawer();
  galleryTitle.textContent = series.title;
  galleryDesc.textContent = series.description;
  const total = series.photos.length;
  photoCount.textContent = `${total} ${total > 1 ? "photos" : "photo"}`;

  pillBtns.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.openSeries === seriesKey);
  });
  setActiveDrawerItem(seriesKey);

  currentPhotos = series.photos.map(p => ({
    src: p.src,
    caption: p.caption || series.title
  }));

  masonryGrid.innerHTML = "";
  currentPhotos.forEach((photo, idx) => {
    const item = document.createElement("div");
    item.className = "masonry-item";

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.caption;
    img.loading = "lazy";

    item.appendChild(img);
    item.addEventListener("click", () => openLightbox(idx));
    masonryGrid.appendChild(item);
  });

  switchPage("view-gallery", false);
  setActiveDrawerItem(seriesKey);
  if (pushState) {
    history.pushState({ viewId: "view-gallery", seriesKey }, "", `#${seriesKey}`);
  }
}

function goHomeScreen() {
  closeDrawer();
  if (getActiveViewId() !== "view-home") {
    switchPage("view-home", true);
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

seriesTriggers.forEach(el => {
  const key = el.dataset.openSeries;
  el.addEventListener("click", (e) => {
    e.preventDefault();
    openSeriesPage(key, true);
  });
  if (el.classList.contains("section-card")) {
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openSeriesPage(key, true);
      }
    });
  }
});

navTriggers.forEach(el => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    const target = el.dataset.nav;
    if (target === "home") goHomeScreen();
    if (target === "apropos") switchPage("view-apropos", true);
    if (target === "contact") switchPage("view-contact", true);
  });
});

floatingArrow.addEventListener("click", goHomeScreen);

window.addEventListener("popstate", (e) => {
  const state = e.state;
  if (!state || state.viewId === "view-home") {
    switchPage("view-home", false);
  } else if (state.viewId === "view-gallery" && state.seriesKey) {
    openSeriesPage(state.seriesKey, false);
  } else {
    switchPage(state.viewId, false);
  }
});

window.addEventListener("scroll", updateFloatingArrowVisibility, { passive: true });

// =========================================================================
// VISIONNEUSE LIGHTBOX PLEIN ÉCRAN
// =========================================================================
function openLightbox(index) {
  currentIndex = index;
  updateLightbox();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
}

function updateLightbox() {
  const item = currentPhotos[currentIndex];
  if (!item) return;
  lbImg.src = item.src;
  lbImg.alt = item.caption;
  lbCaption.textContent = `${item.caption} (${currentIndex + 1} / ${currentPhotos.length})`;
}

function nextPhoto() {
  currentIndex = (currentIndex + 1) % currentPhotos.length;
  updateLightbox();
}

function prevPhoto() {
  currentIndex = (currentIndex - 1 + currentPhotos.length) % currentPhotos.length;
  updateLightbox();
}

lbClose.addEventListener("click", closeLightbox);
lbNext.addEventListener("click", nextPhoto);
lbPrev.addEventListener("click", prevPhoto);
lightbox.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    if (lightbox.classList.contains("open")) {
      closeLightbox();
    } else if (burgerDrawer.classList.contains("open")) {
      closeDrawer();
    }
    return;
  }
  if (!lightbox.classList.contains("open")) return;
  if (e.key === "ArrowRight") nextPhoto();
  if (e.key === "ArrowLeft") prevPhoto();
});

document.addEventListener("contextmenu", (e) => {
  if (e.target.tagName === "IMG") e.preventDefault();
});

history.replaceState({ viewId: "view-home" }, "", "#accueil");
updateFloatingArrowVisibility();
