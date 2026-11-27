/**
 * ========================================================
 * GALLERY SECTION CONFIGURATION & RENDERER
 * ========================================================
 * Edit this file to update the Gallery section!
 */

window.GALLERY_DATA = {
  eyebrow: "PROJECT GALLERY",
  heading: "Levonor Egeira Gallery",

  items: [
    { src: "images/gallery/g1.webp", title: "Levonor Egeira — Luxurious Master Bedroom", category: "Luxury Residences" },
    { src: "images/gallery/g2.webp", title: "Levonor Egeira — Grand Entrance Gate", category: "Arrival Boulevard" },
    { src: "images/gallery/g3.webp", title: "Levonor Egeira — Central Courtyard & Drop-off Plaza", category: "Central Courtyard" },
    { src: "images/gallery/g4.webp", title: "Levonor Egeira — Grand Double-Height Lobby", category: "Tower Arrival" },
    { src: "images/gallery/g5.webp", title: "Levonor Egeira — Main Entrance Gate at Twilight", category: "Architecture" },
    { src: "images/gallery/g6.webp", title: "Levonor Egeira — Tower Elevation against the Skyline", category: "Skyline View" }
  ]
};

window.renderGallerySection = function () {
  var data = window.GALLERY_DATA;
  if (!data) return;
  var sec = document.getElementById("gallery");
  if (!sec) return;

  var eyebrowEl = sec.querySelector(".text-center span");
  if (eyebrowEl && data.eyebrow) eyebrowEl.textContent = data.eyebrow;

  var h2 = sec.querySelector("h2");
  if (h2 && data.heading) h2.textContent = data.heading;

  // Sync global gallery items array if app.js uses it
  if (data.items && data.items.length > 0) {
    window.DYNAMIC_GALLERY_ITEMS = data.items;
    var row1 = sec.querySelector(".grid.grid-cols-1.md\\:grid-cols-2");
    var row2 = sec.querySelector(".grid.grid-cols-1.lg\\:grid-cols-2");

    function createCard(item, idx, aspectClass) {
      return `
        <div onclick="openGalleryLightbox(${idx})" class="gallery-item group relative cursor-pointer overflow-hidden rounded-[20px] shadow-sm hover:shadow-xl transition-all duration-300 bg-gray-100 ${aspectClass}">
          <img src="${item.src}" alt="${item.title}" class="w-full h-full object-cover transition-transform duration-700 ease-in-out group-hover:scale-110" />
          <div class="absolute inset-0 bg-[#222222]/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center">
            <div class="w-14 h-14 rounded-full bg-white text-black flex items-center justify-center text-xl shadow-lg transform translate-y-6 group-hover:translate-y-0 transition-transform duration-300">
              <i class="fa-solid fa-magnifying-glass-plus"></i>
            </div>
          </div>
        </div>
      `;
    }

    if (row1) {
      var r1Html = "";
      data.items.slice(0, 3).forEach(function (item, idx) {
        r1Html += createCard(item, idx, "aspect-[4/3]");
      });
      row1.innerHTML = r1Html;
    }

    if (row2 && data.items.length > 3) {
      var r2Html = "";
      data.items.slice(3, 5).forEach(function (item, idx) {
        r2Html += createCard(item, idx + 3, "aspect-[16/9]");
      });
      row2.innerHTML = r2Html;
    }
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderGallerySection);
} else {
  window.renderGallerySection();
}
