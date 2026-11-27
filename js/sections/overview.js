/**
 * ========================================================
 * OVERVIEW SECTION CONFIGURATION & RENDERER
 * ========================================================
 * Edit this file to update the Overview section!
 */

window.OVERVIEW_DATA = {
  eyebrow: "WELLNESS ARCHITECTURE",
  heading: "OVERVIEW",
  image: "images/about/about.webp",
  imageAlt: "Levonor Egeira - Tower Elevation",

  paragraphs: [
    "Levonor Egeira, situated near ORR Exit 2, Radial Rd. 7, Kollur, Hyderabad, epitomizes luxury living with its thoughtfully designed high-rise residential enclave. Sprawling across 4.7 acres, the development comprises three iconic towers, each boasting 35 floors of architectural brilliance. It is meticulously crafted to provide a harmonious blend of elegance and functionality, catering to those who value a bespoke lifestyle.",
    "The property features expansive living spaces, lush landscaped gardens, and an array of premium amenities that redefine comfort. Residents can enjoy modern conveniences like state-of-the-art fitness centers, swimming pools, dedicated play areas, and serene green zones for relaxation. The strategic location ensures seamless connectivity to major city hubs while maintaining a tranquil environment away from the city's hustle."
  ],

  features: [
    { title: "4.7 Acres", desc: "Total Project Area" },
    { title: "03 Towers", desc: "35-Floor Residential Towers" },
    { title: "744 Flats", desc: "Total Luxury Residences" }
  ]
};

window.renderOverviewSection = function () {
  var data = window.OVERVIEW_DATA;
  if (!data) return;
  var sec = document.getElementById("overview");
  if (!sec) return;

  var eyebrowEl = sec.querySelector(".fa-location-dot + span");
  if (eyebrowEl && data.eyebrow) eyebrowEl.textContent = data.eyebrow;

  var h2 = sec.querySelector("h2");
  if (h2 && data.heading) h2.textContent = data.heading;

  var img = sec.querySelector("img");
  if (img) {
    if (data.image) img.src = data.image;
    if (data.imageAlt) img.alt = data.imageAlt;
  }

  var pContainer = sec.querySelector(".lg\\:col-span-7 > div > div");
  if (pContainer && data.paragraphs && data.paragraphs.length > 0) {
    var pHtml = "";
    data.paragraphs.forEach(function (text, idx) {
      var marginClass = idx < data.paragraphs.length - 1 ? "m-0 mb-3 text-justify sm:text-left" : "m-0 text-justify sm:text-left";
      pHtml += `<p class="${marginClass}">${text}</p>`;
    });
    pContainer.innerHTML = pHtml;
  }

  var featGrid = sec.querySelector(".grid.grid-cols-1.sm\\:grid-cols-3");
  if (featGrid && data.features && data.features.length > 0) {
    var fHtml = "";
    data.features.forEach(function (feat, idx) {
      var padClass = "py-2 sm:py-0 sm:px-3 text-left";
      if (idx === 0) padClass = "pb-2 sm:pb-0 sm:pr-3 text-left";
      if (idx === data.features.length - 1) padClass = "pt-2 sm:pt-0 sm:pl-3 text-left";
      fHtml += `
        <div class="${padClass}">
          <span class="text-base sm:text-lg font-black text-[#111827] block">${feat.title}</span>
          <span class="text-xs text-neutral-600 font-medium block mt-0.5">${feat.desc}</span>
        </div>
      `;
    });
    featGrid.innerHTML = fHtml;
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderOverviewSection);
} else {
  window.renderOverviewSection();
}
