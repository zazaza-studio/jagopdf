window.JagoEngine = {
  ccToken: "eyJ0eXAiOiJKV1QiLCJhbGciOiJSUzI1NiJ9.eyJhdWQiOiIxIiwianRpIjoiOTNjOTJjNGU4Zjc0MzJlZmQ1OWEwZTFmM2U0YTlkZWI3M2E3MDZmNGE2ODhiMzdmMWFkZGU4NDhjOGZiMGRmZTM5NzIwOGVlNjdiNDM1M2EiLCJpYXQiOjE3OTcyNTQzNDcuNjM0MTIsIm5iZiI6MTc5NzI1NDM0Ny42MzQxMjEsImV4cCI6NDk1MjkyNzk0Ny42MzAxMDYsInN1YiI6Ijc3OTU0MTA4Iiwic2NvcGVzIjpbInRhc2sucmVhZCIsInRhc2sud3JpdGUiLCJ1c2VyLnJlYWQiLCJ1c2VyLndyaXRlIl19.azt2UF7zWjR8s9FExzaguJMAO2jDtXWwiAC7FV9vwjVDdkwSNokEYrNuTiNVxFyimmOaY-RuZ0vIeGwxAVKprVvNGm-xnoy9Tp3oEG-3EFG0rmJgn6UKOSMYgUgNxeWlyJWBgjtMi8FMO3nEBecRTAbk3hHiwbxVPBTDQw1V9_zBxYfyFii2DYgYKo9CssapO2QiT6FtusOHl6CneQQD08CNeu8y1vBs-Thai5NAbjWXxQngjs_yFY6sv8hhDoxInkMeY0YoevF5emVi0q2Lf647EIdpESH4lHcGDdAaNLErkd_DeprjY3vIzqkvNVham3dmv5cEQKeVn807kNGPTj7xcWWhL3n3Ek-og1h1mes1vp1ncXIsrei6cHwfz52w7xU-xSKrTGV6ITZYGGTQmvjt71AsvOX6sMHOnX-OUnNPftkivpbIt5DWMrzwOmGztoerJJlfMnUZWLQ3yKKdhGqst6DEjtrtM7QcbQ5sye4En-kMhzSjG56FTaNuYtG-Mx2rr2rVXBtrX2VY5bR7Q5kiONcJbP5vQ7vvV32r0OJp6NIRDUxKkUsNof7nUtLLMExnUoTN_eSxDmHPaUZFYs6Mh-nV1H-rfNJKDhoquug3YGHbHMnQisWU8DROl_5I9WRtx7hVTfGs-oB9zTRHCsTR-LZnikjFdSZZyxk50FU",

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

  // Render halaman PDF untuk ditampilkan bersih di Halaman Pratinjau
  async renderPreviewImages(file) {
    await this.ensurePdfJs();
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const previews = [];
    const maxPreview = Math.min(pdf.numPages, 6);

    for (let p = 1; p <= maxPreview; p++) {
      const page = await pdf.getPage(p);
      const viewport = page.getViewport({ scale: 1.5 });
      const canvas = document.createElement("canvas");
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
      previews.push(canvas.toDataURL("image/jpeg", 0.88));
    }
    return previews;
  },

  // Konversi PDF ke Word (.docx) murni menggunakan CloudConvert API v2 (Sync Jobs Endpoint)
  async convertPdfToWordCloudConvert(file, onProgress, isEN) {
    if (onProgress) onProgress(20, isEN ? "Initializing conversion job..." : "Menyiapkan mesin konversi...");

    // 1. Buat Job: import/upload -> convert (pdf -> docx) -> export/url
    const jobRes = await fetch("https://api.cloudconvert.com/v2/jobs", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${this.ccToken}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        tasks: {
          "import-pdf": {
            operation: "import/upload"
          },
          "convert-docx": {
            operation: "convert",
            input: ["import-pdf"],
            input_format: "pdf",
            output_format: "docx"
          },
          "export-docx": {
            operation: "export/url",
            input: ["convert-docx"],
            inline: false,
            archive_multiple_files: false
          }
        }
      })
    });

    const jobJson = await jobRes.json();
    if (!jobRes.ok) {
      throw new Error(jobJson.message || "Gagal membuat tugas di CloudConvert.");
    }

    const importTask = jobJson.data.tasks.find((t) => t.name === "import-pdf");
    const uploadForm = importTask.result.form;

    // 2. Unggah file PDF langsung ke storage upload CloudConvert
    if (onProgress) onProgress(45, isEN ? "Uploading PDF file..." : "Mengunggah dokumen PDF...");
    const formData = new FormData();
    Object.entries(uploadForm.parameters).forEach(([k, v]) => {
      formData.append(k, v);
    });
    formData.append("file", file);

    const uploadRes = await fetch(uploadForm.url, {
      method: "POST",
      body: formData
    });

    if (!uploadRes.ok) {
      throw new Error("Gagal mengunggah file PDF ke server konversi.");
    }

    // 3. Polling status tugas langsung via api.cloudconvert.com (100% CORS-friendly dari browser)
    if (onProgress) onProgress(70, isEN ? "Converting layout & tables to Word..." : "Mengonversi tabel & tata letak ke Word...");
    let finishedJob = null;
    for (let attempt = 0; attempt < 45; attempt++) {
      await new Promise((r) => setTimeout(r, 1500));
      const statusRes = await fetch(`https://api.cloudconvert.com/v2/jobs/${jobJson.data.id}`, {
        headers: { "Authorization": `Bearer ${this.ccToken}` }
      });
      const statusJson = await statusRes.json();
      if (!statusRes.ok) {
        throw new Error(statusJson.message || "Gagal memeriksa status konversi.");
      }
      if (statusJson.data.status === "finished") {
        finishedJob = statusJson.data;
        break;
      }
      if (statusJson.data.status === "error") {
        const failedTask = (statusJson.data.tasks || []).find((t) => t.status === "error");
        throw new Error(failedTask?.message || "Konversi PDF ke Word gagal di server.");
      }
    }
    if (!finishedJob) {
      throw new Error(isEN ? "Conversion timed out. Please try again." : "Waktu konversi habis. Silakan coba lagi.");
    }

    const exportTask = finishedJob.tasks.find((t) => t.name === "export-docx");
    const fileUrl = exportTask?.result?.files?.[0]?.url;
    if (!fileUrl) {
      throw new Error("File hasil konversi tidak ditemukan.");
    }

    // 4. Unduh file .docx murni hasil konversi
    if (onProgress) onProgress(95, isEN ? "Finalizing .docx file..." : "Menyiapkan file .docx...");
    const docxRes = await fetch(fileUrl);
    return await docxRes.blob();
  }
};