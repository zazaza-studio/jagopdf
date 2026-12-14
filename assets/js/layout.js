
window.JagoNotify = function(title, message) {
  const isEN = document.body?.dataset?.lang === "en";
  const existing = document.querySelector(".jago-modal-backdrop");
  if (existing) existing.remove();

  const overlay = document.createElement("div");
  overlay.className = "jago-modal-backdrop";
  overlay.innerHTML = `
    <div class="jago-modal-card" role="dialog" aria-modal="true">
      <div class="jago-modal-badge">!</div>
      <h3>${title}</h3>
      <p>${message}</p>
      <button type="button" class="btn-action" id="jago-modal-close" style="margin:0 auto;">
        ${isEN ? "Got It" : "Mengerti"}
      </button>
    </div>
  `;
  document.body.appendChild(overlay);

  const close = () => overlay.remove();
  overlay.querySelector("#jago-modal-close").addEventListener("click", close);
  overlay.addEventListener("click", (e) => { if (e.target === overlay) close(); });
};

document.addEventListener("DOMContentLoaded", () => {
  // Pasang Favicon SVG Merah Tajam otomatis di title bar browser
  if (!document.querySelector('link[rel="icon"]')) {
    const link = document.createElement("link");
    link.rel = "icon";
    link.type = "image/x-icon";
    link.href = root + "favicon.ico";
    document.head.appendChild(link);
  }

  const body = document.body;
  const lang = body.dataset.lang || "id";
  const depth = parseInt(body.dataset.depth || "0", 10);
  const activeKey = body.dataset.active || "";
  const pageType = body.dataset.type || "page"; // home | tool | page
  const altUrl = body.dataset.alt || (lang === "id" ? "en/index.html" : "../index.html");
  const root = "../".repeat(depth);

  const isEN = lang === "en";
  const homeUrl = isEN ? root + "en/index.html" : root + "index.html";

  const topMenus = isEN
    ? [
        { key: "home", label: "Home", href: root + "en/index.html" },
        { key: "guide", label: "Guide", href: root + "en/blog/guide.html" },
        { key: "tips", label: "Tips & Tricks", href: root + "en/blog/tips-tricks.html" },
        { key: "faq", label: "FAQ", href: root + "en/blog/faq.html" }
      ]
    : [
        { key: "home", label: "Beranda", href: root + "index.html" },
        { key: "panduan", label: "Panduan", href: root + "blog/panduan.html" },
        { key: "tips", label: "Tips & Trik", href: root + "blog/tips-trik.html" },
        { key: "faq", label: "FAQ", href: root + "blog/faq.html" }
      ];

  const footerMenus = isEN
    ? [
        { key: "about", label: "About", href: root + "en/info/about.html" },
        { key: "contact", label: "Contact", href: root + "en/info/contact.html" },
        { key: "privacy", label: "Privacy Policy", href: root + "en/info/privacy-policy.html" },
        { key: "terms", label: "Terms of Service", href: root + "en/info/terms-of-service.html" }
      ]
    : [
        { key: "tentang", label: "Tentang", href: root + "info/tentang.html" },
        { key: "kontak", label: "Kontak", href: root + "info/kontak.html" },
        { key: "privasi", label: "Kebijakan Privasi", href: root + "info/kebijakan-privasi.html" },
        { key: "ketentuan", label: "Ketentuan Layanan", href: root + "info/ketentuan-layanan.html" }
      ];

  // Render Navbar Atas
  const headerEl = document.getElementById("app-header");
  if (headerEl) {
    headerEl.className = "topbar";
    headerEl.innerHTML = `
      <a href="${homeUrl}" class="brand">
        <img src="${root}assets/image/logo.png" alt="JagoPDF Logo">
        <div class="brand-wordmark" style="display:inline-flex;gap:0;">Jago<span>PDF</span></div>
        <span class="brand-badge">STUDIO</span>
      </a>
      <nav class="top-nav">
        ${topMenus.map(m => `<a href="${m.href}" class="${activeKey === m.key ? 'active' : ''}">${m.label}</a>`).join("")}
      </nav>
      <div class="lang-switch" aria-label="Language Switcher">
        <a href="${isEN ? altUrl : '#'}" class="${!isEN ? 'active' : ''}">ID</a>
        <a href="${!isEN ? altUrl : '#'}" class="${isEN ? 'active' : ''}">EN</a>
      </div>
    `;
  }

  // Render Grid Kotak-Kotak Alat di Beranda
  const gridEl = document.getElementById("home-tools-grid");
  if (gridEl && window.JAGOPDF_TOOLS) {
    const renderCards = (filterCat = "all") => {
      const items = window.JAGOPDF_TOOLS.filter(t => filterCat === "all" || t.cat === filterCat);
      gridEl.innerHTML = items.map(t => {
        const info = isEN ? t.en : t.id;
        return `
          <a href="${root}${info.href}" class="tool-tile">
            <div class="tile-top">
              <div class="tile-icon">${t.icon}</div>
              <span class="tile-tag">${info.tag}</span>
            </div>
            <h2>${info.title}</h2>
            <p>${info.desc}</p>
          </a>
        `;
      }).join("");
    };
    renderCards("all");

    document.querySelectorAll(".cat-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll(".cat-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        renderCards(btn.dataset.cat);
      });
    });
  }

  // Render Sidebar Dock Kiri HANYA di halaman alat (bukan di beranda)
  const dockEl = document.getElementById("app-dock");
  if (dockEl && pageType === "tool" && window.JAGOPDF_TOOLS) {
    dockEl.className = "sidebar-dock";
    const dockItems = window.JAGOPDF_TOOLS.filter(t => t.dock).map(t => {
      const info = isEN ? t.en : t.id;
      return `
        <a href="${root}${info.href}" class="nav-item ${activeKey === t.key ? 'active' : ''}">
          <span class="nav-icon">${t.icon}</span>
          <span class="nav-label">${info.title}</span>
        </a>
      `;
    }).join("");

    const gridIcon = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>';
    dockEl.innerHTML = dockItems + `
      <a href="${homeUrl}" class="nav-item">
        <span class="nav-icon">${gridIcon}</span>
        <span class="nav-label">${isEN ? "All Tools" : "Semua Alat"}</span>
      </a>
    `;
  }

  // Trust Strip SVG di bawah Dropzone halaman alat
  const workCard = document.querySelector(".work-card");
  if (workCard) {
    const shield = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>';
    const bolt = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>';
    const check = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>';
    const strip = document.createElement("div");
    strip.className = "trust-strip";
    strip.innerHTML = isEN
      ? `<div class="trust-item">${shield} 100% Browser Private</div><div class="trust-item">${bolt} Instant Processing</div><div class="trust-item">${check} Free & No Watermark</div>`
      : `<div class="trust-item">${shield} 100% Privasi Browser</div><div class="trust-item">${bolt} Proses Super Cepat</div><div class="trust-item">${check} Gratis Tanpa Watermark</div>`;
    workCard.appendChild(strip);
  }

  // Render Footer Bawah
  const footerEl = document.getElementById("app-footer");
  if (footerEl) {
    footerEl.className = "footerbar";
    footerEl.innerHTML = `
      <div>&copy; 2026 <strong style="color:var(--text-main);">Jago<span style="color:var(--primary);">PDF</span></strong>. ${isEN ? "All Rights Reserved." : "Semua Hak Cipta Dilindungi."}</div>
      <div class="footer-links">
        ${footerMenus.map(f => `<a href="${f.href}" class="${activeKey === f.key ? 'active' : ''}">${f.label}</a>`).join("")}
      </div>
    `;
  }
});





document.addEventListener("DOMContentLoaded", () => {
  if (document.body?.dataset?.type === "home") {
    const heroEl = document.querySelector(".hero, .hero-card, .hero-banner, main > section:first-of-type, main > div:nth-of-type(2)");
    if (heroEl && !heroEl.querySelector(".hero-radar")) {
      const copyWrap = document.createElement("div");
      copyWrap.className = "hero-copy";
      while (heroEl.firstChild) {
        copyWrap.appendChild(heroEl.firstChild);
      }

      const radarDiv = document.createElement("div");
      radarDiv.className = "hero-radar";
      radarDiv.setAttribute("aria-hidden", "true");
      radarDiv.innerHTML = `
        <div class="radar-ring-outer">
          <span class="orbit-badge orbit-pdf">PDF</span>
          <span class="orbit-badge orbit-doc">DOCX</span>
          <span class="orbit-badge orbit-jpg">JPG</span>
        </div>
        <div class="radar-ring-inner"></div>
        <div class="radar-core">JAGO</div>
      `;

      heroEl.classList.add("hero-split");
      heroEl.appendChild(copyWrap);
      heroEl.appendChild(radarDiv);
    }

    // Pastikan tombol filter kategori tetap aktif 100%
    const filterBtns = Array.from(document.querySelectorAll(".filter-btn, .tab-btn, .hero button, .filter-tabs button"));
    const toolCards = Array.from(document.querySelectorAll(".tool-card, .tools-grid a, .grid a"));

    if (filterBtns.length && toolCards.length) {
      filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          filterBtns.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");

          const label = (btn.dataset.filter || btn.textContent || "").trim().toLowerCase();
          const isAll = label.includes("semua") || label.includes("all");

          toolCards.forEach((card) => {
            if (isAll) {
              card.style.display = "";
              return;
            }
            const cardCat = (card.dataset.category || card.querySelector(".badge, .tag, span")?.textContent || "").trim().toLowerCase();
            const match =
              (label.includes("konversi") || label.includes("convert")) ? (cardCat.includes("konversi") || cardCat.includes("convert")) :
              (label.includes("kelola") || label.includes("manage")) ? (cardCat.includes("kelola") || cardCat.includes("manage")) :
              (label.includes("optimasi") || label.includes("optimize")) ? (cardCat.includes("optimasi") || cardCat.includes("optimize")) :
              cardCat.includes(label);

            card.style.display = match ? "" : "none";
          });
        });
      });
    }
  }
});


window.addEventListener("load", () => {
  const hdr = document.querySelector("header, .topbar, .navbar");
  if (hdr) {
    document.body.style.paddingTop = hdr.offsetHeight + "px";
  }
});
