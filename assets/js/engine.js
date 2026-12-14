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

  // Render seluruh halaman PDF dengan presisi tinggi (menjaga kop surat, tabel, font, dan tata letak 100% mirip aslinya)
  async renderPdfPagesHighRes(file, onProgress, isEN) {
    await this.ensurePdfJs();
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const totalPages = pdf.numPages;
    const pagesData = [];

    for (let p = 1; p <= totalPages; p++) {
      if (onProgress) {
        const pct = Math.round((p / totalPages) * 85);
        onProgress(pct, isEN ? `Rendering page ${p} of ${totalPages}...` : `Merender halaman ${p} dari ${totalPages}...`);
      }

      const page = await pdf.getPage(p);
      const viewport = page.getViewport({ scale: 2.0 }); // 2x DPI tajam untuk dokumen cetak
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      canvas.width = viewport.width;
      canvas.height = viewport.height;

      await page.render({ canvasContext: ctx, viewport }).promise;

      const dataUrl = canvas.toDataURL("image/png");
      const res = await fetch(dataUrl);
      const imgBuffer = await res.arrayBuffer();

      pagesData.push({
        pageNumber: p,
        widthPt: viewport.width / 2.0,
        heightPt: viewport.height / 2.0,
        dataUrl,
        imgBuffer
      });
    }

    return pagesData;
  },

  // Rakit file .docx asli dengan ukuran halaman & margin presisi 100% seperti PDF aslinya
  async buildLayoutDocxBlob(pagesData, extraNote, title) {
    await this.ensureDocxJs();
    const { Document, Packer, Paragraph, ImageRun, TextRun, PageBreak } = window.docx;

    // Gunakan rasio halaman pertama (konversi point PDF 1/72 inch ke twips 1/1440 inch -> dikali 20)
    const first = pagesData[0];
    const pageW = Math.round(first.widthPt * 20);
    const pageH = Math.round(first.heightPt * 20);

    // Konversi point PDF ke pixel tampilan Word (96 DPI -> 1 pt = 1.3333 px)
    const imgPxW = Math.round(first.widthPt * 1.3333);
    const imgPxH = Math.round(first.heightPt * 1.3333);

    const children = [];

    pagesData.forEach((pg, idx) => {
      children.push(
        new Paragraph({
          spacing: { before: 0, after: 0 },
          children: [
            new ImageRun({
              data: pg.imgBuffer,
              transformation: {
                width: imgPxW,
                height: imgPxH
              }
            })
          ]
        })
      );

      if (idx < pagesData.length - 1) {
        children.push(new Paragraph({ children: [new PageBreak()] }));
      }
    });

    // Jika pengguna menambahkan catatan/teks tambahan di halaman pratinjau, tambahkan di halaman akhir
    if (extraNote && extraNote.trim()) {
      children.push(new Paragraph({ children: [new PageBreak()] }));
      extraNote.trim().split(/\r?\n/).forEach((line) => {
        children.push(
          new Paragraph({
            spacing: { after: 120 },
            children: [new TextRun({ text: line, font: "Calibri", size: 22 })]
          })
        );
      });
    }

    const doc = new Document({
      creator: "JagoPDF Studio",
      title: title || "Dokumen JagoPDF",
      sections: [
        {
          properties: {
            page: {
              size: { width: pageW, height: pageH },
              margin: { top: 0, right: 0, bottom: 0, left: 0 }
            }
          },
          children
        }
      ]
    });

    return await Packer.toBlob(doc);
  }
};