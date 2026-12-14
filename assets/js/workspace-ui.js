document.addEventListener("DOMContentLoaded", async () => {
  const body = document.body;
  const isEN = body.dataset.lang === "en";
  const pageRole = body.dataset.role || "tool";
  const toolKey = body.dataset.active || "word";
  const depth = parseInt(body.dataset.depth || "1", 10);
  const root = "../".repeat(depth);

  const previewPageUrl = isEN ? root + "en/tools/preview.html" : root + "tools/pratinjau.html";
  const downloadPageUrl = isEN ? root + "en/tools/download.html" : root + "tools/download.html";
  const homePageUrl = isEN ? root + "en/index.html" : root + "index.html";

  function formatSize(bytes) {
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / 1024 / 1024).toFixed(2) + " MB";
  }

  // HALAMAN 1: UPLOAD + TOMBOL PROSES
  if (pageRole === "tool") {
    const dropzone = document.getElementById("dropzone");
    const fileInput = document.getElementById("file-input");
    const oldBadge = document.getElementById("file-status-box");
    if (!dropzone || !fileInput) return;
    if (oldBadge) oldBadge.remove();

    const isMultiple = fileInput.hasAttribute("multiple");
    let selectedFiles = [];

    const selectedBox = document.createElement("div");
    selectedBox.className = "selected-box";
    selectedBox.innerHTML = `
      <div class="selected-list" id="ws-selected-list"></div>
      <div class="selected-actions">
        <button type="button" class="btn-ghost" id="ws-change-btn">${isEN ? "Change File" : "Ganti File"}</button>
        <button type="button" class="btn-action" id="ws-process-btn" style="margin-top:0;">
          ${isEN ? "Process Now" : "Proses Sekarang"}
        </button>
      </div>
    `;
    dropzone.parentNode.insertBefore(selectedBox, dropzone.nextSibling);

    function renderSelected() {
      const listEl = document.getElementById("ws-selected-list");
      listEl.innerHTML = selectedFiles.map((f, i) => `
        <div class="selected-item">
          <div><strong>#${i + 1} ${f.name}</strong></div>
          <span>${formatSize(f.size)}</span>
        </div>
      `).join("");
      dropzone.style.display = "none";
      selectedBox.classList.add("show");
    }

    function handleIncoming(files) {
      const arr = Array.from(files);
      if (!arr.length) return;
      selectedFiles = isMultiple ? selectedFiles.concat(arr) : [arr[0]];
      renderSelected();
    }

    dropzone.addEventListener("dragover", (e) => { e.preventDefault(); dropzone.classList.add("dragover"); });
    dropzone.addEventListener("dragleave", () => dropzone.classList.remove("dragover"));
    dropzone.addEventListener("drop", (e) => {
      e.preventDefault();
      dropzone.classList.remove("dragover");
      if (e.dataTransfer.files.length) handleIncoming(e.dataTransfer.files);
    });
    fileInput.addEventListener("change", (e) => {
      if (e.target.files.length) handleIncoming(e.target.files);
    });

    document.getElementById("ws-change-btn").addEventListener("click", () => {
      selectedFiles = [];
      fileInput.value = "";
      selectedBox.classList.remove("show");
      dropzone.style.display = "block";
    });

    document.getElementById("ws-process-btn").addEventListener("click", async () => {
      const btn = document.getElementById("ws-process-btn");
      btn.disabled = true;
      btn.textContent = isEN ? "Processing..." : "Memproses Dokumen...";

      try {
        const primary = selectedFiles[0];
        const baseName = primary.name.replace(/\.[^.]+$/, "");
        const extMap = { word: ".docx", merge: "-gabung.pdf", split: "-pisah.pdf", compress: "-kompres.pdf", jpg2pdf: ".pdf", pdf2jpg: ".jpg" };
        const outName = baseName + (extMap[toolKey] || ".pdf");

        let pagesData = [];
        let outputBlob = primary;

        if (toolKey === "word" && window.JagoEngine) {
          pagesData = await window.JagoEngine.renderPdfPagesHighRes(
            primary,
            (pct, label) => { btn.textContent = label; },
            isEN
          );
          btn.textContent = isEN ? "Building Word (.docx)..." : "Menyusun File Word (.docx)...";
          outputBlob = await window.JagoEngine.buildLayoutDocxBlob(pagesData, "", baseName);
        }

        await window.JagoStore.save({
          toolKey,
          toolTitle: document.querySelector(".work-header h1")?.textContent || "JagoPDF",
          sourceUrl: window.location.href,
          files: selectedFiles,
          outputFilename: outName,
          outputBlob,
          pagesPreview: pagesData.map((p) => p.dataUrl),
          extraNote: "",
          createdAt: Date.now()
        });

        window.location.href = previewPageUrl;
      } catch (err) {
        alert((isEN ? "Failed to process file: " : "Gagal memproses file: ") + err.message);
        btn.disabled = false;
        btn.textContent = isEN ? "Process Now" : "Proses Sekarang";
      }
    });
  }

  // HALAMAN 2: PRATINJAU VISUAL LEMBAR DOKUMEN & CATATAN OPSIONAL
  if (pageRole === "preview") {
    const job = await window.JagoStore.load();
    if (!job) {
      window.location.href = homePageUrl;
      return;
    }

    document.getElementById("pv-tool-badge").textContent = job.toolTitle;
    document.getElementById("pv-filename").textContent = job.outputFilename;
    document.getElementById("pv-back-btn").href = job.sourceUrl || homePageUrl;

    const visualWrap = document.getElementById("pv-visual-wrap");
    if (visualWrap && job.pagesPreview && job.pagesPreview.length) {
      visualWrap.innerHTML = job.pagesPreview.map((src, i) => `
        <div class="visual-page-sheet">
          <img src="${src}" alt="Halaman ${i + 1}">
        </div>
      `).join("");
    }

    const noteEl = document.getElementById("pv-extra-note");
    if (noteEl && job.extraNote) noteEl.value = job.extraNote;

    document.getElementById("pv-to-download-btn").addEventListener("click", async () => {
      const btn = document.getElementById("pv-to-download-btn");
      btn.disabled = true;
      btn.textContent = isEN ? "Saving Word File..." : "Menyimpan File Word...";

      try {
        const extraNote = noteEl ? noteEl.value : "";
        if (job.toolKey === "word" && window.JagoEngine && extraNote.trim() && job.files && job.files[0]) {
          const baseTitle = job.outputFilename.replace(/\.docx$/i, "");
          const pagesData = await window.JagoEngine.renderPdfPagesHighRes(job.files[0], null, isEN);
          job.outputBlob = await window.JagoEngine.buildLayoutDocxBlob(pagesData, extraNote, baseTitle);
        }
        job.extraNote = extraNote;
        await window.JagoStore.save(job);
        window.location.href = downloadPageUrl;
      } catch (err) {
        alert((isEN ? "Error saving document: " : "Gagal menyimpan dokumen: ") + err.message);
        btn.disabled = false;
        btn.textContent = isEN ? "Save & Continue to Download" : "Simpan & Lanjut ke Download";
      }
    });
  }

  // HALAMAN 3: DOWNLOAD UNIVERSAL
  if (pageRole === "download") {
    const job = await window.JagoStore.load();
    if (!job) {
      window.location.href = homePageUrl;
      return;
    }

    const blobUrl = URL.createObjectURL(job.outputBlob);
    const dlLink = document.getElementById("dl-now-btn");
    if (dlLink) {
      dlLink.href = blobUrl;
      dlLink.download = job.outputFilename;
      dlLink.addEventListener("click", () => {
        dlLink.textContent = isEN ? "Downloaded..." : "Mengunduh...";
        setTimeout(() => {
          window.location.href = job.sourceUrl || homePageUrl;
        }, 1200);
      });
    }
  }
});