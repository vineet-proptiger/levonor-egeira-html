/**
 * ========================================================
 * FOOTER SECTION CONFIGURATION & RENDERER
 * ========================================================
 * Edit this file to update the Footer section!
 */

window.FOOTER_DATA = {
  title: "LEVONOR EGEIRA",
  subtitle: "Landmark Integrated Development — Near ORR Exit 2, Radial Rd. 7, Kollur, Hyderabad",
  description: "Levonor Projects is a distinguished name in Hyderabad's real estate landscape, known for crafting high-quality residential and commercial developments. Levonor emphasizes sustainable practices, modern architecture, and timely project execution to ensure lasting value for its clients.",
  reraLabel: "RERA No :",
  reraNumber: "P01100005935",
  copyright: "© 2026 Levonor Egeira. All rights reserved.",
  disclaimer: "This is not the official website of the developer. The information depicted herein, including master plans, floor plans, furniture layout, fittings, illustrations, specifications, designs, dimensions, rendered views, colours, amenities and facilities etc., are subject to change without notification as may be required by the relevant authorities or the Developer's architect. This advertisement is an invitation to offer and shall not be construed as an offer or contract. * Prices subject to change without notice. All taxes extra as applicable."
};

window.renderFooterSection = function () {
  var data = window.FOOTER_DATA;
  if (!data) return;
  var footer = document.querySelector("footer");
  if (!footer) return;

  var h2 = footer.querySelector("h2");
  if (h2 && data.title) h2.textContent = data.title;

  var sub = h2 ? h2.nextElementSibling : null;
  if (sub && data.subtitle) sub.textContent = data.subtitle;

  var desc = footer.querySelector("p.text-neutral-400");
  if (desc && data.description) desc.textContent = data.description;

  var reraBadge = footer.querySelector(".inline-flex.items-center");
  if (reraBadge) {
    if (data.reraNumber) {
      reraBadge.style.display = "inline-flex";
      var label = data.reraLabel ? data.reraLabel : "RERA No :";
      reraBadge.innerHTML = `${label} <strong class="text-white font-bold ml-1.5 tracking-wide">${data.reraNumber}</strong>`;
    } else {
      reraBadge.style.display = "none";
    }
  }

  var copyP = footer.querySelector(".flex-col.sm\\:flex-row p");
  if (copyP && data.copyright) copyP.textContent = data.copyright;

  var discP = footer.querySelector(".text-neutral-500 p");
  if (discP && data.disclaimer) {
    discP.innerHTML = `<strong class="text-neutral-400">Disclaimer:</strong> ${data.disclaimer}`;
  }
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", window.renderFooterSection);
} else {
  window.renderFooterSection();
}
