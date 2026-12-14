document.addEventListener("DOMContentLoaded", () => {
  const workCard = document.querySelector(".work-card");
  const dropzone = document.getElementById("dropzone");
  const fileInput = document.getElementById("file-input");
  const oldBadge = document.getElementById("file-status-box");
  if (!workCard || !dropzone || !fileInput) return;

  if (oldBadge) oldBadge.remove();

  const body = document.body;
  const isEN = body.dataset.lang === "en";
  const toolKey = body.dataset.active || "word";
  const depth = parseInt(body.dataset.depth || "1", 10);
  const root = "../".repeat(depth);
  const isMultiple = fileInput.hasAttribute("multiple");

  // Bungkus Dropzone sebagai Fase 1
  const stageUpload = document.createElement("div");
  stageUpload.id = "ws-stage-upload";
  stageUpload.className = "ws-stage active";
  dropzone.parentNode.insertBefore(stageUpload, dropzone);
  stageUpload.appendChild(dropzone);

  // Bangun Opsi Spesifik Tiap Alat untuk Panel Kanan Fase 2
  function getToolOptionsHTML() {
    if (toolKey === "compress") {
      return `
        <div class="ws-opt-group">
          <div class="ws-opt-label">${isEN ? "Compression Level" : "Tingkat Kompresi"}</div>
          <label class="ws-radio-card selected">
            <input type="radio" name="compress-level" value="recommended" checked>
            <div>
              <div class="ws-radio-title">${isEN ? "Recommended Compression" : "Kompresi Seimbang (Rekomendasi)"}</div>
              <div class="ws-radio-desc">${isEN ? "Good quality, sharp text, reduced file size." : "Kualitas tajam, teks tetap jelas, ukuran menyusut."}</div>
            </div>
          </label>
          <label class="ws-radio-card">
            <input type="radio" name="compress-level" value="extreme">
            <div>
              <div class="ws-radio-title">${isEN ? "Extreme Compression" : "Kompresi Maksimal"}</div>
              <div class="ws-radio-desc">${isEN ? "Smallest possible size for strict upload portals." : "Ukuran paling ringan untuk batas unggah ketat."}</div>
            </div>
          </label>
        </div>
      `;
    }
    if (toolKey === "split") {
      return `
        <div class="ws-opt-group">
          <div class="ws-opt-label">${isEN ? "Split Mode" : "Mode Pemisahan"}</div>
          <label class="ws-radio-card selected">
            <input type="radio" name="split-mode" value="range" checked>
            <div>
              <div class="ws-radio-title">${isEN ? "Extract Page Range" : "Ambil Rentang Halaman"}</div>
              <div class="ws-radio-desc">${isEN ? "Example: 1-3, 5" : "Contoh: 1-3, 5"}</div>
            </div>
          </label>
          <input type="text" id="ws-split-range" class="ws-input-text" placeholder="${isEN ? 'e.g. 1-2, 4' : 'Contoh: 1-2, 4'}" value="1">
          <label class="ws-radio-card">
            <input type="radio" name="split-mode" value="all">
            <div>
              <div class="ws-radio-title">${isEN ? "Split Every Page" : "Pisah Semua Halaman"}</div>
              <div class="ws-radio-desc">${isEN ? "Save each page as a separate PDF (ZIP)." : "Simpan setiap halaman jadi file PDF terpisah (ZIP)."}</div>
            </div>
          </label>
        </div>
      `;
    }
    if (toolKey === "merge") {
      return `
        <div class="ws-opt-group">
          <div class="ws-opt-label">${isEN ? "Merge Order" : "Urutan Penggabungan"}</div>
          <p style="font-size:0.8rem;color:var(--text-muted);line-height:1.5;">
            ${isEN ? "Use the ↑ and ↓ arrows on each file card to arrange the exact page sequence before merging." : "Gunakan tombol panah ↑ dan ↓ pada kartu file di samping untuk mengatur urutan halaman sebelum digabung."}
          </p>
        </div>
      `;
    }
    if (toolKey === "jpg2pdf") {
      return `
        <div class="ws-opt-group">
          <div class="ws-opt-label">${isEN ? "Page Orientation" : "Orientasi Kertas"}</div>
          <label class="ws-radio-card selected">
            <input type="radio" name="pdf-orient" value="portrait" checked>
            <div>
              <div class="ws-radio-title">${isEN ? "Portrait (A4 Vertical)" : "Potret (A4 Tegak)"}</div>
              <div class="ws-radio-desc">${isEN ? "Standard vertical document layout." : "Tata letak dokumen vertikal standar."}</div>
            </div>
          </label>
          <label class="ws-radio-card">
            <input type="radio" name="pdf-orient" value="landscape">
            <div>
              <div class="ws-radio-title">${isEN ? "Landscape (Horizontal)" : "Lanskap (Mendatar)"}</div>
              <div class="ws-radio-desc">${isEN ? "Best for wide photos or slides." : "Cocok untuk foto melebar atau slide."}</div>
            </div>
          </label>
        </div>
      `;
    }
    return `
      <div class="ws-opt-group">
        <div class="ws-opt-label">${isEN ? "Ready to Process" : "Siap Diproses"}</div>
        <p style="font-size:0.8rem;color:var(--text-muted);line-height:1.55;">
          ${isEN ? "Your document has been loaded locally in your browser. Click the button below to start processing." : "Dokumen Anda telah dimuat secara lokal di browser. Klik tombol di bawah untuk memulai proses."}
        </p>
      </div>
    `;
  }

  const actionLabels = {
    word: isEN ? "Convert to Word →" : "Konversi ke Word →",
    merge: isEN ? "Merge PDF Now →" : "Gabungkan PDF →",
    split: isEN ? "Split PDF Now →" : "Pisahkan PDF →",
    compress: isEN ? "Compress PDF Now →" : "Kompres Sekarang →",
    jpg2pdf: isEN ? "Create PDF Now →" : "Buat PDF Sekarang →",
    pdf2jpg: isEN ? "Convert to JPG →" : "Ubah ke JPG →"
  };

  // Bangun Fase 2: Layar Preview & Pengaturan 2-Kolom
  const stagePreview = document.createElement("div");
  stagePreview.id = "ws-stage-preview";
  stagePreview.className = "ws-stage";
  stagePreview.innerHTML = `
    <div class="ws-preview-layout">
      <div class="ws-files-panel">
        <div class="ws-panel-head">
          <span class="ws-panel-title" id="ws-file-count">0 File</span>
          <div style="display:flex;gap:6px;">
            ${isMultiple ? `<button type="button" class="btn-mini" id="ws-add-more">+ ${isEN ? "Add Files" : "Tambah File"}</button>` : ""}
            <button type="button" class="btn-mini" id="ws-reset-btn">${isEN ? "Reset" : "Ganti File"}</button>
          </div>
        </div>
        <div class="ws-thumb-grid" id="ws-thumb-grid"></div>
      </div>
      <div class="ws-options-panel">
        ${getToolOptionsHTML()}
        <button type="button" class="btn-process-full" id="ws-run-btn">
          ${actionLabels[toolKey] || (isEN ? "Process Now →" : "Proses Sekarang →")}
        </button>
        <div class="ws-progress-wrap" id="ws-progress-wrap">
          <div class="ws-progress-bar"><div class="ws-progress-fill" id="ws-progress-fill"></div></div>
          <div class="ws-progress-text" id="ws-progress-text">0%</div>
        </div>
      </div>
    </div>
  `;
  stageUpload.parentNode.insertBefore(stagePreview, stageUpload.nextSibling);

  // Bangun Fase 3: Layar Download Seragam
  const nextChipsHTML = (window.JAGOPDF_TOOLS || [])
    .filter(t => t.key !== toolKey)
    .slice(0, 4)
    .map(t => {
      const info = isEN ? t.en : t.id;
      return `<a href="${root}${info.href}">${info.title}</a>`;
    }).join("");

  const stageDownload = document.createElement("div");
  stageDownload.id = "ws-stage-download";
  stageDownload.className = "ws-stage";
  stageDownload.innerHTML = `
    <div class="ws-result-box">
      <div class="ws-success-badge">
        <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
      </div>
      <h2 id="ws-result-title">${isEN ? "Your File is Ready!" : "File Anda Siap Diunduh!"}</h2>
      <div class="ws-result-filecard">
        <div class="ws-result-fileinfo">
          <strong id="ws-result-filename">hasil-jagopdf.pdf</strong>
          <span id="ws-result-meta">${isEN ? "Processed locally • No watermark" : "Diproses lokal • Tanpa watermark"}</span>
        </div>
      </div>
      <div class="ws-result-actions">
        <a href="#" id="ws-download-link" class="btn-download-main" download>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
          <span>${isEN ? "Download File Now" : "Unduh File Sekarang"}</span>
        </a>
        <button type="button" class="btn-secondary-pill" id="ws-restart-btn">
          ${isEN ? "Process Another File" : "Proses File Lainnya"}
        </button>
      </div>
      <div class="ws-next-tools">
        <p>${isEN ? "Continue working with other tools:" : "Lanjut olah dokumen dengan alat lainnya:"}</p>
        <div class="ws-next-chips">${nextChipsHTML}</div>
      </div>
    </div>
  `;
  stagePreview.parentNode.insertBefore(stageDownload, stagePreview.nextSibling);

  // Highlight radio card saat diklik
  stagePreview.querySelectorAll(".ws-radio-card input").forEach(radio => {
    radio.addEventListener("change", () => {
      const group = radio.closest(".ws-opt-group");
      group.querySelectorAll(".ws-radio-card").forEach(c => c.classList.remove("selected"));
      radio.closest(".ws-radio-card").classList.add("selected");
    });
  });

  // State & Controller Global untuk Mesin Konversi
  const state = {
    files: [],
    blobUrl: null
  };

  function switchStage(name) {
    [stageUpload, stagePreview, stageDownload].forEach(el => el.classList.remove("active"));
    if (name === "upload") stageUpload.classList.add("active");
    if (name === "preview") stagePreview.classList.add("active");
    if (name === "download") stageDownload.classList.add("active");
  }

  function formatSize(bytes) {
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / 1024 / 1024).toFixed(2) + " MB";
  }

  function renderThumbnails() {
    const grid = document.getElementById("ws-thumb-grid");
    const countEl = document.getElementById("ws-file-count");
    countEl.textContent = `${state.files.length} ${isEN ? (state.files.length > 1 ? "Files Selected" : "File Selected") : "File Dipilih"}`;

    const pdfIcon = '<svg width="42" height="42" viewBox="0 0 24 24" fill="none" stroke="#e11d48" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="M9 15h6"/><path d="M9 11h3"/></svg>';

    grid.innerHTML = state.files.map((file, idx) => {
      const isImg = file.type.startsWith("image/");
      const thumbId = `ws-thumb-box-${idx}`;
      const orderBtns = isMultiple ? `
        <button type="button" class="ws-icon-btn" data-act="up" data-idx="${idx}" title="Geser Naik">↑</button>
        <button type="button" class="ws-icon-btn" data-act="down" data-idx="${idx}" title="Geser Turun">↓</button>
      ` : "";
      return `
        <div class="ws-thumb-card">
          <span class="ws-thumb-badge">#${idx + 1}</span>
          <div class="ws-thumb-actions">
            ${orderBtns}
            <button type="button" class="ws-icon-btn" data-act="del" data-idx="${idx}" title="Hapus">×</button>
          </div>
          <div class="ws-thumb-preview" id="${thumbId}">${isImg ? "" : pdfIcon}</div>
          <div class="ws-thumb-name" title="${file.name}">${file.name}</div>
          <div class="ws-thumb-meta">${formatSize(file.size)}</div>
        </div>
      `;
    }).join("");

    // Render preview gambar asli jika input adalah JPG/PNG
    state.files.forEach((file, idx) => {
      if (file.type.startsWith("image/")) {
        const box = document.getElementById(`ws-thumb-box-${idx}`);
        const img = document.createElement("img");
        img.src = URL.createObjectURL(file);
        box.innerHTML = "";
        box.appendChild(img);
      }
    });

    // Event tombol geser urutan & hapus kartu
    grid.querySelectorAll(".ws-icon-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.dataset.idx, 10);
        const act = btn.dataset.act;
        if (act === "del") {
          state.files.splice(idx, 1);
          if (!state.files.length) return resetWorkspace();
        } else if (act === "up" && idx > 0) {
          [state.files[idx - 1], state.files[idx]] = [state.files[idx], state.files[idx - 1]];
        } else if (act === "down" && idx < state.files.length - 1) {
          [state.files[idx + 1], state.files[idx]] = [state.files[idx], state.files[idx + 1]];
        }
        renderThumbnails();
      });
    });
  }

  function addFiles(fileList) {
    const incoming = Array.from(fileList);
    if (!incoming.length) return;
    if (isMultiple) {
      state.files = state.files.concat(incoming);
    } else {
      state.files = [incoming[0]];
    }
    renderThumbnails();
    switchStage("preview");
  }

  function resetWorkspace() {
    state.files = [];
    fileInput.value = "";
    const progWrap = document.getElementById("ws-progress-wrap");
    const runBtn = document.getElementById("ws-run-btn");
    if (progWrap) progWrap.classList.remove("show");
    if (runBtn) runBtn.disabled = false;
    switchStage("upload");
  }

  // Drag & Drop + File Picker Events
  dropzone.addEventListener("dragover", (e) => { e.preventDefault(); dropzone.classList.add("dragover"); });
  dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
  dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropzone.classList.remove("dragover");
    if (e.dataTransfer.files.length) addFiles(e.dataTransfer.files);
  });
  fileInput.addEventListener("change", (e) => {
    if (e.target.files.length) addFiles(e.target.files);
  });

  const addMoreBtn = document.getElementById("ws-add-more");
  if (addMoreBtn) addMoreBtn.addEventListener("click", () => fileInput.click());

  document.getElementById("ws-reset-btn").addEventListener("click", resetWorkspace);
  document.getElementById("ws-restart-btn").addEventListener("click", resetWorkspace);

  // Ekspos API Global JagoWS untuk mesin konversi (engine.js)
  window.JagoWS = {
    getFiles: () => state.files,
    setProgress: (percent, label) => {
      const wrap = document.getElementById("ws-progress-wrap");
      const fill = document.getElementById("ws-progress-fill");
      const text = document.getElementById("ws-progress-text");
      const runBtn = document.getElementById("ws-run-btn");
      runBtn.disabled = true;
      wrap.classList.add("show");
      fill.style.width = percent + "%";
      text.textContent = label || (percent + "%");
    },
    showDownload: ({ blob, filename, title, meta }) => {
      if (state.blobUrl) URL.revokeObjectURL(state.blobUrl);
      state.blobUrl = URL.createObjectURL(blob);
      const link = document.getElementById("ws-download-link");
      link.href = state.blobUrl;
      link.download = filename;
      document.getElementById("ws-result-filename").textContent = filename;
      if (title) document.getElementById("ws-result-title").textContent = title;
      if (meta) document.getElementById("ws-result-meta").textContent = meta;
      switchStage("download");
    },
    reset: resetWorkspace
  };

  // Mode Simulasi Pratinjau UI sementara sebelum mesin asli dipasang
  document.getElementById("ws-run-btn").addEventListener("click", () => {
    if (typeof window.runJagoEngine === "function") {
      window.runJagoEngine(state.files, toolKey, isEN);
      return;
    }
    // Demo transisi 3-fase agar bisa langsung diuji tampilannya
    let p = 0;
    const timer = setInterval(() => {
      p += 25;
      window.JagoWS.setProgress(p, isEN ? `Preparing preview (${p}%)...` : `Menyiapkan pratinjau (${p}%)...`);
      if (p >= 100) {
        clearInterval(timer);
        const f = state.files[0];
        const base = f.name.replace(/\.[^.]+$/, "");
        const extMap = { word: ".docx", merge: "-merged.pdf", split: "-split.pdf", compress: "-compressed.pdf", jpg2pdf: ".pdf", pdf2jpg: ".jpg" };
        window.JagoWS.showDownload({
          blob: f,
          filename: base + (extMap[toolKey] || ".pdf"),
          meta: `${formatSize(f.size)} • ${isEN ? "UI Preview Mode" : "Mode Pratinjau UI"}`
        });
      }
    }, 200);
  });
});