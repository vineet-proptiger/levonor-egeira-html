/**
 * ========================================================
 * LOCATION SECTION CONFIGURATION & RENDERER
 * ========================================================
 * Edit this file to update the Location & Connectivity section!
 */

window.LOCATION_DATA = {
  eyebrow: "LOCATION ADVANTAGES",
  heading: "Seamless Connectivity",

  addressTag: "Origin: Levonor Egeira",
  address: "Near ORR Exit 2, Radial Rd. 7, Kollur, Hyderabad",
  mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3805.934757851067!2d78.2392478!3d17.462836499999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcbeda7e65f3005%3A0xa6149e94ef3954e5!2sLevonor%20Egeira!5e0!3m2!1sen!2sin!4v1789802427864!5m2!1sen!2sin",
  openMapsBtnText: "Open Maps",

  landmarks: [
    { name: "ORR Exit 2", distance: "5 mins", icon: "fa-solid fa-road" },
    { name: "Kollur MMTS Station", distance: "10 mins", icon: "fa-solid fa-train-subway" },
    { name: "Gachibowli IT Hub", distance: "20 mins", icon: "fa-solid fa-briefcase" },
    { name: "Financial District", distance: "25 mins", icon: "fa-solid fa-building" },
    { name: "Rajiv Gandhi International Airport", distance: "45 mins", icon: "fa-solid fa-plane-departure" },
    { name: "Samashti International School", distance: "3 Km", icon: "fa-solid fa-graduation-cap" },
    { name: "Aksha Hospitals", distance: "11.7 Km", icon: "fa-solid fa-hospital" },
    { name: "University of Hyderabad", distance: "13 Km", icon: "fa-solid fa-university" },
  ]
};

window.renderLocationSection = function () {
  var data = window.LOCATION_DATA;
  if (!data) return;
  var sec = document.getElementById("location");
  if (!sec) return;

  var eyebrowEl = sec.querySelector(".text-center span");
  if (eyebrowEl && data.eyebrow) eyebrowEl.textContent = data.eyebrow;

  var h2 = sec.querySelector("h2");
  if (h2 && data.heading) h2.textContent = data.heading;

  // Landmarks Grid
  var grid = sec.querySelector(".grid.grid-cols-1.sm\\:grid-cols-2");
  if (grid && data.landmarks && data.landmarks.length > 0) {
    var html = "";
    data.landmarks.forEach(function (lm) {
      html += `
        <div class="bg-white rounded-xl p-3 sm:p-3.5 border border-gray-200/80 hover:border-black shadow-[0_2px_10px_rgba(0,0,0,0.02)] hover:shadow-[0_6px_20px_rgba(0,0,0,0.08)] transition-all duration-200 flex flex-col justify-between group">
          <div class="flex items-center gap-2.5 mb-2">
            <span class="w-7 h-7 rounded-lg bg-gray-50 group-hover:bg-neutral-100 text-gray-500 group-hover:text-black flex items-center justify-center text-xs shrink-0 transition-colors">
              <i class="${lm.icon}"></i>
            </span>
            <h5 class="font-extrabold text-[12.5px] sm:text-[13px] text-gray-800 group-hover:text-black leading-snug m-0 transition-colors">
              ${lm.name}
            </h5>
          </div>
          <div class="pt-2 border-t border-gray-100 flex items-center justify-between">
            <span class="text-[10px] font-bold uppercase tracking-wider text-gray-400">Distance</span>
            <span class="px-2 py-0.5 rounded-md bg-[#f8fafc] group-hover:bg-neutral-100 text-black font-black text-[11px] transition-colors border border-gray-100">
              ${lm.distance}
            </span>
          </div>
        </div>
      `;
    });
    grid.innerHTML = html;
  }

  // Google Map iframe & Directions Dock
  var iframe = sec.querySelector("iframe");
  if (iframe && data.mapEmbedUrl) {
    iframe.src = data.mapEmbedUrl;
    if (data.address) iframe.title = data.address + " Google Maps Location";
  }

  var addressTagEl = sec.querySelector(".backdrop-blur-md span");
  if (addressTagEl && data.addressTag) addressTagEl.textContent = data.addressTag;

  var addressStrong = sec.querySelector(".backdrop-blur-md strong");
  if (addressStrong && data.address) addressStrong.textContent = data.address;

  var openMapsLink = sec.querySelector(".backdrop-blur-md a");
  if (openMapsLink && data.address) {
    openMapsLink.href = "https://maps.google.com/?q=" + encodeURIComponent(data.address);
    var btnSpan = openMapsLink.querySelector("span");
    if (btnSpan && data.openMapsBtnText) btnSpan.textContent = data.openMapsBtnText;
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderLocationSection);
} else {
  window.renderLocationSection();
}
