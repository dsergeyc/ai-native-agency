(function () {
  /* Theme: light default, persisted (HelpFlow/Solute-style clarity + optional dark) */
  var THEME_KEY = "ana-theme";
  var root = document.documentElement;
  var metaTheme = document.querySelector('meta[name="theme-color"]');

  function syncChromeTheme() {
    var mode = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    if (metaTheme) {
      metaTheme.setAttribute("content", mode === "dark" ? "#0a0a0f" : "#f8f7f4");
    }
    var themeBtn = document.getElementById("themeToggle");
    if (themeBtn) {
      themeBtn.setAttribute(
        "aria-label",
        mode === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
      themeBtn.setAttribute("aria-pressed", mode === "dark" ? "true" : "false");
    }
  }

  function applyTheme(mode) {
    if (mode !== "dark" && mode !== "light") return;
    root.setAttribute("data-theme", mode);
    try {
      localStorage.setItem(THEME_KEY, mode);
    } catch (e) {}
    syncChromeTheme();
  }

  try {
    var saved = localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") {
      root.setAttribute("data-theme", saved);
    }
  } catch (e) {}
  syncChromeTheme();

  var themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      applyTheme(next);
    });
  }

  var nav = document.getElementById("nav");
  var toggle = document.getElementById("menuToggle");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      document.body.style.overflow = open ? "hidden" : "";
    });
    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
        document.body.style.overflow = "";
      });
    });
  }

  /* Hero keyword rotation (typing-style) */
  var typingEl = document.getElementById("heroTyping");
  var words = ["checkout", "paywall", "upgrade path", "packaging"];
  var wi = 0;
  var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function setWord(word) {
    if (typingEl) typingEl.textContent = word;
  }

  function cycleWord() {
    wi = (wi + 1) % words.length;
    setWord(words[wi]);
  }

  if (typingEl && !reducedMotion) {
    setWord(words[0]);
    setInterval(cycleWord, 2800);
  } else if (typingEl) {
    setWord(words[0]);
  }

  /* Intent switch: PLG vs enterprise copy */
  var heroLead = document.getElementById("heroLead");
  var intentBtns = document.querySelectorAll(".intent-switch__btn");
  var copyPlg =
    "Strong activation, weak conversion usually isn’t a traffic problem—it’s paywalls, packaging, upgrade paths, and checkout friction. We design and ship <strong>monetization systems</strong> with AI-accelerated research, variants, and experiment plans—so your team ships fewer guesses and more measurable ARR lift. Senior-led work from experience at top product companies—not generic AI output.";
  var copyEnt =
    "At scale, monetization breaks across <strong>plans, bundles, and cross-sell</strong>—not just a single screen. We align packaging, paywall logic, and checkout with roadmap and governance, using AI-accelerated synthesis and specs so multi-product teams ship coherent revenue systems—not one-off fixes. The same senior bar for craft and judgment—built for premium segments.";

  intentBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var intent = btn.getAttribute("data-intent");
      intentBtns.forEach(function (b) {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-selected", b === btn ? "true" : "false");
      });
      if (heroLead) {
        heroLead.innerHTML = intent === "enterprise" ? copyEnt : copyPlg;
      }
    });
  });

  /* Lead form → mailto */
  var leadForm = document.getElementById("leadForm");
  if (leadForm) {
    leadForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = document.getElementById("workEmail");
      if (!input || !input.value) return;
      var email = encodeURIComponent(input.value.trim());
      var sub = encodeURIComponent("Monetization audit request");
      var body = encodeURIComponent(
        "Work email: " +
          input.value.trim() +
          "\n\nBrief context (product, funnel pain, metrics):\n\n"
      );
      window.location.href =
        "mailto:dsergeyc@gmail.com?subject=" + sub + "&body=" + body;
    });
  }

  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var els = document.querySelectorAll(
      ".trust-marquee, .cred-row, .solution-grid, .ai-native-callout, .bento, .workflow, .steps, .service-card, .pricing-grid, .lead-cap, .about--compact"
    );
    els.forEach(function (el) {
      el.classList.add("js-reveal");
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    document.querySelectorAll(".js-reveal").forEach(function (el) {
      observer.observe(el);
    });
  }
})();
