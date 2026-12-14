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

  fileToBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const result = reader.result || "";
        const base64 = result.split(",")[1];
        resolve(base64);
      };
      reader.onerror = () => reject(new Error("Gagal membaca file PDF dari perangkat."));
      reader.readAsDataURL(file);
    });
  },

  async renderPreviewImages(file) {
    await this.ensurePdfJs();
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await window.pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    const previews = [];
    const maxPreview = Math.min(pdf.numPages, 6);

    for (let p = 1; p <= maxPreview; p++) {
      const page = await pdf.getPage(p);
      const viewport = page.getViewport({ scale: 1.4 });
      const canvas = document.createElement("canvas");
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
      previews.push(canvas.toDataURL("image/jpeg", 0.85));
    }
    return previews;
  },

  async convertPdfToWordCloudConvert(file, onProgress, isEN) {
    if (!this.ccToken) {
      throw new Error(isEN ? "CloudConvert API Token is missing." : "Token API CloudConvert belum terpasang.");
    }

    if (onProgress) onProgress(20, isEN ? "Reading PDF file..." : "Membaca file PDF...");
    const base64Data = await this.fileToBase64(file);

    if (onProgress) onProgress(40, isEN ? "Sending to CloudConvert..." : "Mengirim ke server konversi...");
    const jobRes = await fetch("https://api.cloudconvert.com/v2/jobs", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${this.ccToken}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        tasks: {
          "import-pdf": {
            operation: "import/base64",
            file: base64Data,
            filename: file.name || "document.pdf"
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
      const detail = jobJson.errors ? JSON.stringify(jobJson.errors) : "";
      throw new Error(`${jobJson.message || "Gagal memulai konversi"} ${detail}`.trim());
    }

    const jobId = jobJson.data.id;
    let finishedJob = null;

    if (onProgress) onProgress(65, isEN ? "Converting layout & tables..." : "Mengonversi tabel & tata letak...");
    for (let i = 0; i < 45; i++) {
      await new Promise((r) => setTimeout(r, 1500));
      const checkRes = await fetch(`https://api.cloudconvert.com/v2/jobs/${jobId}`, {
        headers: {
          "Authorization": `Bearer ${this.ccToken}`
        }
      });
      const checkJson = await checkRes.json();
      if (!checkRes.ok) {
        throw new Error(checkJson.message || "Gagal mengecek status konversi.");
      }

      const status = checkJson.data.status;
      if (status === "finished") {
        finishedJob = checkJson.data;
        break;
      }
      if (status === "error") {
        const errTask = (checkJson.data.tasks || []).find((t) => t.status === "error");
        throw new Error(errTask?.message || "Server gagal mengonversi file PDF ini.");
      }
    }

    if (!finishedJob) {
      throw new Error(isEN ? "Conversion timed out." : "Proses konversi melebihi batas waktu.");
    }

    const exportTask = finishedJob.tasks.find((t) => t.name === "export-docx");
    const downloadUrl = exportTask?.result?.files?.[0]?.url;
    if (!downloadUrl) {
      throw new Error("URL file hasil .docx tidak ditemukan.");
    }

    if (onProgress) onProgress(95, isEN ? "Downloading Word (.docx)..." : "Mengunduh hasil Word (.docx)...");
    const fileRes = await fetch(downloadUrl);
    if (!fileRes.ok) {
      throw new Error("Gagal mengambil file .docx hasil konversi.");
    }
    return await fileRes.blob();
  }
};