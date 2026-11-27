/**
 * ========================================================
 * MASTER PLAN & FLOOR PLANS CONFIGURATION & RENDERER
 * ========================================================
 * Edit this file to update the Master Plan & Floor Plans section!
 */

window.MASTERPLAN_DATA = {
  eyebrow: "MASTER PLAN & FLOOR PLANS",
  heading: "Site & Floor Plans",

  masterTabLabel: "Master Plan",
  floorTabLabel: "Floor Plan",

  masterPlan: {
    image: "images/masterplan/masterplan.webp",
    alt: "Levonor Egeira Master Plan",
    btnText: "Download Master Plan",
    modalAction: "UNLOCK HIGH-RES MASTER PLAN"
  },

  floorPlans: [
    {
      title: "3 BHK East/West Facing",
      area: "Saleable Area: 1875 Sq.ft. ~ 2305 Sq.ft.",
      image: "images/masterplan/3bhk.webp",
      alt: "Levonor Egeira 3 BHK East/West Facing Floor Plan",
      btnText: "Download Floor Plans",
      modalAction: "ENQUIRE: 3 BHK EAST/WEST FACING FLOOR PLAN"
    },
    {
      title: "3 BHK West Facing",
      area: "Saleable Area: 2425 Sq.ft. ~ 2660 Sq.ft.",
      image: "images/masterplan/3bhk.webp",
      alt: "Levonor Egeira 3 BHK West Facing Floor Plan",
      btnText: "Download Floor Plans",
      modalAction: "ENQUIRE: 3 BHK WEST FACING FLOOR PLAN"
    }
  ]
};

window.renderMasterPlanSection = function () {
  var data = window.MASTERPLAN_DATA;
  if (!data) return;
  var sec = document.getElementById("masterplan");
  if (!sec) return;

  var eyebrowEl = sec.querySelector(".text-center span");
  if (eyebrowEl && data.eyebrow) eyebrowEl.textContent = data.eyebrow;

  var h2 = sec.querySelector("h2");
  if (h2 && data.heading) h2.textContent = data.heading;

  var masterBtnSpan = document.querySelector("#tab-btn-master span");
  if (masterBtnSpan && data.masterTabLabel) masterBtnSpan.textContent = data.masterTabLabel;

  var floorBtnSpan = document.querySelector("#tab-btn-floor span");
  if (floorBtnSpan && data.floorTabLabel) floorBtnSpan.textContent = data.floorTabLabel;

  // Master Plan Tab Content
  var masterTab = document.getElementById("tab-content-master");
  if (masterTab && data.masterPlan) {
    var mImg = masterTab.querySelector("img");
    if (mImg) {
      if (data.masterPlan.image) mImg.src = data.masterPlan.image;
      if (data.masterPlan.alt) mImg.alt = data.masterPlan.alt;
    }
    var mBtnSpan = masterTab.querySelector("span.bg-white");
    if (mBtnSpan && data.masterPlan.btnText) {
      mBtnSpan.innerHTML = `<i class="fa-solid fa-file-arrow-down text-black group-hover:text-white"></i> ${data.masterPlan.btnText}`;
    }
  }

  // Floor Plan Tab Content
  var floorTab = document.getElementById("tab-content-floor");
  if (floorTab && data.floorPlans && data.floorPlans.length > 0) {
    var html = "";
    data.floorPlans.forEach(function (fp) {
      html += `
        <div
          onclick="openLeadModal('${fp.modalAction}')"
          class="bg-white rounded-[22px] shadow-[0_8px_30px_rgba(0,0,0,0.06)] overflow-hidden border border-[#f3f4f6] cursor-pointer hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)] hover:border-black/30 transition-all duration-300 group flex flex-col justify-between"
        >
          <div class="relative w-full aspect-[4/3] bg-gray-50 p-6 flex items-center justify-center border-b border-[#f3f4f6] overflow-hidden">
            <img
              src="${fp.image}"
              alt="${fp.alt}"
              class="w-full h-full object-contain filter blur-[6px] transition-transform duration-500 group-hover:scale-105"
            />
            <div class="absolute inset-0 bg-black/20 flex flex-col items-center justify-center gap-2 transition-colors group-hover:bg-black/30">
              <div class="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center text-sm shadow-md">
                <i class="fa-solid fa-lock"></i>
              </div>
              <span class="bg-white text-[#111111] px-4 py-2 rounded-full text-xs font-bold shadow-md flex items-center gap-1.5 group-hover:bg-black group-hover:text-white transition-colors">
                <i class="fa-solid fa-eye text-black group-hover:text-white"></i>
                ${fp.btnText}
              </span>
            </div>
          </div>
          <div class="py-5 px-4 text-center">
            <h4 class="text-[#111111] font-semibold text-[17px] sm:text-[19px] m-0">
              ${fp.title}
            </h4>
            <p class="text-[#6c757d] text-[14px] font-semibold mt-1 m-0">
              ${fp.area}
            </p>
          </div>
        </div>
      `;
    });
    floorTab.innerHTML = html;
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderMasterPlanSection);
} else {
  window.renderMasterPlanSection();
}
