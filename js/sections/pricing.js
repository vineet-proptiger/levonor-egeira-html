/**
 * ========================================================
 * PRICING SECTION CONFIGURATION & RENDERER
 * ========================================================
 * Edit this file to update the Pricing section!
 */

window.PRICING_DATA = {
  eyebrow: "PRICE LIST",
  heading: "Configurations & Pricing",

  plans: [
    {
      badge: "3 BHK • EAST/WEST FACING",
      planTag: "3 BHK PLAN",
      title: "3 BHK East/West Facing",
      image: "images/masterplan/3bhk.webp",
      imageAlt: "Levonor Egeira 3 BHK East/West Facing Floor Plan",
      highlights: [
        "Unlock Pricing & Floor Plans",
        "Prime Near ORR Exit 2, Radial Rd. 7, Kollur Location"
      ],
      price: "₹ 1.66 Cr*",
      areaLabel: "Saleable Area:",
      areaValue: "1875 – 2305 Sq.Ft.",
      btnText: "GET DETAILS",
      modalAction: "ENQUIRE: 3 BHK EAST/WEST FACING PRICE SHEET",
      unlockAction: "UNLOCK FLOOR PLAN: 3 BHK EAST/WEST FACING"
    },
    {
      badge: "3 BHK • WEST FACING",
      planTag: "3 BHK PLAN",
      title: "3 BHK West Facing",
      image: "images/masterplan/3bhk.webp",
      imageAlt: "Levonor Egeira 3 BHK West Facing Floor Plan",
      highlights: [
        "Unlock Pricing & Floor Plans",
        "Prime Near ORR Exit 2, Radial Rd. 7, Kollur Location"
      ],
      price: "Ask For Price",
      areaLabel: "Saleable Area:",
      areaValue: "2425 – 2660 Sq.Ft.",
      btnText: "GET DETAILS",
      modalAction: "ENQUIRE: 3 BHK WEST FACING PRICE SHEET",
      unlockAction: "UNLOCK FLOOR PLAN: 3 BHK WEST FACING"
    }
  ]
};

window.renderPricingSection = function () {
  var data = window.PRICING_DATA;
  if (!data) return;
  var sec = document.getElementById("pricing");
  if (!sec) return;

  var eyebrowEl = sec.querySelector(".text-center span");
  if (eyebrowEl && data.eyebrow) eyebrowEl.textContent = data.eyebrow;

  var h2 = sec.querySelector("h2");
  if (h2 && data.heading) h2.textContent = data.heading;

  var container = sec.querySelector(".space-y-5.sm\\:space-y-6");
  if (container && data.plans && data.plans.length > 0) {
    var html = "";
    data.plans.forEach(function (plan) {
      var highlightsHtml = "";
      if (plan.highlights) {
        plan.highlights.forEach(function (h) {
          highlightsHtml += `<div class="flex items-center gap-2.5"><i class="fa-solid fa-circle-check text-black text-[13px]"></i><span>${h}</span></div>`;
        });
      }

      html += `
        <div class="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 lg:p-7 border border-neutral-200/90 hover:border-black transition-all duration-300 shadow-[0_8px_25px_rgba(0,0,0,0.05)] hover:shadow-[0_16px_35px_rgba(0,0,0,0.1)] relative overflow-hidden group" data-aos="fade-up">
          <div class="absolute top-0 left-0 right-0 h-1.5 bg-black"></div>
          <div class="hidden lg:flex items-center justify-between gap-6 xl:gap-8">
            <div onclick="openLeadModal('${plan.unlockAction}')" class="relative w-44 xl:w-48 h-36 rounded-xl bg-[#f8fafc] border border-gray-200/90 p-2.5 flex items-center justify-center shrink-0 cursor-pointer overflow-hidden group/plan shadow-xs">
              <img src="${plan.image}" alt="${plan.imageAlt}" class="w-full h-full object-contain filter blur-[3.5px] scale-105 transition-all duration-500 group-hover/plan:blur-[2px]" />
              <div class="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#1f2937] text-[9.5px] font-bold text-white tracking-wider uppercase shadow-xs">${plan.planTag}</div>
              <div class="absolute inset-0 bg-black/20 flex items-center justify-center group-hover/plan:bg-black/35 transition-colors"><div class="px-3.5 py-1.5 rounded-lg bg-black/90 border border-white/15 text-white text-[11px] font-bold flex items-center gap-1.5 shadow-md"><i class="fa-solid fa-lock text-[#DFBA73] text-[10px]"></i><span>Unlock Plan</span></div></div>
            </div>
            <div class="flex-1 flex flex-col justify-between">
              <div class="flex flex-wrap items-center gap-2 mb-2"><span class="px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-[#f1f5f9] text-[#1e293b]">${plan.badge}</span></div>
              <h3 class="text-[#0f172a] font-bold text-[20px] xl:text-[22px] tracking-tight m-0 mb-3">${plan.title}</h3>
              <div class="flex flex-col gap-2 text-xs sm:text-[13px] text-gray-700 font-medium">${highlightsHtml}</div>
            </div>
            <div class="pl-6 xl:pl-8 border-l border-gray-200/80 flex flex-col items-end justify-center shrink-0 min-w-[240px]">
              <div class="text-right">
                <span class="text-[11px] font-semibold uppercase tracking-wider text-gray-400 block">Starting Price</span>
                <strong class="text-[26px] xl:text-[29px] font-black tracking-tight block text-black leading-tight mt-0.5">${plan.price}</strong>
                <span class="text-xs font-semibold text-gray-700 block mt-1">${plan.areaLabel} <strong class="text-gray-900 font-bold">${plan.areaValue}</strong></span>
              </div>
              <button type="button" onclick="openLeadModal('${plan.modalAction}')" class="mt-4 w-full px-5 py-3 rounded-xl font-bold text-xs sm:text-[13.5px] transition-all duration-300 shadow-md hover:shadow-lg active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap bg-black hover:bg-neutral-800 text-white"><i class="fa-solid fa-file-invoice text-sm"></i><span>${plan.btnText}</span></button>
            </div>
          </div>
          <div class="flex flex-col gap-3.5 lg:hidden">
            <div><span class="inline-block px-2.5 py-0.5 rounded text-[10.5px] font-bold uppercase tracking-wider bg-[#f1f5f9] text-[#1e293b]">${plan.badge}</span><h3 class="text-[#0f172a] font-bold text-[17px] sm:text-[19px] tracking-tight m-0 mt-1.5">${plan.title}</h3></div>
            <div class="flex items-center gap-3.5 p-3 rounded-xl bg-[#f8fafc] border border-gray-200/80"><div class="flex-1 min-w-0"><span class="text-[10px] font-semibold uppercase tracking-wider text-gray-400 block">Starting Price</span><strong class="text-[19px] sm:text-[20px] font-black tracking-tight block text-black leading-tight">${plan.price}</strong><span class="text-[11px] font-semibold text-gray-700 block mt-0.5">Area: <strong class="text-gray-900 font-bold">${plan.areaValue}</strong></span></div></div>
            <button type="button" onclick="openLeadModal('${plan.modalAction}')" class="w-full py-3.5 px-4 rounded-xl font-bold text-xs sm:text-[13.5px] transition-all duration-300 shadow-md cursor-pointer flex items-center justify-center gap-2 bg-black hover:bg-neutral-800 text-white"><i class="fa-solid fa-file-invoice text-sm"></i><span>${plan.btnText}</span></button>
          </div>
        </div>
      `;
    });
    container.innerHTML = html;
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderPricingSection);
} else {
  window.renderPricingSection();
}
