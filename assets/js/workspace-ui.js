document.addEventListener("DOMContentLoaded", async () => {
  const body = document.body;
  const isEN = body.dataset.lang === "en";
  const pageRole = body.dataset.role || "tool"; // tool | preview | download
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

  // =========================================================
  // HALAMAN 1: HALAMAN ALAT (UPLOAD + TOMBOL PROSES)
  // =========================================================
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
          ${isEN ? "Process Now →" : "Proses Sekarang →"}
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

      const primary = selectedFiles[0];
      const baseName = primary.name.replace(/\.[^.]+$/, "");
      const extMap = { word: ".docx", merge: "-gabung.pdf", split: "-pisah.pdf", compress: "-kompres.pdf", jpg2pdf: ".pdf", pdf2jpg: ".jpg" };
      const outName = baseName + (extMap[toolKey] || ".pdf");

      await window.JagoStore.save({
        toolKey,
        toolTitle: document.querySelector(".work-header h1")?.textContent || "JagoPDF",
        sourceUrl: window.location.href,
        files: selectedFiles,
        outputFilename: outName,
        outputBlob: primary,
        editedText: isEN
          ? `Document preview for: ${primary.name}\n\nYou can review or edit this text directly before continuing to the download page.`
          : `Pratinjau isi dokumen: ${primary.name}\n\nAnda dapat memeriksa atau mengedit teks hasil pemrosesan di kotak ini sebelum melanjutkan ke halaman download.`,
        createdAt: Date.now()
      });

      window.location.href = previewPageUrl;
    });
  }

  // =========================================================
  // HALAMAN 2: HALAMAN PRATINJAU & EDIT HASIL
  // =========================================================
  if (pageRole === "preview") {
    const job = await window.JagoStore.load();
    if (!job) {
      window.location.href = homePageUrl;
      return;
    }

    document.getElementById("pv-tool-badge").textContent = job.toolTitle;
    document.getElementById("pv-filename").textContent = job.outputFilename;
    const editorEl = document.getElementById("pv-editor");
    editorEl.innerText = job.editedText;

    document.getElementById("pv-back-btn").href = job.sourceUrl || homePageUrl;

    document.getElementById("pv-to-download-btn").addEventListener("click", async () => {
      job.editedText = editorEl.innerText;
      await window.JagoStore.save(job);
      window.location.href = downloadPageUrl;
    });
  }

  // =========================================================
  // HALAMAN 3: HALAMAN DOWNLOAD UNIVERSAL (SEMUA ALAT)
  // =========================================================
  if (pageRole === "download") {
    const job = await window.JagoStore.load();
    if (!job) {
      window.location.href = homePageUrl;
      return;
    }

    document.getElementById("dl-filename").textContent = job.outputFilename;
    document.getElementById("dl-meta").textContent = `${job.toolTitle} • ${formatSize(job.outputBlob.size)} • ${isEN ? "Ready to Download" : "Siap Diunduh"}`;

    const blobUrl = URL.createObjectURL(job.outputBlob);
    const dlLink = document.getElementById("dl-now-btn");
    dlLink.href = blobUrl;
    dlLink.download = job.outputFilename;

    document.getElementById("dl-preview-btn").href = previewPageUrl;
    document.getElementById("dl-another-btn").href = job.sourceUrl || homePageUrl;
  }
});