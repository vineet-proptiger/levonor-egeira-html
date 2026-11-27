/**
 * ========================================================
 * DYNAMIC METADATA CONFIGURATION & ENGINE
 * ========================================================
 * Edit this file to update the site title, description,
 * keywords, social sharing preview (OG & Twitter) & favicon!
 */

window.META_DATA = {
  // 1. Primary Page Title & Description
  title: "Levonor Egeira Kollur | Luxury 3 BHK Flats in Hyderabad",
  description:
    "Discover Levonor Egeira in Kollur, Hyderabad. Premium 3 BHK luxury residences starting at ₹1.66 Cr with world-class amenities near ORR Exit 2.",
  keywords:
    "Levonor Egeira, Levonor Egeira Kollur, 3 BHK Flats in Kollur Hyderabad, Luxury Apartments near ORR Exit 2, Levonor Projects Hyderabad",

  // 2. Social Media Sharing Card (WhatsApp, Facebook, Twitter, LinkedIn)
  shareImage: "images/hero/banner1.webp",
  ogType: "website",

  // 3. Favicon & Web Icons
  favicon: "/images/favicon/fav.webp",
  appleTouchIcon: "/images/favicon/fav.webp"
};

// ========================================================
// AUTOMATED METADATA RENDERING ENGINE
// ========================================================
window.renderMetaData = function () {
  var data = window.META_DATA;
  if (!data) return;
  if (typeof document === "undefined") return;

  var isPrivacyPage = window.location.pathname.indexOf("privacy") !== -1;
  var projectName = window.PROJECT_NAME ? window.PROJECT_NAME : "";
  var city = window.CITY_DISPLAY ? " " + window.CITY_DISPLAY : "";

  // 1. Page Title
  var pageTitle = data.title ? data.title : projectName + city;
  if (isPrivacyPage && projectName) {
    pageTitle = "Privacy Policy | " + projectName + (city ? ", " + window.CITY_DISPLAY : "");
  }
  if (pageTitle) {
    document.title = pageTitle;
  }

  // 2. Helper to set or create <meta> tags
  function setMetaTag(attrName, attrVal, contentVal) {
    if (!contentVal) return;
    var meta = document.querySelector("meta[" + attrName + "='" + attrVal + "']");
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute(attrName, attrVal);
      if (document.head) {
        document.head.appendChild(meta);
      }
    }
    meta.setAttribute("content", contentVal);
  }

  // 3. Helper to set or create <link> tags
  function setLinkTag(relVal, hrefVal, typeVal) {
    if (!hrefVal) return;
    var link = document.querySelector("link[rel='" + relVal + "']");
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", relVal);
      if (document.head) {
        document.head.appendChild(link);
      }
    }
    link.setAttribute("href", hrefVal);
    if (typeVal) {
      link.setAttribute("type", typeVal);
    }
  }

  // 4. Meta Description & Keywords
  var pageDesc = data.description ? data.description : "";
  if (isPrivacyPage && projectName) {
    pageDesc = "Privacy Policy for " + projectName + (city ? ", " + window.CITY_DISPLAY : "") + ".";
  }
  if (pageDesc) {
    setMetaTag("name", "description", pageDesc);
  }
  if (data.keywords) {
    setMetaTag("name", "keywords", data.keywords);
  }

  // 5. Canonical URL & Social URLs
  var baseDomain = window.DOMAIN_NAME ? window.DOMAIN_NAME.replace(/\/+$/, "") : "";
  if (baseDomain) {
    var pagePath = isPrivacyPage ? "/privacy-policy.html" : "/";
    var fullUrl = baseDomain + pagePath;
    setLinkTag("canonical", fullUrl);
    setMetaTag("property", "og:url", fullUrl);
    setMetaTag("name", "twitter:url", fullUrl);
  }

  // 6. Open Graph (OG) Tags
  if (pageTitle) setMetaTag("property", "og:title", pageTitle);
  if (pageDesc) setMetaTag("property", "og:description", pageDesc);
  if (data.ogType) setMetaTag("property", "og:type", data.ogType);

  var fullShareImage = data.shareImage ? data.shareImage : "";
  if (fullShareImage && fullShareImage.indexOf("http") !== 0 && baseDomain) {
    fullShareImage = baseDomain + "/" + fullShareImage.replace(/^\/+/, "");
  }
  if (fullShareImage) {
    setMetaTag("property", "og:image", fullShareImage);
    setMetaTag("name", "twitter:image", fullShareImage);
  }

  // 7. Twitter Card Tags
  setMetaTag("name", "twitter:card", "summary_large_image");
  if (pageTitle) setMetaTag("name", "twitter:title", pageTitle);
  if (pageDesc) setMetaTag("name", "twitter:description", pageDesc);

  // 8. Favicon & Apple Touch Icon
  if (data.favicon) {
    setLinkTag("icon", data.favicon, "image/webp");
    setLinkTag("shortcut icon", data.favicon);
  }
  if (data.appleTouchIcon) {
    setLinkTag("apple-touch-icon", data.appleTouchIcon);
  }
};

if (typeof document !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", window.renderMetaData);
  } else {
    window.renderMetaData();
  }
}
