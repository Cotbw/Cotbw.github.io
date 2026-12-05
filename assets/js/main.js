/* ==========================================================================
   BirdX — interactions
   Vanilla JS, no dependencies. Everything degrades gracefully without it.
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  var THEME_KEY = "birdx-theme";
  var mq = window.matchMedia("(prefers-color-scheme: dark)");

  /* ---------------------------------------------------------------- theme */
  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#0a0b10" : "#f6f7fb");
    }
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      var label = theme === "dark" ? "切换到浅色模式" : "切换到深色模式";
      btn.setAttribute("aria-label", label);
      btn.setAttribute("title", label);
    });
  }

  function storedTheme() {
    try {
      return localStorage.getItem(THEME_KEY);
    } catch (e) {
      return null;
    }
  }

  applyTheme(storedTheme() || (mq.matches ? "dark" : "light"));

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-theme-toggle]");
    if (!btn) return;
    var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch (err) {
      /* private mode: ignore */
    }
  });

  mq.addEventListener &&
    mq.addEventListener("change", function (e) {
      if (!storedTheme()) applyTheme(e.matches ? "dark" : "light");
    });

  /* --------------------------------------------------------------- header */
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------------------------------------------------------- mobile menu */
  var menuBtn = document.querySelector("[data-menu-toggle]");
  var panel = document.querySelector("[data-nav-panel]");

  function closeMenu() {
    if (!panel || !menuBtn) return;
    panel.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (menuBtn && panel) {
    menuBtn.addEventListener("click", function () {
      var open = panel.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });

    panel.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });

    document.addEventListener("click", function (e) {
      if (!panel.classList.contains("is-open")) return;
      if (panel.contains(e.target) || menuBtn.contains(e.target)) return;
      closeMenu();
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 760) closeMenu();
    });
  }

  /* ------------------------------------------------------------- reveal */
  var revealables = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (revealables.length) {
    if (!("IntersectionObserver" in window)) {
      revealables.forEach(function (el) {
        el.classList.add("is-visible");
      });
    } else {
      var io = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );

      revealables.forEach(function (el) {
        // stagger siblings inside the same grid/list
        var siblings = el.parentElement ? el.parentElement.children : [];
        var index = Array.prototype.indexOf.call(siblings, el);
        if (index > 0 && index < 6) {
          el.style.setProperty("--delay", index * 70 + "ms");
        }
        io.observe(el);
      });
    }
  }

  /* ------------------------------------------------------------- filters */
  var filterBar = document.querySelector("[data-filters]");
  if (filterBar) {
    var items = Array.prototype.slice.call(document.querySelectorAll("[data-tags]"));
    filterBar.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-filter]");
      if (!btn) return;
      var value = btn.getAttribute("data-filter");

      filterBar.querySelectorAll("[data-filter]").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b === btn));
      });

      items.forEach(function (item) {
        var tags = item.getAttribute("data-tags").split(/\s+/);
        var show = value === "all" || tags.indexOf(value) !== -1;
        item.hidden = !show;
        if (show) {
          item.style.animation = "none";
          // force reflow so the fade replays
          void item.offsetWidth;
          item.style.animation = "";
        }
      });
    });
  }

  /* ------------------------------------------------------------- lightbox */
  var box = document.querySelector("[data-lightbox-root]");
  if (box) {
    var boxImg = box.querySelector("img");
    var boxCap = box.querySelector("figcaption");
    var lastFocus = null;

    function openBox(src, caption) {
      lastFocus = document.activeElement;
      boxImg.src = src;
      boxImg.alt = caption || "";
      boxCap.textContent = caption || "";
      box.hidden = false;
      box.classList.add("is-open");
      document.body.style.overflow = "hidden";
      box.querySelector(".lightbox-close").focus();
    }

    function closeBox() {
      box.classList.remove("is-open");
      box.hidden = true;
      document.body.style.overflow = "";
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    document.addEventListener("click", function (e) {
      var trigger = e.target.closest("[data-lightbox]");
      if (trigger) {
        e.preventDefault();
        openBox(trigger.getAttribute("data-lightbox"), trigger.getAttribute("data-caption"));
        return;
      }
      if (e.target.closest("[data-lightbox-close]")) closeBox();
      if (e.target === box) closeBox();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && box.classList.contains("is-open")) closeBox();
    });
  }

  /* ------------------------------------------------------------ misc bits */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  // mark the current page in nav if the author forgot aria-current
  var here = location.pathname.replace(/\/index\.html$/, "/");
  document.querySelectorAll(".site-nav a, .nav-panel a").forEach(function (a) {
    if (a.hasAttribute("aria-current")) return;
    if (!a.href) return;
    var there;
    try {
      there = new URL(a.href, location.href).pathname.replace(/\/index\.html$/, "/");
    } catch (err) {
      return;
    }
    if (there === here) a.setAttribute("aria-current", "page");
  });
})();
