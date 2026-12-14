document.addEventListener("DOMContentLoaded", () => {
  const body = document.body;
  const lang = body.dataset.lang || "id";
  const depth = parseInt(body.dataset.depth || "0", 10);
  const activeKey = body.dataset.active || "";
  const altUrl = body.dataset.alt || (lang === "id" ? "en/index.html" : "../index.html");
  const root = "../".repeat(depth);

  const isEN = lang === "en";
  const homeUrl = isEN ? root + "en/index.html" : root + "index.html";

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
        { key: "word", icon: "W", label: "PDF to Word", href: root + "en/index.html" },
        { key: "merge", icon: "+", label: "Merge PDF", href: root + "en/tools/merge-pdf.html" },
        { key: "split", icon: "/", label: "Split PDF", href: root + "en/tools/split-pdf.html" },
        { key: "compress", icon: "↓", label: "Compress PDF", href: root + "en/tools/compress-pdf.html" }
      ]
    : [
        { key: "word", icon: "W", label: "PDF ke Word", href: root + "index.html" },
        { key: "merge", icon: "+", label: "Gabung PDF", href: root + "tools/gabung-pdf.html" },
        { key: "split", icon: "/", label: "Pisah PDF", href: root + "tools/pisah-pdf.html" },
        { key: "compress", icon: "↓", label: "Kompres PDF", href: root + "tools/kompres-pdf.html" }
      ];

  const footerMenus = isEN
    ? [
        { label: "About", href: root + "en/info/about.html" },
        { label: "Contact", href: root + "en/info/contact.html" },
        { label: "Privacy Policy", href: root + "en/info/privacy-policy.html" },
        { label: "Terms of Service", href: root + "en/info/terms-of-service.html" }
      ]
    : [
        { label: "Tentang", href: root + "info/tentang.html" },
        { label: "Kontak", href: root + "info/kontak.html" },
        { label: "Kebijakan Privasi", href: root + "info/kebijakan-privasi.html" },
        { label: "Ketentuan Layanan", href: root + "info/ketentuan-layanan.html" }
      ];

  // Render Header Navbar
  const headerEl = document.getElementById("app-header");
  if (headerEl) {
    headerEl.className = "topbar";
    headerEl.innerHTML = `
      <a href="${homeUrl}" class="brand">
        <img src="${root}assets/image/logo.png" alt="JagoPDF Logo" onerror="this.style.display='none'">
        <div class="brand-text">Jago<span>PDF</span></div>
        <span class="brand-badge">STUDIO</span>
      </a>
      <nav class="top-nav">
        ${topMenus.map(m => `<a href="${m.href}" class="${activeKey === m.key ? 'active' : ''}">${m.label}</a>`).join("")}
      </nav>
      <div class="top-right">
        <div class="lang-switch">
          <a href="${isEN ? altUrl : '#'}" class="${!isEN ? 'active' : ''}">ID</a>
          <a href="${!isEN ? altUrl : '#'}" class="${isEN ? 'active' : ''}">EN</a>
        </div>
        <div class="status-pill">
          <span class="status-dot"></span>
          ${isEN ? "Local Processing" : "Diproses Lokal"}
        </div>
      </div>
    `;
  }

  // Render Sidebar Dock Kiri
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

  // Render Footer Bawah
  const footerEl = document.getElementById("app-footer");
  if (footerEl) {
    footerEl.className = "footerbar";
    footerEl.innerHTML = `
      <div>&copy; 2026 <strong>JagoPDF</strong>. ${isEN ? "All Rights Reserved." : "Semua Hak Cipta Dilindungi."}</div>
      <div class="footer-links">
        ${footerMenus.map(f => `<a href="${f.href}">${f.label}</a>`).join("")}
      </div>
    `;
  }
});