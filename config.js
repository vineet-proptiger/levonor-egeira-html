// ===============================================================
// 1. MASTER THEME COLORS (1 place se poore project ke colors change karein)
// ===============================================================
window.THEME_COLORS = {
  primary: "#000000",      // ⚫ Primary / Button Color (Black)
  accent: "#DFBA73",       // ✨ Luxury Gold Accent Color
  hover: "#333333",        // 🔘 Button Hover Color
  btnText: "#ffffff",      // ⚪ Button Text Color
  mainHeading: "#111111",  // ⚫ Main Section Headings Color
  subHeading: "#666666",   // 🔘 Subheadings & Location Color
  text: "#444444"          // 📝 Body Content & Paragraph Text Color
};

// ===============================================================
// 2. Backend API & Google Sheet Settings
// ===============================================================
window.PROJECT_ID = "3294269";
window.PROJECT_NAME = "Levonor Egeira";
window.CITY_ID = "1";
window.CITY_DISPLAY = "Hyderabad";
window.CITY_SLUG = "hyderabad";
window.SHEET_NAME = "Hyderabad";
window.SECRET_KEY = "6c7f9ad8b2a1e0f4d5a8c0b9f6e2a4d190";

window.SHEET_WEBHOOK = "https://script.google.com/macros/s/AKfycbw2MGrCI0lVGZZD049RrqM52ubNIHHZLzuk7mIg9KMVacJREV9sw05jnPMvT5OeNtWt/exec";
window.PROPTIGER_URL = "https://www.proptiger.com/data/v1/entity/enquiry";

// PropTiger CRM WhatsApp Links Config (Publishable Key + Project UUID)
window.PT_WA_KEY = "pub_24a1416d_Hw2LOzvP0Y9Jva9UilvvZjDEsryHjq8N9Su-UMkFrWY";
window.PT_PROJECT_UUID = "3294269";           // Paste Levonor Project UUID from GET /webhooks/leads/masters
window.PT_WA_SOURCE = "organic_website";
window.PT_WA_SUB_SOURCE = "Google_WhatsApp";
window.PT_WA_ENDPOINT = "https://crm.proptiger.com/api/v1/webhooks/leads/whatsapp_links";
window.PT_WA_FALLBACK = "https://wa.me/919220670435?text=Hi%2C%20I'd%20like%20to%20know%20more.%20Ref%3A%20PT-WEB";

// ===============================================================
// 3. Domain & URLs (Change only DOMAIN_NAME - automatically applies everywhere)
// ===============================================================
window.DOMAIN_NAME = "https://levonoregeirakollur.com/";
window.SITE_URL = window.DOMAIN_NAME;
window.BASE_URL = window.DOMAIN_NAME.replace(/\/+$/, "");

// ===============================================================
// 4. Logo Image
// ===============================================================
window.LOGO_IMAGE = "images/logo/Logo.webp";

// ===============================================================
// 5. Calling & WhatsApp Details
// ===============================================================
window.CALL_NO = "919718344024";
window.CALL_DISPLAY = "+91 9718344024";
window.WHATSAPP_NO = "919560582493";
window.WHATSAPP_URL = "https://wa.me/" + window.WHATSAPP_NO + "?text=" + encodeURIComponent("Hi I am interested in " + window.PROJECT_NAME);
window._cLink = window.WHATSAPP_URL;

// ===============================================================
// 6. Google Tag Manager (GTM)
// ===============================================================
window.GTM_ID = "GTM-575H8R87";

// ===============================================================
// 7. Global Buttons (Navbar & Mobile Sticky Bar)
// ===============================================================
window.GLOBAL_BUTTONS = {
  navCta: "Book Site Visit",
  mobileCall: "Call Us",
  mobileEnquire: "ENQUIRE",
  mobileWhatsApp: "WhatsApp"
};



/* ===============================================================
   SYSTEM ENGINES & FUNCTIONS (DO NOT EDIT BELOW THIS LINE)
   ---------------------------------------------------------------
   All automation, theme applying & form binding runs automatically.
=============================================================== */

// A. Dynamic Brand Name Extractor Engine
window.getDomainBrand = function (domainInput) {
  var defaultFallback = "";
  if (window.PROJECT_NAME) {
    defaultFallback = window.PROJECT_NAME.toLowerCase().replace(/\s+/g, "").replace(/[^a-z0-9]/g, "");
  }

  var raw = domainInput ? domainInput : (window.DOMAIN_NAME ? window.DOMAIN_NAME : (typeof window !== "undefined" && window.location ? window.location.hostname : ""));
  if (!raw) {
    return defaultFallback;
  }
  var str = raw.replace(/^(?:https?:)?\/\//i, "");
  str = str.split("/")[0].split("?")[0].split("#")[0].split(":")[0].trim().toLowerCase();
  str = str.replace(/^(?:www|m|lp)\./i, "");

  var isLocal = false;
  if (str === "localhost") {
    isLocal = true;
  } else if (/^[0-9.]+$/.test(str)) {
    isLocal = true;
  }

  if (isLocal) {
    if (window.DOMAIN_NAME) {
      if (window.DOMAIN_NAME.indexOf("localhost") === -1 && window.DOMAIN_NAME.indexOf("127.0.0.1") === -1) {
        return window.getDomainBrand(window.DOMAIN_NAME);
      }
    }
    return defaultFallback;
  }

  var parts = str.split(".");
  if (parts.length >= 2) {
    return parts[0];
  }
  return str ? str : defaultFallback;
};
window.DOMAIN_BRAND = window.getDomainBrand();

// B. Apply Theme Colors Engine
window.applyThemeColors = function () {
  var c = window.THEME_COLORS;
  if (!c) return;

  var primary = c.primary ? c.primary : "#000000";
  var accent = c.accent ? c.accent : "#DFBA73";
  var hover = c.hover ? c.hover : "#333333";
  var btnText = c.btnText ? c.btnText : "#ffffff";
  var mainHeading = c.mainHeading ? c.mainHeading : "#111111";
  var subHeading = c.subHeading ? c.subHeading : "#666666";
  var text = c.text ? c.text : "#444444";

  var root = document.documentElement;
  if (root && root.style) {
    root.style.setProperty("--theme-primary", primary);
    root.style.setProperty("--theme-accent", accent);
    root.style.setProperty("--theme-hover", hover);
    root.style.setProperty("--theme-btn-text", btnText);
    root.style.setProperty("--theme-main-heading", mainHeading);
    root.style.setProperty("--theme-sub-heading", subHeading);
    root.style.setProperty("--theme-text", text);

    root.style.setProperty("--color-primary", primary);
    root.style.setProperty("--color-gold", primary);
    root.style.setProperty("--color-text", text);
  }

  var styleEl = document.getElementById("dynamicThemeStyle");
  if (!styleEl) {
    styleEl = document.createElement("style");
    styleEl.id = "dynamicThemeStyle";
  }
  if (document.head) {
    document.head.appendChild(styleEl);
  } else if (document.documentElement) {
    document.documentElement.appendChild(styleEl);
  }

  styleEl.textContent = `
    /* 1. Main Section Headings (mainHeading) */
    #overview h2,
    #gallery h2,
    #pricing h2,
    #amenities h2,
    #location h2,
    #masterplan h2,
    #developer .text-center h2 {
      color: ${mainHeading} !important;
    }

    /* 2. Subheadings & Eyebrow Labels (subHeading) */
    #overview .text-center > div > span,
    #gallery .text-center > span,
    #pricing .text-center > div > span,
    #amenities .text-center > span,
    #location .text-center > div > span,
    #masterplan .text-center > span,
    #developer .text-center > span,
    #masterplan #tab-content-floor p {
      color: ${subHeading} !important;
    }

    /* 3. Body Paragraphs & Descriptions (text) */
    #overview .lg\\:col-span-7 p,
    #overview .grid span.text-xs,
    #amenities .grid p,
    #developer .space-y-4 p {
      color: ${text} !important;
    }

    /* 4. Primary Theme Color: Buttons, Active Tabs & Icon Boxes (primary & btnText) */
    .btn-gold,
    .btn-gold *,
    .btn-floating-tab,
    #mainNavbar button[onclick*="openLeadModal"],
    #mobileNavDropdown button[onclick*="openLeadModal"],
    #pricing button[onclick*="openLeadModal"],
    #pricing button[onclick*="openLeadModal"] *,
    #amenities button[onclick*="openLeadModal"],
    #amenities button[onclick*="openLeadModal"] *,
    #location .backdrop-blur-md a,
    #location .backdrop-blur-md a *,
    #modalForm button[type="submit"],
    #masterplan button.bg-black,
    #masterplan button.bg-black * {
      background: ${primary} !important;
      background-color: ${primary} !important;
      border-color: ${primary} !important;
      color: ${btnText} !important;
    }

    #pricing .h-1\\.5.bg-black,
    #amenities .w-14.bg-black {
      background-color: ${primary} !important;
    }

    /* Primary Hover States (hover) */
    .btn-gold:hover,
    .btn-floating-tab:hover,
    #mainNavbar button[onclick*="openLeadModal"]:hover,
    #mobileNavDropdown button[onclick*="openLeadModal"]:hover,
    #pricing button[onclick*="openLeadModal"]:hover,
    #amenities button[onclick*="openLeadModal"]:hover,
    #location .backdrop-blur-md a:hover,
    #modalForm button[type="submit"]:hover {
      background: ${hover} !important;
      background-color: ${hover} !important;
      border-color: ${hover} !important;
      color: ${btnText} !important;
    }

    /* 5. Gold / Luxury Accent Color (accent) */
    .text-\\[\\#DFBA73\\],
    #home .fa-building,
    #home .fa-location-dot,
    #home .fa-file-arrow-down,
    #home .fa-headset,
    #amenities .w-14,
    footer .text-\\[\\#DFBA73\\],
    footer a[href*="privacy-policy"] {
      color: ${accent} !important;
    }

    #home .bg-\\[\\#DFBA73\\],
    #home #hero-dot-0.bg-\\[\\#DFBA73\\],
    footer .bg-\\[\\#DFBA73\\] {
      background-color: ${accent} !important;
    }

    .gold-metallic-btn {
      background: linear-gradient(135deg, ${accent} 0%, ${accent} 100%) !important;
      border-color: ${accent} !important;
    }

    #highlights .border-\\[\\#DFBA73\\]\\/40 {
      border-color: ${accent} !important;
    }
  `;
};

if (typeof document !== "undefined") {
  window.applyThemeColors();
}

// C. Auto-bind Project Config to UI Elements & Forms
window.applyProjectConfig = function () {
  window.applyThemeColors();

  // 1. Update Logo Images
  if (window.LOGO_IMAGE) {
    var logos = document.querySelectorAll("#mainNavbar img, .privacy-nav-logo");
    logos.forEach(function (img) {
      img.src = window.LOGO_IMAGE;
      if (window.PROJECT_NAME) img.alt = window.PROJECT_NAME;
    });
  }

  // 2. Update WhatsApp & Call Links (respects PT_WA_FALLBACK when CRM WhatsApp Links integration is enabled)
  var waUrl = window.PT_WA_FALLBACK || window.WHATSAPP_URL;
  var waBtns = document.querySelectorAll("#mobile-whatsapp, .whatsapp-link, a[href*='wa.me']");
  waBtns.forEach(function (btn) {
    if (waUrl) btn.href = waUrl;
  });

  var callBtns = document.querySelectorAll("#mobile-call, .call-link, a[href^='tel:']");
  callBtns.forEach(function (btn) {
    if (window.CALL_NO) btn.href = "tel:+" + window.CALL_NO.replace(/^\+/, "");
  });

  var callDisplayEls = document.querySelectorAll(".dynamic-call-display");
  callDisplayEls.forEach(function (el) {
    if (window.CALL_DISPLAY) el.textContent = window.CALL_DISPLAY;
  });

  // 3. Update Global Buttons
  if (window.GLOBAL_BUTTONS) {
    var navBtn = document.querySelector("#mainNavbar button[onclick*='openLeadModal']");
    if (navBtn && window.GLOBAL_BUTTONS.navCta) navBtn.textContent = window.GLOBAL_BUTTONS.navCta;

    var mobWaSpan = document.querySelector("#mobile-whatsapp span");
    if (mobWaSpan && window.GLOBAL_BUTTONS.mobileWhatsApp) mobWaSpan.textContent = window.GLOBAL_BUTTONS.mobileWhatsApp;

    var mobEnquireSpan = document.querySelector(".sticky-bottom-bar button[onclick*='openLeadModal'] span");
    if (mobEnquireSpan && window.GLOBAL_BUTTONS.mobileEnquire) mobEnquireSpan.textContent = window.GLOBAL_BUTTONS.mobileEnquire;

    var mobCallSpan = document.querySelector("#mobile-call span");
    if (mobCallSpan && window.GLOBAL_BUTTONS.mobileCall) mobCallSpan.textContent = window.GLOBAL_BUTTONS.mobileCall;
  }

  // 4. Sync Hidden Form Inputs
  var forms = document.querySelectorAll(".rs-lead-form");
  forms.forEach(function (form) {
    var pidInput = form.querySelector("input[name='projectId']");
    if (pidInput && window.PROJECT_ID) pidInput.value = window.PROJECT_ID;

    var pnameInput = form.querySelector("input[name='projectName']");
    if (pnameInput && window.PROJECT_NAME) pnameInput.value = window.PROJECT_NAME;

    var sheetInput = form.querySelector("input[name='sheet_name']");
    if (sheetInput && window.SHEET_NAME) sheetInput.value = window.SHEET_NAME;

    var secretInput = form.querySelector("input[name='secret']");
    if (secretInput && window.SECRET_KEY) secretInput.value = window.SECRET_KEY;

    var cityInput = form.querySelector("input[name='city']");
    if (cityInput && window.CITY_DISPLAY) cityInput.value = window.CITY_DISPLAY;
  });

  // 5. Update Dynamic Domain Brand across site & Privacy Policy
  var domainBrand = typeof window.getDomainBrand === "function" ? window.getDomainBrand() : (window.PROJECT_NAME ? window.PROJECT_NAME.toLowerCase().replace(/\s+/g, "").replace(/[^a-z0-9]/g, "") : "");
  var domainBrandEls = document.querySelectorAll(".dynamic-domain-brand");
  domainBrandEls.forEach(function (el) {
    el.textContent = domainBrand;
  });

  var projectEls = document.querySelectorAll(".dynamic-project-name");
  projectEls.forEach(function (el) {
    if (window.PROJECT_NAME) el.textContent = window.PROJECT_NAME;
  });
};

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", window.applyProjectConfig);
  } else {
    window.applyProjectConfig();
  }
}
