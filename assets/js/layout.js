document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const lang = body.dataset.lang || "id";
  const depth = parseInt(body.dataset.depth || "0", 10);
  const activeKey = body.dataset.active || "";
  const altUrl = body.dataset.alt || (lang === "id" ? "en/index.html" : "../index.html");
  const root = "../".repeat(depth);

  const isEN = lang === "en";
  const homeUrl = isEN ? root + "en/index.html" : root + "index.html";

  // Koleksi Ikon SVG Presisi (Stroke 2px, Rounded Cap)
  const icons = {
    word: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M8 13l1.5 5 2.5-4 2.5 4 1.5-5"/></svg>',
    merge: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>',
    split: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>',
    compress: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg>',
    shield: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    bolt: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    check: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>'
  };

  const topMenus = isEN
    ? [
        { key: "guide", label: "Tool Guide", href: root + "en/blog/guide.html" },
        { key: "tips", label: "Tips & Tricks", href: root + "en/blog/tips-tricks.html" },
        { key: "faq", label: "FAQ", href: root + "en/blog/faq.html" }
      ]
    : [
        { key: "panduan", label: "Panduan Alat", href: root + "blog/panduan.html" },
        { key: "tips", label: "Tips & Trik", href: root + "blog/tips-trik.html" },
        { key: "faq", label: "FAQ", href: root + "blog/faq.html" }
      ];

  const dockTools = isEN
    ? [
        { key: "word", icon: icons.word, label: "PDF to Word", href: root + "en/index.html" },
        { key: "merge", icon: icons.merge, label: "Merge PDF", href: root + "en/tools/merge-pdf.html" },
        { key: "split", icon: icons.split, label: "Split PDF", href: root + "en/tools/split-pdf.html" },
        { key: "compress", icon: icons.compress, label: "Compress PDF", href: root + "en/tools/compress-pdf.html" }
      ]
    : [
        { key: "word", icon: icons.word, label: "PDF ke Word", href: root + "index.html" },
        { key: "merge", icon: icons.merge, label: "Gabung PDF", href: root + "tools/gabung-pdf.html" },
        { key: "split", icon: icons.split, label: "Pisah PDF", href: root + "tools/pisah-pdf.html" },
        { key: "compress", icon: icons.compress, label: "Kompres PDF", href: root + "tools/kompres-pdf.html" }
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

  const headerEl = document.getElementById("app-header");
  if (headerEl) {
    headerEl.className = "topbar";
    headerEl.innerHTML = `
      <a href="${homeUrl}" class="brand">
        <img src="${root}assets/image/logo.png" alt="JagoPDF Logo" onerror="this.style.display='none'">
        <div class="brand-wordmark">Jago<span>PDF</span></div>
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

  const dockEl = document.getElementById("app-dock");
  if (dockEl) {
    dockEl.className = "sidebar-dock";
    dockEl.innerHTML = dockTools.map(t => `
      <a href="${t.href}" class="nav-item ${activeKey === t.key ? 'active' : ''}">
        <span class="nav-icon">${t.icon}</span>
        <span class="nav-label">${t.label}</span>
      </a>
    `).join("");
  }

  // Tambahkan Trust Strip SVG otomatis di bawah dropzone pada halaman alat
  const workCard = document.querySelector(".work-card");
  if (workCard) {
    const strip = document.createElement("div");
    strip.className = "trust-strip";
    strip.innerHTML = isEN
      ? `
        <div class="trust-item">${icons.shield} 100% Browser Private</div>
        <div class="trust-item">${icons.bolt} Instant Processing</div>
        <div class="trust-item">${icons.check} Free & No Watermark</div>
      `
      : `
        <div class="trust-item">${icons.shield} 100% Privasi Browser</div>
        <div class="trust-item">${icons.bolt} Proses Super Cepat</div>
        <div class="trust-item">${icons.check} Gratis Tanpa Watermark</div>
      `;
    workCard.appendChild(strip);
  }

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