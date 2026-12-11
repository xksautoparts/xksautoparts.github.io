/* XKS Auto Parts — small interactions, no dependencies. */
(function () {
  "use strict";

  var WA_NUMBER = "8617688719810";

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
    function fillSelect(sel, counts) {
      if (!sel) return;
      var names = Object.keys(counts).sort(function (a, b) {
        return counts[b] - counts[a];
      });
      names.forEach(function (name) {
        var opt = document.createElement("option");
        opt.value = name;
        opt.textContent = name + " (" + counts[name] + ")";
        sel.appendChild(opt);
      });
    }
    var brandCounts = {};
    var typeCounts = {};
    PRODUCTS.forEach(function (p) {
      brandCounts[p[0]] = (brandCounts[p[0]] || 0) + 1;
      typeCounts[p[1]] = (typeCounts[p[1]] || 0) + 1;
    });
    fillSelect(brandSel, brandCounts);
    fillSelect(typeSel, typeCounts);

    /* Search is forgiving about dashes/spaces/case: "16620 28011" finds
       "16620-28011"; every word typed must match somewhere in the row. */
    function norm(s) {
      return (s || "").toLowerCase().replace(/[^a-z0-9]/g, "");
    }
    function rowMatches(p, tokens) {
      var hay = norm(p[0] + " " + p[1] + " " + p[2] + " " + p[3] + " " + p[4]);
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
      var id = p[2] ? "OE number " + p[2] : "catalogue ref " + p[4];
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
        html += '<div class="part-type">' + esc(p[1]) + "</div>";
        if (p[2]) {
          html += '<div class="part-oe">OE ' + esc(p[2]) + "</div>";
        } else {
          html += '<div class="part-oe"><span class="oe-missing">OE not listed in catalogue</span></div>';
        }
        html += '<div class="part-meta">';
        html += "<div>Brand: " + esc(p[0]) + "</div>";
        if (p[3]) html += "<div>Engine / model code: " + esc(p[3]) + "</div>";
        html += "<div>System: " + esc(SYSTEM_NAMES[p[5]] || p[5]) + "</div>";
        if (p[4]) html += "<div>Catalogue ref: " + esc(p[4]) + "</div>";
        html += "</div>";
        html += '<a class="btn btn-whatsapp btn-sm" href="' + waLink(p) +
          '" target="_blank" rel="noopener">Ask on WhatsApp</a>';
        html += "</article>";
      });
      grid.innerHTML = html;

      if (meta) {
        meta.textContent =
          total.toLocaleString("en-US") + " part" + (total === 1 ? "" : "s") +
          " found — engine, steering and electrical lines are in the online list.";
      }
      if (emptyEl) {
        if (total === 0) {
          emptyEl.hidden = false;
          var sys = systemSel ? systemSel.value : "";
          if (NO_DATA_SYSTEMS.indexOf(sys) !== -1) {
            emptyEl.textContent =
              "No parts from this system are in the online list yet — we carry a wider " +
              "range than the online list shows. Send the OE number on WhatsApp and we will check it for you.";
          } else {
            emptyEl.textContent =
              "No parts match your search. Check the OE number, or send it to us on " +
              "WhatsApp and we will check it for you.";
          }
        } else {
          emptyEl.hidden = true;
        }
      }
      if (pageInfo) {
        pageInfo.textContent =
          total === 0
            ? "Page 0 of 0"
            : "Page " + currentPage + " of " + pages + " — showing " +
              (start + 1) + "–" + Math.min(start + PAGE_SIZE, total) +
              " of " + total.toLocaleString("en-US");
      }
      if (prevBtn) prevBtn.disabled = currentPage <= 1;
      if (nextBtn) nextBtn.disabled = currentPage >= pages;
      if (pager) pager.style.display = total === 0 ? "none" : "flex";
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
    render();
  }
})();
