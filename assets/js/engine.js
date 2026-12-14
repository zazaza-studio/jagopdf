window.JagoEngine = {
  loadScript(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) return resolve();
      const s = document.createElement("script");
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  },

  async ensurePdfJs() {
    if (!window.pdfjsLib) {
      await this.loadScript("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js");
      window.pdfjsLib.GlobalWorkerOptions.workerSrc =
        "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
    }
  },

  async ensureDocxJs() {
    if (!window.docx) {
      await this.loadScript("https://unpkg.com/docx@8.5.0/build/index.umd.js");
    }
  },

  // Ekstraksi teks terstruktur per baris & paragraf dari PDF asli
  async extractPdfToStructuredText(file, onProgress, isEN) {
    await this.ensurePdfJs();
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const totalPages = pdf.numPages;
    const pageBlocks = [];

    for (let p = 1; p <= totalPages; p++) {
      if (onProgress) {
        const pct = Math.round((p / totalPages) * 90);
        onProgress(pct, isEN ? `Reading page ${p} of ${totalPages}...` : `Membaca halaman ${p} dari ${totalPages}...`);
      }
      const page = await pdf.getPage(p);
      const textContent = await page.getTextContent();

      // Kelompokkan item teks berdasarkan koordinat vertikal (Y) agar susunan baris rapi
      const linesMap = [];
      textContent.items.forEach((item) => {
        const str = item.str;
        if (!str || !str.trim()) return;
        const y = Math.round(item.transform[5]);
        const x = item.transform[4];
        let row = linesMap.find((r) => Math.abs(r.y - y) <= 4);
        if (!row) {
          row = { y, items: [] };
          linesMap.push(row);
        }
        const isDup = row.items.some((existing) => existing.str.trim() === str.trim() && Math.abs(existing.x - x) <= 3);
        if (!isDup) row.items.push({ x, str });
      });

      // Urutkan dari atas ke bawah (Y terbesar ke terkecil) dan kiri ke kanan (X terkecil ke terbesar)
      linesMap.sort((a, b) => b.y - a.y);
      const pageLines = linesMap.map((row) => {
        row.items.sort((a, b) => a.x - b.x);
        return row.items.map((i) => i.str).join(" ").replace(/\s+/g, " ").trim();
      });

      if (pageLines.length > 0) {
        pageBlocks.push(pageLines.join("\n"));
      }
    }

    if (pageBlocks.length === 0) {
      return isEN
        ? "[Notice: This PDF appears to be a scanned image without selectable text. You can type or paste your text here before downloading as .docx.]"
        : "[Catatan: Dokumen PDF ini tampaknya berupa gambar hasil scan tanpa lapisan teks. Anda dapat mengetik atau menempelkan teks di kotak ini sebelum mengunduhnya sebagai file .docx.]";
    }

    return pageBlocks.join("\n\n--- Halaman Baru ---\n\n");
  },

  // Bangun file .docx asli dari teks hasil pratinjau/edit
  async buildDocxBlob(text, title) {
    await this.ensureDocxJs();
    const { Document, Packer, Paragraph, TextRun, PageBreak } = window.docx;

    const sections = text.split(/\n*--- Halaman Baru ---\n*/g);
    const children = [];

    sections.forEach((sec, sIdx) => {
      const lines = sec.split(/\r?\n/);
      lines.forEach((line) => {
        const trimmed = line.trim();
        children.push(
          new Paragraph({
            spacing: { after: 120, line: 276 },
            children: [
              new TextRun({
                text: trimmed,
                font: "Calibri",
                size: 22 // 11pt standar Word
              })
            ]
          })
        );
      });

      if (sIdx < sections.length - 1) {
        children.push(new Paragraph({ children: [new PageBreak()] }));
      }
    });

    const doc = new Document({
      creator: "JagoPDF Studio",
      title: title || "Dokumen JagoPDF",
      sections: [{ children }]
    });

    return await Packer.toBlob(doc);
  }
};