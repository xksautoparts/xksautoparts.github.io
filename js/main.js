/* XKS Auto Parts — small interactions, no dependencies. */
(function () {
  "use strict";

  var WA_NUMBER = "8617688719810";

  /* Language helper (js/i18n.js, loaded before this file). Falls back to
     English copy if it is ever missing, so the page never breaks. */
  var I18N = window.XKS_I18N || {
    t: function (s) { return s; },
    tType: function (s) { return s; },
    tSystem: function (s) { return s; },
    fmtNum: function (n) { return n.toLocaleString("en-US"); },
    plural: function (k, n) { return n + (n === 1 ? " part found" : " parts found"); }
  };

  /* Footer year */
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Mobile nav toggle */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("mainNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") nav.classList.remove("open");
    });
  }

  /* Active nav link on scroll */
  var links = nav ? nav.querySelectorAll("a") : [];
  var sections = [];
  links.forEach(function (a) {
    var id = a.getAttribute("href");
    if (id && id.charAt(0) === "#") {
      var el = document.querySelector(id);
      if (el) sections.push({ link: a, el: el });
    }
  });
  function onScroll() {
    var pos = window.scrollY + 100;
    var current = sections[0];
    sections.forEach(function (s) {
      if (s.el.offsetTop <= pos) current = s;
    });
    links.forEach(function (a) { a.classList.remove("active"); });
    if (current) current.link.classList.add("active");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Brand filter */
  var filter = document.getElementById("brandFilter");
  var chips = document.querySelectorAll("#brandChips .brand-chip");
  var noMatch = document.getElementById("noMatch");
  if (filter) {
    filter.addEventListener("input", function () {
      var q = filter.value.trim().toLowerCase();
      var shown = 0;
      chips.forEach(function (chip) {
        var hit = !q || chip.textContent.toLowerCase().indexOf(q) !== -1;
        chip.classList.toggle("hidden", !hit);
        if (hit) shown++;
      });
      if (noMatch) noMatch.style.display = shown === 0 ? "block" : "none";
    });
  }

  /* OE enquiry -> prefilled WhatsApp message (no backend) */
  var form = document.getElementById("oeForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var oe = document.getElementById("oeNumber").value.trim();
      var model = document.getElementById("oeModel").value.trim();
      var err = document.getElementById("oeError");
      if (!oe) {
        if (err) err.style.display = "block";
        document.getElementById("oeNumber").focus();
        return;
      }
      if (err) err.style.display = "none";
      var msg = "Hi, I need a quote for OE number " + oe + ".";
      if (model) msg += " Car model: " + model + ".";
      msg += " Please send me your price. Thank you!";
      window.open(
        "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg),
        "_blank"
      );
    });
  }

  /* ---------- enquiry list (Request a Quotation) ---------- */
  /* No backend: the list lives in localStorage and is sent as one
     prefilled WhatsApp message or one email (mailto). */
  var ENQ_KEY = "xks-enquiry-list";
  var ENQ_EMAIL = "shawnxksautoparts@gmail.com";
  var enquiryStore = null;

  function enqEsc(s) {
    return String(s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function enqLoad() {
    if (enquiryStore) return enquiryStore;
    var list = [];
    try {
      var raw = window.localStorage.getItem(ENQ_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) list = parsed;
      }
    } catch (e) { list = []; }
    enquiryStore = list;
    return list;
  }
  function enqSave() {
    try { window.localStorage.setItem(ENQ_KEY, JSON.stringify(enquiryStore || [])); } catch (e) {}
  }
  function enqKey(item) {
    /* Key on the catalogue row identity, not the OE alone: two different
       products can share one OE number (e.g. 16620-28011 is both a belt
       tensioner assembly, ref DS010001, and an idler pulley, ref
       DS010001-L). Manual entries carry no ref/type, so identical manual
       OEs still dedupe against each other. */
    var oe = item.oe ? item.oe.trim().toUpperCase() : "";
    var ref = item.ref || "";
    var type = item.type || "";
    if (ref || oe) return "ref:" + ref + "|oe:" + oe + "|type:" + type;
    return "type:" + type;
  }
  function enqAdd(item) {
    var list = enqLoad();
    var key = enqKey(item);
    for (var i = 0; i < list.length; i++) {
      if (enqKey(list[i]) === key) return false;
    }
    item.qty = 1;
    list.push(item);
    enqSave();
    renderEnquiry();
    return true;
  }
  function enqField(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : "";
  }
  function enqMessage() {
    var list = enqLoad();
    var lines = ["Hello, I would like a quotation for the following parts:"];
    list.forEach(function (item, idx) {
      var label = item.oe ? "OE " + item.oe : item.ref;
      var desc = item.type || item.note || "";
      var line = (idx + 1) + ". " + label;
      if (desc) line += " — " + desc;
      if (item.brand) line += " (" + item.brand + ")";
      if (item.model) line += " — Model code: " + item.model;
      line += " — Qty: " + (item.qty || 1);
      lines.push(line);
    });
    var name = enqField("enqName");
    var model = enqField("enqModel");
    var note = enqField("enqNote");
    if (name) lines.push("Name: " + name);
    if (model) lines.push("Car model: " + model);
    if (note) lines.push("Note: " + note);
    lines.push("Please send me your prices. Thank you!");
    return lines.join("\n");
  }
  function syncCardButtons() {
    var g = document.getElementById("partsGrid");
    if (!g) return;
    var keys = {};
    enqLoad().forEach(function (item) { keys[enqKey(item)] = true; });
    var btns = g.querySelectorAll(".enq-add");
    btns.forEach(function (b) {
      var added = !!keys[b.getAttribute("data-key")];
      b.disabled = added;
      b.textContent = added ? I18N.t("Added ✓") : I18N.t("+ Enquiry List");
    });
  }
  function renderEnquiry() {
    var list = enqLoad();
    var wrap = document.getElementById("enquiryList");
    var emptyEl = document.getElementById("enquiryEmpty");
    var countEl = document.getElementById("enqCount");
    if (countEl) countEl.textContent = String(list.length);
    var waBtn = document.getElementById("sendWa");
    var mailBtn = document.getElementById("sendEmail");
    if (waBtn) waBtn.disabled = list.length === 0;
    if (mailBtn) mailBtn.disabled = list.length === 0;
    if (!wrap) return;
    if (list.length === 0) {
      wrap.innerHTML = "";
      if (emptyEl) emptyEl.hidden = false;
      return;
    }
    if (emptyEl) emptyEl.hidden = true;
    var html = "";
    list.forEach(function (item, idx) {
      var label = item.oe ? "OE " + item.oe : item.ref;
      var desc = item.type ? I18N.tType(item.type) : (item.note || I18N.t("Part"));
      var sub = desc + (item.brand ? " · " + item.brand : "");
      if (item.model) sub += " · " + I18N.t("Model code: ") + item.model;
      html += '<div class="enq-row" data-key="' + enqEsc(enqKey(item)) + '">';
      html += '<div class="enq-main"><strong>' + (idx + 1) + ". " + enqEsc(label) + "</strong><span>" + enqEsc(sub) + "</span></div>";
      html += '<label class="enq-qty">' + I18N.t("Qty") + ' <input type="number" min="1" max="999" value="' + (item.qty || 1) + '" aria-label="Quantity"></label>';
      html += '<button class="enq-remove" type="button">' + I18N.t("Remove") + '</button>';
      html += "</div>";
    });
    wrap.innerHTML = html;
    syncCardButtons();
  }

  /* Enquiry list: remove / change quantity (event delegation). */
  var enqListEl = document.getElementById("enquiryList");
  if (enqListEl) {
    enqListEl.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest ? e.target.closest(".enq-remove") : null;
      if (!btn) return;
      var row = btn.closest(".enq-row");
      if (!row) return;
      var key = row.getAttribute("data-key");
      enquiryStore = enqLoad().filter(function (item) { return enqKey(item) !== key; });
      enqSave();
      renderEnquiry();
    });
    enqListEl.addEventListener("change", function (e) {
      var input = e.target;
      if (!input || input.type !== "number") return;
      var row = input.closest(".enq-row");
      if (!row) return;
      var key = row.getAttribute("data-key");
      var qty = parseInt(input.value, 10);
      if (isNaN(qty) || qty < 1) qty = 1;
      if (qty > 999) qty = 999;
      input.value = String(qty);
      enqLoad().forEach(function (item) { if (enqKey(item) === key) item.qty = qty; });
      enqSave();
    });
  }

  /* Manual OE entry -> add to the enquiry list. */
  var manualAddBtn = document.getElementById("manualAdd");
  if (manualAddBtn) {
    manualAddBtn.addEventListener("click", function () {
      var oeInput = document.getElementById("manualOe");
      var noteInput = document.getElementById("manualNote");
      var err = document.getElementById("manualError");
      var oe = oeInput ? oeInput.value.trim() : "";
      if (!oe) {
        if (err) { err.textContent = I18N.t("Please enter an OE number first."); err.style.display = "block"; }
        if (oeInput) oeInput.focus();
        return;
      }
      var added = enqAdd({
        oe: oe, type: "", brand: "", ref: "",
        model: "", note: noteInput ? noteInput.value.trim() : "", manual: true
      });
      if (added) {
        if (err) err.style.display = "none";
        if (oeInput) oeInput.value = "";
        if (noteInput) noteInput.value = "";
        if (oeInput) oeInput.focus();
      } else if (err) {
        err.textContent = I18N.t("This OE number is already in your enquiry list.");
        err.style.display = "block";
      }
    });
  }

  /* "Add to Enquiry List" on the single-OE form in Find Parts. */
  var oeAddBtn = document.getElementById("oeAddBtn");
  if (oeAddBtn) {
    oeAddBtn.addEventListener("click", function () {
      var oeNum = document.getElementById("oeNumber");
      var oeMod = document.getElementById("oeModel");
      var err = document.getElementById("oeError");
      var oe = oeNum ? oeNum.value.trim() : "";
      if (!oe) {
        if (err) { err.textContent = I18N.t("Please enter an OE number first."); err.style.display = "block"; }
        if (oeNum) oeNum.focus();
        return;
      }
      if (err) err.style.display = "none";
      var added = enqAdd({
        oe: oe, type: "", brand: "", ref: "",
        model: oeMod ? oeMod.value.trim() : "", note: "", manual: true
      });
      oeAddBtn.textContent = added ? I18N.t("Added ✓") : I18N.t("Already in List");
      setTimeout(function () { oeAddBtn.textContent = I18N.t("+ Add to Enquiry List"); }, 1800);
    });
  }

  /* Send the whole list: WhatsApp (prefilled message) or email (mailto). */
  var sendWaBtn = document.getElementById("sendWa");
  if (sendWaBtn) {
    sendWaBtn.addEventListener("click", function () {
      if (!enqLoad().length) return;
      window.open(
        "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(enqMessage()),
        "_blank"
      );
    });
  }
  var sendEmailBtn = document.getElementById("sendEmail");
  if (sendEmailBtn) {
    sendEmailBtn.addEventListener("click", function () {
      if (!enqLoad().length) return;
      var subject = "Quotation request — XKS Auto Parts";
      window.location.href =
        "mailto:" + ENQ_EMAIL + "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(enqMessage());
    });
  }
  var clearEnqBtn = document.getElementById("clearEnq");
  if (clearEnqBtn) {
    clearEnqBtn.addEventListener("click", function () {
      enquiryStore = [];
      enqSave();
      renderEnquiry();
    });
  }
  renderEnquiry();

  /* ---------- product browser (Browse Parts) ---------- */
  /* Data: window.XKS_PRODUCTS from js/products-data.js — one row per part:
     [brand, product type, OE number, engine/model code, catalogue ref, system]
     system is engine | chassis | electrical. Empty strings mean the catalogue
     row has no value there; the card renders that honestly. */
  var PRODUCTS = window.XKS_PRODUCTS || [];
  var SYSTEM_NAMES = {
    engine: "Engine System",
    chassis: "Chassis, Suspension & Steering",
    electrical: "Electrical & Lighting"
  };
  var NO_DATA_SYSTEMS = ["cooling", "braking", "transmission", "safety", "exterior", "ac", "wear"];
  var PAGE_SIZE = 24;

  var grid = document.getElementById("partsGrid");
  if (grid && PRODUCTS.length) {
    var searchInput = document.getElementById("partSearch");
    var brandSel = document.getElementById("brandSelect");
    var systemSel = document.getElementById("systemSelect");
    var typeSel = document.getElementById("typeSelect");
    var meta = document.getElementById("browseMeta");
    var emptyEl = document.getElementById("browseEmpty");
    var pager = document.getElementById("pager");
    var prevBtn = document.getElementById("prevPage");
    var nextBtn = document.getElementById("nextPage");
    var pageInfo = document.getElementById("pageInfo");
    var currentPage = 1;
    var filtered = PRODUCTS.slice();
    var debounceTimer = null;

    /* Fill the brand / product-type dropdowns with counts, most first. */
    function fillSelect(sel, counts, translateTypes) {
      if (!sel) return;
      var names = Object.keys(counts).sort(function (a, b) {
        return counts[b] - counts[a];
      });
      names.forEach(function (name) {
        var opt = document.createElement("option");
        opt.value = name;
        opt.textContent = (translateTypes ? I18N.tType(name) : name) + " (" + counts[name] + ")";
        sel.appendChild(opt);
      });
    }
    /* Rebuild the brand / type dropdowns (keeps the first "All ..." option,
       which is static HTML and translated by i18n.js). Called on init and
       whenever the language changes; filters reset to "all". */
    function rebuildSelects() {
      [brandSel, typeSel].forEach(function (sel) {
        if (!sel) return;
        while (sel.options.length > 1) sel.remove(1);
      });
      fillSelect(brandSel, brandCounts, false);
      fillSelect(typeSel, typeCounts, true);
      if (brandSel) brandSel.value = "";
      if (typeSel) typeSel.value = "";
    }
    var brandCounts = {};
    var typeCounts = {};
    PRODUCTS.forEach(function (p) {
      brandCounts[p[0]] = (brandCounts[p[0]] || 0) + 1;
      typeCounts[p[1]] = (typeCounts[p[1]] || 0) + 1;
    });
    fillSelect(brandSel, brandCounts, false);
    fillSelect(typeSel, typeCounts, true);

    /* Search is forgiving about dashes/spaces/case: "16620 28011" finds
       "16620-28011"; every word typed must match somewhere in the row. */
    function norm(s) {
      return (s || "").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
    }
    function rowMatches(p, tokens) {
      var hay = norm(p[0] + " " + p[1] + " " + I18N.tType(p[1]) + " " + I18N.tSystem(SYSTEM_NAMES[p[5]] || p[5]) + " " + p[2] + " " + p[3] + " " + p[4]);
      for (var i = 0; i < tokens.length; i++) {
        if (hay.indexOf(tokens[i]) === -1) return false;
      }
      return true;
    }
    function esc(s) {
      return String(s)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
    }
    function waLink(p) {
      var id = p[2] ? "OE number " + p[2] : p[4];
      var msg =
        "Hi, I need a quote for " + id + " (" + p[1] + ", " + p[0] + "). " +
        "Please send me your price. Thank you!";
      return "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(msg);
    }

    function render() {
      var total = filtered.length;
      var pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
      if (currentPage > pages) currentPage = pages;
      var start = (currentPage - 1) * PAGE_SIZE;
      var page = filtered.slice(start, start + PAGE_SIZE);
      var html = "";
      page.forEach(function (p) {
        html += '<article class="part-card">';
        html += '<div class="part-type">' + esc(I18N.tType(p[1])) + "</div>";
        if (p[2]) {
          html += '<div class="part-oe">OE ' + esc(p[2]) + "</div>";
        } else {
          html += '<div class="part-oe"><span class="oe-missing">' + esc(I18N.t("OE not listed in catalogue")) + '</span></div>';
        }
        html += '<div class="part-meta">';
        html += "<div>" + esc(I18N.t("Brand: ")) + esc(p[0]) + "</div>";
        if (p[3]) html += "<div>" + esc(I18N.t("Engine / model code: ")) + esc(p[3]) + "</div>";
        html += "<div>" + esc(I18N.t("System: ")) + esc(I18N.tSystem(SYSTEM_NAMES[p[5]] || p[5])) + "</div>";
        html += "</div>";
        var key = enqKey({ oe: p[2] || "", ref: p[4] || "", type: p[1] });
        html += '<a class="btn btn-whatsapp btn-sm" href="' + waLink(p) +
          '" target="_blank" rel="noopener">' + esc(I18N.t("Ask on WhatsApp")) + '</a>';
        html += '<button class="btn btn-outline btn-sm enq-add" type="button" data-key="' + esc(key) +
          '" data-oe="' + esc(p[2] || "") + '" data-type="' + esc(p[1]) +
          '" data-brand="' + esc(p[0]) + '" data-ref="' + esc(p[4] || "") +
          '" data-model="' + esc(p[3] || "") + '">' + esc(I18N.t("+ Enquiry List")) + '</button>';
        html += "</article>";
      });
      grid.innerHTML = html;

      if (meta) {
        meta.textContent = I18N.plural("browse.meta", total);
      }
      if (emptyEl) {
        if (total === 0) {
          emptyEl.hidden = false;
          var sys = systemSel ? systemSel.value : "";
          if (NO_DATA_SYSTEMS.indexOf(sys) !== -1) {
            emptyEl.textContent = I18N.t("No parts from this system are in the online list yet — we carry a wider range than the online list shows. Send the OE number on WhatsApp and we will check it for you.");
          } else {
            emptyEl.textContent = I18N.t("No parts match your search. Check the OE number, or send it to us on WhatsApp and we will check it for you.");
          }
        } else {
          emptyEl.hidden = true;
        }
      }
      if (pageInfo) {
        pageInfo.textContent =
          total === 0
            ? I18N.t("Page 0 of 0")
            : I18N.t("Page {c} of {p} — showing {a}–{b} of {t}", {
                c: I18N.fmtNum(currentPage),
                p: I18N.fmtNum(pages),
                a: I18N.fmtNum(start + 1),
                b: I18N.fmtNum(Math.min(start + PAGE_SIZE, total)),
                t: I18N.fmtNum(total)
              });
      }
      if (prevBtn) prevBtn.disabled = currentPage <= 1;
      if (nextBtn) nextBtn.disabled = currentPage >= pages;
      if (pager) pager.style.display = total === 0 ? "none" : "flex";
      syncCardButtons();
    }

    function applyFilters() {
      var q = searchInput ? searchInput.value.trim().toLowerCase() : "";
      var tokens = q.split(/\s+/).filter(Boolean).map(norm).filter(Boolean);
      var brand = brandSel ? brandSel.value : "";
      var system = systemSel ? systemSel.value : "";
      var type = typeSel ? typeSel.value : "";
      filtered = PRODUCTS.filter(function (p) {
        if (brand && p[0] !== brand) return false;
        if (type && p[1] !== type) return false;
        if (system) {
          if (NO_DATA_SYSTEMS.indexOf(system) !== -1) return false;
          if (p[5] !== system) return false;
        }
        if (tokens.length && !rowMatches(p, tokens)) return false;
        return true;
      });
      currentPage = 1;
      render();
    }

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        if (debounceTimer) clearTimeout(debounceTimer);
        debounceTimer = setTimeout(applyFilters, 200);
      });
    }
    [brandSel, systemSel, typeSel].forEach(function (sel) {
      if (sel) sel.addEventListener("change", applyFilters);
    });
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        if (currentPage > 1) {
          currentPage--;
          render();
        }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        currentPage++;
        render();
      });
    }
    /* "+ Enquiry List" on a part card (event delegation: cards re-render). */
    grid.addEventListener("click", function (e) {
      var b = e.target && e.target.closest ? e.target.closest(".enq-add") : null;
      if (!b || b.disabled) return;
      enqAdd({
        oe: b.getAttribute("data-oe") || "",
        type: b.getAttribute("data-type") || "",
        brand: b.getAttribute("data-brand") || "",
        ref: b.getAttribute("data-ref") || "",
        model: b.getAttribute("data-model") || "",
        note: "",
        manual: false
      });
    });
    document.addEventListener("xks-lang-change", function () {
      rebuildSelects();
      applyFilters();
      renderEnquiry();
    });
    render();
  }
})();
