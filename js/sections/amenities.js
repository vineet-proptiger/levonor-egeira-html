/**
 * ========================================================
 * AMENITIES SECTION CONFIGURATION & RENDERER
 * ========================================================
 * Edit this file to update the Amenities section!
 */

window.AMENITIES_DATA = {
  eyebrow: "80+ LIFESTYLE AMENITIES",
  heading: "A Lifestyle That Complements Your Vision of Luxury",
  ctaText: "Explore All Amenities",
  ctaAction: "EXPLORE ALL AMENITIES",

  items: [
    {
      title: "Apex Grand Clubhouse",
      desc: "Magnificent multi-level Apex clubhouse with modern architecture & lush greenery",
      icon: "fa-solid fa-landmark"
    },
    {
      title: "Terrace Infinity Pool",
      desc: "Spectacular terrace-level infinity swimming pool with panoramic sunset views",
      icon: "fa-solid fa-person-swimming"
    },
    {
      title: "Club Harmony - Gym & Spa",
      desc: "World-class fitness studio, spa, indoor games & relaxing lounge cafe",
      icon: "fa-solid fa-dumbbell"
    },
    {
      title: "Multipurpose Sports Courts",
      desc: "Vibrant outdoor sports courts, cycling track & recreational zones",
      icon: "fa-solid fa-basketball"
    },
    {
      title: "Open-Air Amphitheatre",
      desc: "Tiered outdoor amphitheatre seating under a floral pergola & gardens",
      icon: "fa-solid fa-masks-theater"
    },
    {
      title: "Kids' Adventure Play Park",
      desc: "Safe and engaging children's adventure play zones amidst landscaped greens",
      icon: "fa-solid fa-child-reaching"
    },
    {
      title: "Central Courtyard Plaza",
      desc: "Elegant central courtyard featuring a prominent water sculpture & plaza",
      icon: "fa-solid fa-seedling"
    },
    {
      title: "Fine Dining & Banquet Lounge",
      desc: "Exclusive fine dining lounge and banquet spaces for memorable gatherings",
      icon: "fa-solid fa-utensils"
    }
  ]
};

window.renderAmenitiesSection = function () {
  var data = window.AMENITIES_DATA;
  if (!data) return;
  var sec = document.getElementById("amenities");
  if (!sec) return;

  var eyebrowEl = sec.querySelector(".text-center span");
  if (eyebrowEl && data.eyebrow) eyebrowEl.textContent = data.eyebrow;

  var h2 = sec.querySelector("h2");
  if (h2 && data.heading) h2.textContent = data.heading;

  var ctaSpan = sec.querySelector("button span");
  if (ctaSpan && data.ctaText) ctaSpan.textContent = data.ctaText;

  var grid = sec.querySelector(".grid.grid-cols-1.md\\:grid-cols-2");
  if (grid && data.items && data.items.length > 0) {
    var html = "";
    data.items.forEach(function (item, idx) {
      var delayAttr = (idx % 2 === 1) ? ' data-aos-delay="50"' : '';
      html += `
        <div class="group bg-white rounded-2xl sm:rounded-[26px] p-5 sm:p-6 border border-neutral-200 hover:border-black shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_32px_rgba(0,0,0,0.09)] transition-all duration-300 flex items-start gap-4 sm:gap-5" data-aos="fade-up"${delayAttr}>
          <div class="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-black text-[#DFBA73] flex items-center justify-center text-xl sm:text-2xl shrink-0 group-hover:scale-105 group-hover:bg-neutral-800 transition-all duration-300 shadow-md">
            <i class="${item.icon}"></i>
          </div>
          <div class="flex-1 min-w-0 pr-1">
            <h3 class="text-black font-semibold text-[16px] sm:text-[18.5px] leading-snug m-0 group-hover:text-black transition-colors">
              ${item.title}
            </h3>
            <p class="text-gray-600 text-[12.5px] sm:text-[13px] leading-relaxed mt-2 m-0 font-medium">
              ${item.desc}
            </p>
          </div>
        </div>
      `;
    });
    grid.innerHTML = html;
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderAmenitiesSection);
} else {
  window.renderAmenitiesSection();
}
