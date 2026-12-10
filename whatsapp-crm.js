/* ==========================================================================
   PropTiger CRM Click Capture (PTCapture) + WhatsApp Links Integration
   ========================================================================== */

/* 1. PropTiger Click Capture (90-day first-party cookie + localStorage) */
(function (w, d) {
  "use strict";
  var NAME = "pt_click";
  var DAYS = 90;
  var DOMAIN = "";
  var MARK = "data-pt-capture";

  var FIELDS = [
    ["google_gclid", "c", "click", ["google_gclid", "google_gcl_id", "gclid"]],
    ["google_gbraid", "c", "click", ["google_gbraid", "gbraid"]],
    ["google_wbraid", "c", "click", ["google_wbraid", "wbraid"]],
    ["meta_fbclid", "c", "click", ["meta_fbclid", "fbclid"]],
    ["meta_fbc", "c", "click", [], "^fb\\.[0-9]\\.[0-9]{13}\\.[A-Za-z0-9_-]+(\\.[A-Za-z0-9_-]{2,8})?$"],
    ["meta_fbp", "c", "click", [], "^fb\\.[0-9]\\.[0-9]{13}\\.[0-9]{1,20}(\\.[A-Za-z0-9_-]{2,8})?$"],
    ["google_gad_campaignid", "c", "click", ["google_gad_campaignid", "gad_campaignid"], "^[0-9]{1,20}$"],
    ["google_gad_source", "c", "click", ["google_gad_source", "gad_source"], "^[A-Za-z0-9_-]{1,32}$"],
    ["meta_campaign_id", "c", "id", ["meta_campaign_id"]],
    ["meta_adset_id", "c", "id", ["meta_adset_id"]],
    ["meta_ad_id", "c", "id", ["meta_ad_id"]],
    ["meta_creative_id", "c", "id", ["meta_creative_id", "meta_creative"]],
    ["google_campaign_id", "c", "id", ["google_campaign_id"]],
    ["google_ad_group_id", "c", "id", ["google_ad_group_id", "google_adgroup_id"]],
    ["google_ad_id", "c", "id", ["google_ad_id"]],
    ["meta_page_id", "c", "id", ["meta_page_id"]],
    ["meta_form_id", "c", "id", ["meta_form_id"]],
    ["utm_source", "u", "text", ["utm_source"]],
    ["utm_medium", "u", "text", ["utm_medium"]],
    ["utm_campaign", "u", "text", ["utm_campaign"]],
    ["meta_publisher_platform", "c", "text", ["meta_publisher_platform", "meta_platform"]],
    ["meta_placement", "c", "text", ["meta_placement"]],
    ["google_network", "c", "text", ["google_network"]],
    ["google_device", "c", "text", ["google_device"]],
    ["google_matchtype", "c", "text", ["google_matchtype"]],
    ["utm_content", "u", "text", ["utm_content"]],
    ["utm_term", "u", "text", ["utm_term"]],
    ["google_keyword", "c", "text", ["google_keyword"]],
    ["meta_adset_name", "c", "text", ["meta_adset_name"]],
    ["meta_ad_name", "c", "text", ["meta_ad_name"]],
    ["google_ad_group_name", "c", "text", ["google_ad_group_name", "google_adgroup_name"]],
    ["google_ad_name", "c", "text", ["google_ad_name"]],
    ["meta_page_name", "c", "text", ["meta_page_name"]],
    ["meta_form_name", "c", "text", ["meta_form_name"]],
    ["google_session_attributes", "c", "session", [], "^[A-Za-z0-9_+/-]+={0,2}$"]
  ];
  var GROUPS = ["c", "u"];
  var MAX = { click: 255, id: 64, text: 255, session: 4096 };
  var COOKIE_MAX = 3800;
  var DAY_MS = 86400000;
  var UA_MAX = 1024, PAGE_MAX = 2048;

  function now() { return new Date().getTime(); }
  function has(o, k) { return !!o && Object.prototype.hasOwnProperty.call(o, k); }
  function dec(s) {
    try { return decodeURIComponent(String(s || "").replace(/\+/g, " ")); } catch (e) { return ""; }
  }
  function trim(s) { return String(s || "").replace(/^\s+|\s+$/g, ""); }

  function clean(check, v, shape) {
    v = trim(v);
    if (!v || v.length > MAX[check] || /[\x00-\x1F\x7F]/.test(v) || /^\{+[\w.:]*\}+$/.test(v)) { return ""; }
    if (shape && !new RegExp(shape).test(v)) { return ""; }
    return check === "text" || /^[\x21-\x7E]+$/.test(v) ? v : "";
  }

  function fits(f, v) {
    for (var i = 0; i < FIELDS.length; i++) { if (FIELDS[i][0] === f) { return clean(FIELDS[i][2], v, FIELDS[i][4]); } }
    return "";
  }

  function pixelId() {
    var m = d.cookie.match(/(?:^|;\s*)_fbp=([^;]*)/);
    return m ? fits("meta_fbp", dec(m[1])) : "";
  }

  var AD_PARAM = /^(gclid|gbraid|wbraid|gad_[a-z0-9_]+|utm_[a-z0-9_]+)$/;
  function adAddress() {
    var l = w.location, keep = [], q = String(l.search || "").replace(/^\?/, ""), parts = q ? q.split("&") : [];
    for (var i = 0; i < parts.length; i++) {
      var at = parts[i].indexOf("=");
      if (AD_PARAM.test(dec(at < 0 ? parts[i] : parts[i].slice(0, at)).toLowerCase())) { keep.push(parts[i]); }
    }
    return l.protocol + "//" + l.host + l.pathname + (keep.length ? "?" + keep.join("&") : "");
  }

  function sessionString(q, at, full) {
    var p = {}, k, s;
    for (k in q) { if (has(q, k) && k.indexOf("gad_") === 0) { p[k] = q[k]; } }
    p.session_start_time_usec = String(at * 1000);
    if (full) {
      p.landing_page_url = adAddress();
      p.landing_page_referrer = String(d.referrer || "").split(/[?#]/)[0];
    }
    p.landing_page_user_agent = w.navigator ? String(w.navigator.userAgent || "") : "";
    try { s = w.btoa(JSON.stringify(p)); } catch (e) { return ""; }
    return s.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  function googleSession(q, at) {
    if (typeof w.btoa !== "function") { return ""; }
    var s = sessionString(q, at, true);
    if (s.length > MAX.session) { s = sessionString(q, at, false); }
    return fits("google_session_attributes", s);
  }

  function whole(v, max) {
    v = trim(v);
    return v && v.length <= max && !/[\x00-\x1F\x7F]/.test(v) ? v : "";
  }

  function address() {
    var out = {}, q = w.location.search.replace(/^\?/, ""), parts = q ? q.split("&") : [];
    for (var i = 0; i < parts.length; i++) {
      var at = parts[i].indexOf("=");
      var key = dec(at < 0 ? parts[i] : parts[i].slice(0, at)).toLowerCase();
      if (key && !has(out, key)) { out[key] = at < 0 ? "" : dec(parts[i].slice(at + 1)); }
    }
    return out;
  }

  function pick(q) {
    var got = {}, i, j, row, v;
    for (i = 0; i < FIELDS.length; i++) {
      row = FIELDS[i];
      for (j = 0; j < row[3].length; j++) {
        v = has(q, row[3][j]) ? clean(row[2], q[row[3][j]], row[4]) : "";
        if (v) { got[row[1]] = got[row[1]] || {}; got[row[1]][row[0]] = v; break; }
      }
    }
    return got;
  }

  function known(g, o) {
    var out = null, i, v;
    for (i = 0; i < FIELDS.length; i++) {
      if (FIELDS[i][1] === g && has(o, FIELDS[i][0])) {
        v = clean(FIELDS[i][2], o[FIELDS[i][0]], FIELDS[i][4]);
        if (v) { out = out || {}; out[FIELDS[i][0]] = v; }
      }
    }
    return out;
  }

  function parse(s) {
    try { var o = s ? JSON.parse(s) : null; return o && typeof o === "object" ? o : null; } catch (e) { return null; }
  }
  function fromCookie() {
    var m = d.cookie.match(new RegExp("(?:^|;\\s*)" + NAME + "=([^;]*)"));
    return m ? parse(dec(m[1])) : null;
  }
  function fromStorage() {
    try { return parse(w.localStorage.getItem(NAME)); } catch (e) { return null; }
  }

  function load() {
    var a = fromCookie() || {}, b = fromStorage() || {}, s = {}, i, g, t, src, kept;
    for (i = 0; i < GROUPS.length; i++) {
      g = GROUPS[i]; t = g + "t";
      src = (b[t] || 0) >= (a[t] || 0) ? b : a;
      kept = known(g, src[g]);
      if (kept && typeof src[t] === "number" && now() - src[t] < DAYS * DAY_MS) { s[g] = kept; s[t] = src[t]; }
    }
    return s;
  }

  function cookieCopy(s) {
    var c = {}, i, g, f;
    for (i = 0; i < GROUPS.length; i++) {
      g = GROUPS[i];
      if (s[g]) { c[g] = {}; c[g + "t"] = s[g + "t"]; }
    }
    for (i = 0; i < FIELDS.length; i++) {
      f = FIELDS[i][0]; g = FIELDS[i][1];
      if (has(s[g], f)) {
        c[g][f] = s[g][f];
        if (encodeURIComponent(JSON.stringify(c)).length > COOKIE_MAX) { delete c[g][f]; }
      }
    }
    return c;
  }

  function save(s) {
    var last = 0, i, age, cookie;
    for (i = 0; i < GROUPS.length; i++) { last = Math.max(last, s[GROUPS[i] + "t"] || 0); }
    age = Math.max(0, Math.floor((last + DAYS * DAY_MS - now()) / 1000));
    cookie = NAME + "=" + encodeURIComponent(JSON.stringify(cookieCopy(s))) + "; max-age=" + age + "; path=/; SameSite=Lax";
    if (DOMAIN) { cookie += "; domain=" + DOMAIN; }
    if (w.location.protocol === "https:") { cookie += "; Secure"; }
    d.cookie = cookie;
    try { w.localStorage.setItem(NAME, JSON.stringify(s)); } catch (e) {}
  }

  var q = address(), state = load(), got = pick(q), at = now(), changed = false, n, fbc, fbp, gs;
  if (got.c && got.c.meta_fbclid && /^[A-Za-z0-9_-]+$/.test(got.c.meta_fbclid)) {
    fbc = state.c && state.c.meta_fbclid === got.c.meta_fbclid && state.c.meta_fbc ? state.c.meta_fbc
      : "fb.1." + at + "." + got.c.meta_fbclid;
    fbc = fits("meta_fbc", fbc);
    if (fbc) {
      got.c.meta_fbc = fbc;
      fbp = pixelId();
      if (fbp) { got.c.meta_fbp = fbp; }
    }
  }
  if (got.c && (got.c.google_gclid || got.c.google_gbraid || got.c.google_gad_source || got.c.google_gad_campaignid)) {
    gs = googleSession(q, at);
    if (gs) { got.c.google_session_attributes = gs; }
  }
  for (n = 0; n < GROUPS.length; n++) {
    if (got[GROUPS[n]]) { state[GROUPS[n]] = got[GROUPS[n]]; state[GROUPS[n] + "t"] = at; changed = true; }
  }
  if (changed) { save(state); }

  function fields() {
    var s = load(), out = {}, i, f, fbp, ua, page;
    for (i = 0; i < FIELDS.length; i++) {
      f = FIELDS[i][0];
      if (has(s[FIELDS[i][1]], f)) { out[f] = s[FIELDS[i][1]][f]; }
    }
    if (out.meta_fbc) {
      fbp = pixelId();
      if (fbp) { out.meta_fbp = fbp; }
      ua = whole(w.navigator ? w.navigator.userAgent : "", UA_MAX);
      if (ua) { out.user_agent = ua; }
      page = whole(w.location.protocol + "//" + w.location.host + w.location.pathname, PAGE_MAX);
      if (/^https?:\/\/[^\/]/.test(page)) { out.landing_page = page; }
    }
    return out;
  }

  function addTo(body) {
    var f = fields();
    body = body || {};
    for (var k in f) {
      if (has(f, k) && (body[k] === undefined || body[k] === null || body[k] === "")) { body[k] = f[k]; }
    }
    return body;
  }

  function fill(form) {
    var f = fields();
    for (var k in f) {
      if (!has(f, k)) { continue; }
      var input = form.elements ? form.elements[k] : null;
      if (input && input.nodeType === 1) {
        if (!input.value) { input.value = f[k]; }
      } else if (!input) {
        input = d.createElement("input");
        input.type = "hidden";
        input.name = k;
        input.value = f[k];
        form.appendChild(input);
      }
    }
  }

  function fillMarked() {
    var forms = d.getElementsByTagName("form");
    for (var i = 0; i < forms.length; i++) { if (forms[i].hasAttribute(MARK)) { fill(forms[i]); } }
  }

  d.addEventListener("submit", function (e) {
    var form = e.target;
    if (form && form.tagName === "FORM" && form.hasAttribute(MARK)) { fill(form); }
  }, true);
  if (d.readyState === "loading") { d.addEventListener("DOMContentLoaded", fillMarked); } else { fillMarked(); }

  w.PTCapture = { fields: fields, addTo: addTo, fill: fill };
})(window, document);

/* 2. WhatsApp Links Webhook Handler */
(function (w, d) {
  "use strict";

  var DEFAULT_ENDPOINT = "https://crm.proptiger.com/api/v1/webhooks/leads/whatsapp_links";
  var DEFAULT_FALLBACK = "https://wa.me/919220670435?text=Hi%2C%20I'd%20like%20to%20know%20more.%20Ref%3A%20PT-WEB";
  var FORBIDDEN_FIELDS = {
    phone: true,
    alt_phone: true,
    name: true,
    email: true,
    emails: true,
    consent: true,
    ip_address: true
  };

  function getConfig() {
    return {
      key: (w.PT_WA_KEY || "").trim(),
      projectId: (w.PT_PROJECT_UUID || "").trim(),
      source: (w.PT_WA_SOURCE || "organic_website").trim(),
      subSource: (w.PT_WA_SUB_SOURCE || "Google_WhatsApp").trim(),
      endpoint: (w.PT_WA_ENDPOINT || DEFAULT_ENDPOINT).trim(),
      fallback: (w.PT_WA_FALLBACK || DEFAULT_FALLBACK).trim()
    };
  }

  function buildParams(cfg, subSource) {
    var body = {
      source: cfg.source,
      project_id: cfg.projectId,
      sub_source: subSource || cfg.subSource,
      landing_page: w.location.href,
      referrer: d.referrer
    };

    if (w.PTCapture && typeof w.PTCapture.addTo === "function") {
      w.PTCapture.addTo(body);
    } else {
      var q = new URLSearchParams(w.location.search);
      body.utm_source = q.get("utm_source");
      body.utm_medium = q.get("utm_medium");
      body.utm_campaign = q.get("utm_campaign");
      body.utm_content = q.get("utm_content");
      body.utm_term = q.get("utm_term");
      body.google_gclid = q.get("gclid");
      body.google_gbraid = q.get("gbraid");
      body.google_wbraid = q.get("wbraid");
      body.google_gad_source = q.get("gad_source");
      body.google_gad_campaignid = q.get("gad_campaignid");
      body.meta_fbclid = q.get("fbclid");
    }

    Object.keys(body).forEach(function (k) {
      if (FORBIDDEN_FIELDS[k] || body[k] === undefined || body[k] === null || body[k] === "") {
        delete body[k];
      }
    });

    return body;
  }

  function attachWhatsAppButton(el) {
    if (!el || el.dataset.ptWaBound === "1") return;
    el.dataset.ptWaBound = "1";

    var cfg = getConfig();
    el.setAttribute("href", cfg.fallback);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");

    el.addEventListener("click", function (e) {
      e.preventDefault();
      var liveCfg = getConfig();
      var win = w.open("", "_blank");
      var done = false;

      var go = function (url) {
        if (done) return;
        done = true;
        if (win) {
          win.location = url;
        } else {
          w.location.href = url;
        }
      };

      if (!liveCfg.key || !liveCfg.projectId) {
        go(liveCfg.fallback);
        return;
      }

      setTimeout(function () {
        go(liveCfg.fallback);
      }, 3000);

      var subSource = el.getAttribute("data-sub-source") || liveCfg.subSource;

      fetch(liveCfg.endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-API-Key": liveCfg.key
        },
        body: JSON.stringify(buildParams(liveCfg, subSource))
      })
        .then(function (r) {
          return r.ok ? r.json() : Promise.reject(r.status);
        })
        .then(function (res) {
          var waUrl = res && res.data && res.data.whatsapp_url;
          go(waUrl || liveCfg.fallback);
        })
        .catch(function () {
          go(liveCfg.fallback);
        });
    });
  }

  function initWhatsAppButtons() {
    var nodes = d.querySelectorAll("#mobile-whatsapp, #mobileStickyWhatsapp, #wa-button, .whatsapp-link, [data-pt-whatsapp]");
    for (var i = 0; i < nodes.length; i++) {
      attachWhatsAppButton(nodes[i]);
    }
  }

  if (d.readyState === "loading") {
    d.addEventListener("DOMContentLoaded", initWhatsAppButtons);
  } else {
    initWhatsAppButtons();
  }
})(window, document);
