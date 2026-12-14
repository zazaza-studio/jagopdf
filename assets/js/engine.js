document.addEventListener("DOMContentLoaded", () => {
  const dropzone = document.getElementById("dropzone");
  const fileInput = document.getElementById("file-input");
  const statusBox = document.getElementById("file-status-box");
  const statusText = document.getElementById("file-status-text");
  if (!dropzone || !fileInput) return;

  const isEN = document.body.dataset.lang === "en";

  dropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropzone.classList.add("dragover");
  });

  dropzone.addEventListener("dragleave", () => {
    dropzone.classList.remove("dragover");
  });

  dropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    dropzone.classList.remove("dragover");
    if (e.dataTransfer.files.length) handleFiles(e.dataTransfer.files);
  });

  fileInput.addEventListener("change", (e) => {
    if (e.target.files.length) handleFiles(e.target.files);
  });

  function handleFiles(files) {
    const valid = Array.from(files).filter(f => f.type === "application/pdf");
    if (!valid.length) {
      alert(isEN ? "Please select a valid PDF file!" : "Harap pilih file berformat PDF!");
      return;
    }
    const names = valid.map(f => `${f.name} (${(f.size / 1024 / 1024).toFixed(2)} MB)`);
    statusText.innerHTML = names.join(" • ");
    statusBox.classList.add("show");
  }
});