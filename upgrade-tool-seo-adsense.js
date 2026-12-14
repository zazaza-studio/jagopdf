const fs = require('fs');

// 1. Tambahkan CSS khusus kontainer SEO lebar penuh yang rapi & nyaman dibaca di assets/css/style.css
let css = fs.readFileSync('assets/css/style.css', 'utf8');
const wideToolSeoCSS = `
/* Kontainer Teks SEO Lebar Penuh & Kaya Konten di Halaman Tool (AdSense-Ready) */
.tool-seo-wide {
  width: 100%;
  max-width: 1040px;
  margin: 1.5rem auto 2.5rem auto;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 20px;
  padding: 2.5rem 2.75rem;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.03);
  text-align: left;
}

.tool-seo-wide .seo-tag {
  display: inline-block;
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: #e11d48;
  background: #fff1f2;
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
  margin-bottom: 0.75rem;
}

.tool-seo-wide h2 {
  font-size: 1.55rem;
  font-weight: 800;
  color: #0f172a;
  margin-bottom: 0.85rem;
  line-height: 1.35;
}

.tool-seo-wide h3 {
  font-size: 1.18rem;
  font-weight: 800;
  color: #0f172a;
  margin-top: 1.85rem;
  margin-bottom: 0.65rem;
}

.tool-seo-wide p {
  font-size: 0.96rem;
  color: #334155;
  line-height: 1.78;
  margin-bottom: 1rem;
}

.tool-seo-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.15rem;
  margin: 1.35rem 0 1.65rem 0;
}

.tool-seo-step {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 14px;
  padding: 1.25rem;
}

.tool-seo-step strong {
  display: block;
  font-size: 0.95rem;
  color: #0f172a;
  margin-bottom: 0.35rem;
}

.tool-seo-step span {
  font-size: 0.88rem;
  color: #475569;
  line-height: 1.6;
  display: block;
}

.tool-seo-bullets {
  margin: 0.75rem 0 1.25rem 1.2rem;
  color: #334155;
  font-size: 0.95rem;
  line-height: 1.75;
}

.tool-seo-bullets li {
  margin-bottom: 0.45rem;
}

.tool-mini-faq {
  margin-top: 1.25rem;
  border-top: 1px solid #e2e8f0;
  padding-top: 1.25rem;
}

.tool-mini-faq details {
  border-bottom: 1px solid #e2e8f0;
  padding: 0.85rem 0;
}

.tool-mini-faq summary {
  font-weight: 700;
  font-size: 0.96rem;
  color: #0f172a;
  cursor: pointer;
}

.tool-mini-faq details p {
  margin-top: 0.55rem;
  margin-bottom: 0;
  font-size: 0.92rem;
  color: #475569;
}

@media (max-width: 820px) {
  .tool-seo-wide {
    padding: 1.65rem 1.35rem;
  }
  .tool-seo-grid {
    grid-template-columns: 1fr;
  }
}
`;

if (!css.includes('.tool-seo-wide')) {
  fs.writeFileSync('assets/css/style.css', css + "\n" + wideToolSeoCSS);
}

// 2. Konten Artikel SEO Mendalam untuk Masing-Masing Halaman Tool (ID & EN)
const seoArticles = {
  "tools/pdf-ke-word.html": `
<article class="tool-seo-wide">
  <span class="seo-tag">Panduan & Teknologi Konversi</span>
  <h2>Konversi Dokumen PDF ke Microsoft Word (.DOCX) dengan Struktur Tabel & Tata Letak Utuh</h2>
  <p>
    Format PDF (<em>Portable Document Format</em>) dirancang untuk mengunci tampilan dokumen agar terlihat identik di berbagai perangkat, namun sifat terkunci tersebut sering menyulitkan saat Anda perlu merevisi teks, memperbarui angka di dalam tabel laporan, atau menyusun ulang paragraf surat resmi. Menggunakan alat <strong>PDF ke Word di JagoPDF Studio</strong> memungkinkan Anda mengubah berkas PDF statis menjadi dokumen <strong>Microsoft Word (.docx)</strong> yang sepenuhnya dapat diedit dalam hitungan detik tanpa mengetik ulang dari awal.
  </p>

  <h3>Cara Mengubah File PDF Menjadi Word Secara Online</h3>
  <div class="tool-seo-grid">
    <div class="tool-seo-step">
      <strong>1. Unggah Dokumen PDF</strong>
      <span>Klik tombol Pilih File atau seret langsung berkas PDF dari folder komputer maupun ponsel Anda ke area unggah di atas.</span>
    </div>
    <div class="tool-seo-step">
      <strong>2. Pemrosesan Tata Letak Otomatis</strong>
      <span>Klik tombol Proses Sekarang. Sistem memetakan struktur kolom, garis tabel, ukuran margin, dan jenis huruf secara presisi.</span>
    </div>
    <div class="tool-seo-step">
      <strong>3. Pratinjau & Unduh .DOCX</strong>
      <span>Periksa pratinjau halaman dokumen Anda, lalu unduh file Microsoft Word (.docx) bersih tanpa watermark untuk langsung diedit.</span>
    </div>
  </div>

  <h3>Keunggulan Mengonversi PDF ke Word di JagoPDF Studio</h3>
  <ul class="tool-seo-bullets">
    <li><strong>Preservasi Tabel & Kolom Kompleks:</strong> Garis pembatas sel, perataan teks kanan-kiri, serta struktur surat resmi maupun laporan keuangan tetap terjaga rapi agar mudah disunting di Microsoft Word, Google Docs, maupun WPS Office.</li>
    <li><strong>Tanpa Instalasi Perangkat Lunak Berat:</strong> Seluruh alur berjalan langsung melalui peramban modern seperti Chrome, Edge, dan Safari sehingga menghemat ruang penyimpanan laptop atau ponsel Anda.</li>
    <li><strong>Keamanan & Privasi Terjamin:</strong> Koneksi transfer file dilindungi enkripsi HTTPS dan sistem tidak menyimpan arsip dokumen pribadi Anda secara permanen.</li>
    <li><strong>Bebas Watermark & Siap Cetak:</strong> Dokumen hasil konversi bersih dari cap air promosi apa pun sehingga langsung siap digunakan untuk keperluan kantor, tugas kuliah, maupun administrasi instansi.</li>
  </ul>

  <h3>Kapan Sebaiknya Menggunakan Konverter PDF ke Word?</h3>
  <p>
    Alat ini sangat membantu ketika Anda menerima draf perjanjian kontrak dalam bentuk PDF yang memerlukan revisi klausul, memperbarui daftar riwayat hidup (CV) lama yang file mentahnya hilang, mengekstrak data tabel dari laporan penelitian, hingga menyusun ulang modul pembelajaran tanpa mengorbankan kerapian format aslinya.
  </p>

  <div class="tool-mini-faq">
    <h3>Pertanyaan Umum Seputar Konversi PDF ke Word</h3>
    <details open>
      <summary>Apakah file hasil konversi bisa dibuka di semua versi Microsoft Word?</summary>
      <p>Ya. Output dihasilkan dalam format standar OpenXML (.docx) yang kompatibel dengan Microsoft Word 2007 hingga versi terbaru, Google Docs, LibreOffice Writer, serta aplikasi office di Android dan iOS.</p>
    </details>
    <details>
      <summary>Apakah hasil dokumen memiliki batasan jumlah halaman atau watermark?</summary>
      <p>Tidak ada watermark yang ditambahkan pada dokumen Anda. Anda dapat langsung meninjau dan mengunduh file .docx secara bersih.</p>
    </details>
  </div>
</article>`,

  "tools/gabung-pdf.html": `
<article class="tool-seo-wide">
  <span class="seo-tag">Manajemen Dokumen Terpadu</span>
  <h2>Gabungkan Beberapa File PDF Menjadi Satu Dokumen Utuh Secara Cepat dan Rapi</h2>
  <p>
    Mengirimkan banyak lampiran PDF secara terpisah melalui email atau portal pendaftaran sering kali membingungkan penerima dan berisiko membuat salah satu berkas terlewat. Dengan fitur <strong>Gabung PDF (Merge PDF) di JagoPDF Studio</strong>, Anda dapat menyatukan puluhan dokumen PDF—seperti surat lamaran kerja, CV, ijazah, transkrip nilai, dan sertifikat—menjadi satu berkas PDF berurutan yang profesional.
  </p>

  <h3>Langkah Mudah Menggabungkan File PDF</h3>
  <div class="tool-seo-grid">
    <div class="tool-seo-step">
      <strong>1. Pilih Beberapa Berkas PDF</strong>
      <span>Pilih dua atau lebih file PDF sekaligus dari perangkat Anda. Anda juga dapat menambahkan file tambahan sebelum proses dimulai.</span>
    </div>
    <div class="tool-seo-step">
      <strong>2. Atur Urutan Dokumen</strong>
      <span>Pastikan daftar file sudah tersusun sesuai urutan halaman yang Anda inginkan dari halaman sampul hingga lampiran akhir.</span>
    </div>
    <div class="tool-seo-step">
      <strong>3. Gabungkan & Unduh Seketika</strong>
      <span>Klik Proses Sekarang untuk menyatukan seluruh halaman dengan resolusi asli tetap tajam tanpa penurunan kualitas teks.</span>
    </div>
  </div>

  <h3>Manfaat Utama Fitur Gabung PDF JagoPDF</h3>
  <ul class="tool-seo-bullets">
    <li><strong>Kualitas Halaman Tetap Asli:</strong> Proses penggabungan mempertahankan resolusi grafik, vektor, dan ketajaman huruf dari setiap dokumen sumber tanpa mengaburkan tampilan.</li>
    <li><strong>Praktis untuk Berkas Administrasi & Akademik:</strong> Sangat ideal untuk menyusun portofolio proyek, laporan bulanan divisi, kompilasi faktur pajak, hingga berkas pendaftaran CPNS atau beasiswa.</li>
    <li><strong>Pemrosesan Cepat & Ringan:</strong> Tidak memerlukan aplikasi desktop berbayar; seluruh proses berlangsung mulus di browser desktop maupun smartphone.</li>
  </ul>

  <div class="tool-mini-faq">
    <h3>Pertanyaan Umum Seputar Gabung PDF</h3>
    <details open>
      <summary>Berapa banyak file PDF yang bisa digabungkan sekaligus?</summary>
      <p>Anda dapat memilih dan menggabungkan beberapa dokumen PDF dalam satu sesi sekaligus sesuai kebutuhan penyusunan berkas Anda.</p>
    </details>
    <details>
      <summary>Apakah ukuran kertas yang berbeda (A4 dan F4/Letter) bisa digabungkan?</summary>
      <p>Bisa. Setiap halaman mempertahankan dimensi orisinalnya masing-masing sehingga tidak ada bagian teks yang terpotong saat digabung.</p>
    </details>
  </div>
</article>`,

  "tools/pisah-pdf.html": `
<article class="tool-seo-wide">
  <span class="seo-tag">Ekstraksi Halaman Presisi</span>
  <h2>Pisahkan Halaman PDF Tertentu atau Ekstrak Bab Penting Menjadi File Baru</h2>
  <p>
    Sering kali Anda hanya membutuhkan dua atau tiga halaman penting dari sebuah dokumen PDF tebal berisi ratusan halaman, misalnya halaman tanda tangan kontrak, kuitansi pembayaran, atau satu bab tertentu dari buku panduan. Fitur <strong>Pisah PDF (Split PDF) di JagoPDF Studio</strong> memudahkan Anda mengekstrak halaman pilihan menjadi dokumen mandiri yang ringan dan mudah dibagikan.
  </p>

  <h3>Cara Memisahkan Halaman PDF dengan Praktis</h3>
  <div class="tool-seo-grid">
    <div class="tool-seo-step">
      <strong>1. Unggah Berkas PDF Sumber</strong>
      <span>Pilih dokumen PDF yang ingin Anda pecah atau ambil sebagian halamannya dari penyimpanan komputer maupun ponsel.</span>
    </div>
    <div class="tool-seo-step">
      <strong>2. Tentukan Halaman Pilihan</strong>
      <span>Periksa pratinjau halaman yang tersedia dan pilih rentang atau lembaran spesifik yang ingin Anda pisahkan.</span>
    </div>
    <div class="tool-seo-step">
      <strong>3. Simpan Dokumen Hasil Pisah</strong>
      <span>Unduh berkas PDF baru yang hanya berisi halaman-halaman relevan tanpa mengubah file asli Anda.</span>
    </div>
  </div>

  <h3>Kegunaan Sehari-hari Alat Pisah PDF</h3>
  <ul class="tool-seo-bullets">
    <li><strong>Menghemat Kuota & Waktu Pengiriman:</strong> Mengirimkan 2 halaman relevan jauh lebih cepat dan profesional dibandingkan mengirimkan laporan tahunan setebal 150 halaman.</li>
    <li><strong>Menjaga Kerahasiaan Informasi Lain:</strong> Dengan memisahkan lembar spesifik, Anda tidak perlu membagikan halaman lain dalam dokumen yang bersifat internal atau rahasia.</li>
    <li><strong>Tanpa Merusak File Asli:</strong> Dokumen sumber Anda tetap aman di perangkat sementara hasil ekstraksi disimpan sebagai berkas baru yang terpisah.</li>
  </ul>

  <div class="tool-mini-faq">
    <h3>Pertanyaan Umum Seputar Pisah PDF</h3>
    <details open>
      <summary>Apakah kualitas gambar dan teks berubah setelah halaman dipisahkan?</summary>
      <p>Tidak. Halaman yang diekstrak mempertahankan struktur vektor, font, dan resolusi gambar asli 100% identik dengan dokumen sumbernya.</p>
    </details>
  </div>
</article>`,

  "tools/kompres-pdf.html": `
<article class="tool-seo-wide">
  <span class="seo-tag">Optimasi Ukuran Berkas</span>
  <h2>Kompres Ukuran File PDF agar Lebih Ringan Tanpa Mengorbankan Ketajaman Teks</h2>
  <p>
    Banyak portal pendaftaran kerja online, sistem unggah tugas kampus, aplikasi perbankan, maupun layanan email membatasi ukuran lampiran PDF maksimal <strong>1 MB hingga 2 MB</strong>. Jika berkas hasil pemindaian (<em>scan</em>) Anda berukuran terlalu besar, fitur <strong>Kompres PDF di JagoPDF Studio</strong> akan mengoptimalkan struktur internal dan kompresi gambar di dalamnya agar file lolos batas unggah dengan teks tetap jernih terbaca.
  </p>

  <h3>Cara Mengecilkan Ukuran File PDF Online</h3>
  <div class="tool-seo-grid">
    <div class="tool-seo-step">
      <strong>1. Pilih Dokumen PDF Besar</strong>
      <span>Unggah file PDF yang ukurannya melebihi batas maksimal unggah ke kotak seleksi di bagian atas halaman ini.</span>
    </div>
    <div class="tool-seo-step">
      <strong>2. Optimasi Struktur & Aset</strong>
      <span>Mesin kompresi memangkas metadata berlebih dan menyeimbangkan kepadatan objek gambar agar ukuran megabyte turun signifikan.</span>
    </div>
    <div class="tool-seo-step">
      <strong>3. Unduh PDF Versi Ringan</strong>
      <span>Dapatkan file PDF baru yang jauh lebih hemat ruang penyimpanan dan siap dikirim melalui email, WhatsApp, maupun formulir web.</span>
    </div>
  </div>

  <h3>Tips Mendapatkan Hasil Kompresi PDF Terbaik</h3>
  <ul class="tool-seo-bullets">
    <li><strong>Ideal untuk Dokumen Hasil Scan:</strong> Dokumen yang berisi pindaian KTP, ijazah, kartu keluarga, atau proposal bergambar biasanya mengalami pengurangan ukuran file paling signifikan.</li>
    <li><strong>Teks Tetap Tajam untuk Dicetak:</strong> Algoritma menjaga keterbacaan huruf kecil, tanda tangan, dan stempel resmi sehingga tetap layak untuk verifikasi administrasi.</li>
    <li><strong>Cepat Diunggah di Koneksi Seluler:</strong> Ukuran file yang ramping mempercepat proses unggah saat Anda menggunakan jaringan data seluler.</li>
  </ul>

  <div class="tool-mini-faq">
    <h3>Pertanyaan Umum Seputar Kompres PDF</h3>
    <details open>
      <summary>Apakah kompresi PDF akan membuat tulisan menjadi buram?</summary>
      <p>Tidak. Optimasi difokuskan pada pembersihan data redundan dan penyeimbangan rasio gambar sehingga elemen teks tetap jelas dibaca di layar maupun saat dicetak.</p>
    </details>
  </div>
</article>`,

  "tools/jpg-ke-pdf.html": `
<article class="tool-seo-wide">
  <span class="seo-tag">Konversi Gambar ke Dokumen</span>
  <h2>Ubah Foto JPG & PNG Menjadi Dokumen PDF Rapi Siap Kirim dan Cetak</h2>
  <p>
    Memotret dokumen fisik, kuitansi belanja, catatan kuliah, atau kartu identitas menggunakan kamera HP sering kali menghasilkan banyak file gambar JPG terpisah. Fitur <strong>JPG ke PDF di JagoPDF Studio</strong> menyatukan satu atau beberapa foto gambar Anda ke dalam format dokumen <strong>PDF standar</strong> yang rapi, seragam, dan mudah dibuka di perangkat apa pun.
  </p>

  <h3>Cara Mengubah Foto JPG ke Format PDF</h3>
  <div class="tool-seo-grid">
    <div class="tool-seo-step">
      <strong>1. Pilih Foto JPG atau PNG</strong>
      <span>Unggah satu foto atau beberapa gambar sekaligus dari galeri ponsel maupun folder komputer Anda.</span>
    </div>
    <div class="tool-seo-step">
      <strong>2. Penyesuaian Margin & Orientasi</strong>
      <span>Setiap gambar otomatis disesuaikan proporsinya ke dalam lembaran halaman PDF agar tampil simetris dan tidak terpotong.</span>
    </div>
    <div class="tool-seo-step">
      <strong>3. Unduh Dokumen PDF Siap Pakai</strong>
      <span>Klik Proses Sekarang dan unduh berkas PDF yang siap dilampirkan ke email atau dicetak.</span>
    </div>
  </div>

  <h3>Mengapa Mengubah Gambar ke PDF Lebih Disarankan?</h3>
  <ul class="tool-seo-bullets">
    <li><strong>Format Resmi yang Diterima Semua Instansi:</strong> Hampir seluruh portal pendaftaran online mewajibkan unggahan berkas dalam format PDF dibanding format foto mentah.</li>
    <li><strong>Menyatukan Banyak Foto dalam Satu File:</strong> Foto halaman depan dan belakang dokumen dapat digabung menjadi satu berkas PDF berurutan sehingga tidak tercecer.</li>
    <li><strong>Tampilan Konsisten Saat Dicetak:</strong> Ukuran halaman PDF memastikan hasil cetak di kertas A4 tetap proporsional.</li>
  </ul>
</article>`,

  "tools/pdf-ke-jpg.html": `
<article class="tool-seo-wide">
  <span class="seo-tag">Ekstraksi Gambar Berkualitas Tinggi</span>
  <h2>Konversi Halaman PDF Menjadi Gambar JPG Tajam untuk Presentasi & Media Sosial</h2>
  <p>
    Saat Anda ingin menyisipkan halaman brosur PDF ke dalam slide presentasi, membagikannya sebagai pratinjau cepat di grup WhatsApp, atau mengunggah infografis laporan ke media sosial, format gambar jauh lebih praktis diakses. Alat <strong>PDF ke JPG di JagoPDF Studio</strong> merender setiap halaman dokumen PDF menjadi file gambar <strong>JPG beresolusi tinggi</strong> dengan warna akurat.
  </p>

  <h3>Cara Mengubah Halaman PDF Menjadi Foto JPG</h3>
  <div class="tool-seo-grid">
    <div class="tool-seo-step">
      <strong>1. Unggah File PDF Anda</strong>
      <span>Pilih dokumen PDF yang ingin Anda konversi halamannya menjadi gambar JPG dari perangkat Anda.</span>
    </div>
    <div class="tool-seo-step">
      <strong>2. Rendering Resolusi Tinggi</strong>
      <span>Sistem merender grafik, ilustrasi, dan tipografi setiap halaman menjadi gambar raster yang jernih dan detail.</span>
    </div>
    <div class="tool-seo-step">
      <strong>3. Pratinjau & Simpan Gambar JPG</strong>
      <span>Lihat hasil tiap halaman dan unduh gambar JPG langsung ke galeri atau folder komputer Anda.</span>
    </div>
  </div>

  <h3>Kegunaan Konversi PDF ke JPG</h3>
  <ul class="tool-seo-bullets">
    <li><strong>Mudah Dibagikan di Aplikasi Chat:</strong> Penerima pesan dapat langsung melihat isi halaman sebagai gambar tanpa perlu membuka aplikasi pembaca PDF terpisah.</li>
    <li><strong>Siap Disisipkan ke Desain & Presentasi:</strong> Memudahkan memasukkan cuplikan grafik atau halaman sertifikat ke PowerPoint, Canva, maupun dokumen lainnya.</li>
  </ul>
</article>`,

  "en/tools/pdf-to-word.html": `
<article class="tool-seo-wide">
  <span class="seo-tag">Conversion Guide & Technology</span>
  <h2>Convert PDF Documents to Editable Microsoft Word (.DOCX) with Intact Tables & Layouts</h2>
  <p>
    PDF files are built to lock visual formatting across devices, which makes editing paragraphs, updating financial tables, or revising official letters frustrating without the source file. With the <strong>PDF to Word converter on JagoPDF Studio</strong>, you can transform static PDFs into fully editable <strong>Microsoft Word (.docx)</strong> documents in seconds without retyping a single line.
  </p>

  <h3>How to Convert PDF to Word Online</h3>
  <div class="tool-seo-grid">
    <div class="tool-seo-step">
      <strong>1. Upload Your PDF File</strong>
      <span>Click Select File or drag and drop your PDF document directly from your laptop or phone into the upload zone above.</span>
    </div>
    <div class="tool-seo-step">
      <strong>2. Smart Layout Reconstruction</strong>
      <span>Click Process Now. Our engine maps columns, table borders, margins, and typography accurately into Word format.</span>
    </div>
    <div class="tool-seo-step">
      <strong>3. Preview & Download .DOCX</strong>
      <span>Review the visual page preview and download a clean, watermark-free Microsoft Word (.docx) file ready for editing.</span>
    </div>
  </div>

  <h3>Why Convert PDF to Word with JagoPDF Studio?</h3>
  <ul class="tool-seo-bullets">
    <li><strong>Preserves Complex Tables & Multi-Column Formatting:</strong> Cell borders, text alignments, and structured headers remain organized for effortless editing in Microsoft Word, Google Docs, or LibreOffice.</li>
    <li><strong>Zero Heavy Software Required:</strong> Everything works directly inside modern browsers like Chrome, Edge, and Safari on desktop and mobile devices.</li>
    <li><strong>Privacy-First Document Handling:</strong> File transfers are encrypted via HTTPS, and JagoPDF never stores permanent copies of your private documents.</li>
    <li><strong>Watermark-Free Professional Output:</strong> Your exported .docx file contains zero promotional branding, making it ready for business contracts, academic papers, and resumes.</li>
  </ul>

  <div class="tool-mini-faq">
    <h3>Frequently Asked Questions — PDF to Word</h3>
    <details open>
      <summary>Can I open the converted .docx file in Google Docs or older Word versions?</summary>
      <p>Yes. Documents are generated in standard OpenXML (.docx) format, fully compatible with Microsoft Word, Google Docs, WPS Office, and LibreOffice Writer.</p>
    </details>
    <details>
      <summary>Are watermarks added to the converted Word document?</summary>
      <p>No. Every downloaded document is completely clean and free from watermarks.</p>
    </details>
  </div>
</article>`,

  "en/tools/merge-pdf.html": `
<article class="tool-seo-wide">
  <span class="seo-tag">Unified Document Management</span>
  <h2>Merge Multiple PDF Files into One Clean, Ordered Document in Seconds</h2>
  <p>
    Sending separate PDF attachments over email or job application portals often leads to clutter and overlooked files. With <strong>Merge PDF on JagoPDF Studio</strong>, you can combine multiple documents—such as cover letters, resumes, academic transcripts, and certificates—into a single cohesive PDF file.
  </p>

  <h3>How to Combine PDF Files Online</h3>
  <div class="tool-seo-grid">
    <div class="tool-seo-step">
      <strong>1. Select Multiple PDFs</strong>
      <span>Choose two or more PDF files from your device or add extra files to your queue before merging.</span>
    </div>
    <div class="tool-seo-step">
      <strong>2. Confirm File Sequence</strong>
      <span>Verify the order of your uploaded files from cover page to final appendix.</span>
    </div>
    <div class="tool-seo-step">
      <strong>3. Merge & Download Instantly</strong>
      <span>Click Process Now to combine all pages while keeping original text and vector sharpness intact.</span>
    </div>
  </div>

  <h3>Key Benefits of JagoPDF Merge</h3>
  <ul class="tool-seo-bullets">
    <li><strong>Lossless Page Quality:</strong> Original fonts, vector graphics, and page resolutions are preserved without blurring.</li>
    <li><strong>Ideal for Portfolios & Reports:</strong> Streamline monthly business reports, invoices, legal packets, and scholarship submissions.</li>
  </ul>
</article>`,

  "en/tools/split-pdf.html": `
<article class="tool-seo-wide">
  <span class="seo-tag">Precision Page Extraction</span>
  <h2>Split PDF Pages or Extract Essential Chapters into Standalone Files</h2>
  <p>
    When you only need two signature pages or a single chapter from a 200-page report, sending the entire file wastes bandwidth and exposes unnecessary information. <strong>Split PDF on JagoPDF Studio</strong> lets you extract specific pages into a lightweight, standalone PDF document.
  </p>

  <h3>How to Split a PDF File</h3>
  <div class="tool-seo-grid">
    <div class="tool-seo-step">
      <strong>1. Upload Source PDF</strong>
      <span>Select the multi-page PDF document from your computer or smartphone.</span>
    </div>
    <div class="tool-seo-step">
      <strong>2. Preview & Select Pages</strong>
      <span>Inspect page previews and choose the exact pages you want to extract.</span>
    </div>
    <div class="tool-seo-step">
      <strong>3. Download Extracted PDF</strong>
      <span>Save your new PDF containing only the selected pages while leaving your original file untouched.</span>
    </div>
  </div>
</article>`,

  "en/tools/compress-pdf.html": `
<article class="tool-seo-wide">
  <span class="seo-tag">File Size Optimization</span>
  <h2>Compress PDF File Weight While Keeping Text Crisp and Submission-Ready</h2>
  <p>
    Online job portals, university admission forms, government gateways, and email servers frequently enforce strict <strong>1 MB to 5 MB</strong> upload limits. When scanned PDFs exceed those caps, <strong>Compress PDF on JagoPDF Studio</strong> optimizes internal object streams and image density so your file passes upload checks without sacrificing text legibility.
  </p>

  <h3>How to Reduce PDF File Size Online</h3>
  <div class="tool-seo-grid">
    <div class="tool-seo-step">
      <strong>1. Upload Heavy PDF</strong>
      <span>Select or drag your oversized PDF document into the dropzone above.</span>
    </div>
    <div class="tool-seo-step">
      <strong>2. Smart Structure Optimization</strong>
      <span>Our optimizer strips redundant metadata and balances embedded image compression for maximum size reduction.</span>
    </div>
    <div class="tool-seo-step">
      <strong>3. Download Lightweight PDF</strong>
      <span>Get a streamlined PDF ready for instant email delivery, mobile sharing, or portal uploads.</span>
    </div>
  </div>

  <h3>Why Optimize PDF Files Before Sending?</h3>
  <ul class="tool-seo-bullets">
    <li><strong>Pass Strict Portal Upload Caps:</strong> Avoid frustrating upload rejections on HR portals, visa applications, and academic submission systems.</li>
    <li><strong>Crisp Text & Signatures:</strong> Optimized compression preserves sharp typography, official stamps, and handwritten signatures for verification.</li>
    <li><strong>Faster Mobile Uploads:</strong> Smaller megabyte footprints upload significantly faster over cellular connections.</li>
  </ul>

  <div class="tool-mini-faq">
    <h3>Frequently Asked Questions — Compress PDF</h3>
    <details open>
      <summary>Will compressing my PDF make the text blurry?</summary>
      <p>No. Optimization targets redundant metadata and heavy raster image overhead while keeping vector text crisp and easy to read on screen or in print.</p>
    </details>
  </div>
</article>`,

  "en/tools/jpg-to-pdf.html": `
<article class="tool-seo-wide">
  <span class="seo-tag">Image to Document Conversion</span>
  <h2>Convert JPG & PNG Photos into Clean, Print-Ready PDF Documents</h2>
  <p>
    Capturing receipts, signed forms, or whiteboard notes on a smartphone creates scattered image files. <strong>JPG to PDF on JagoPDF Studio</strong> organizes one or multiple photos into a standardized, multi-page PDF document that opens consistently on every device.
  </p>

  <h3>How to Turn JPG Images into a PDF</h3>
  <div class="tool-seo-grid">
    <div class="tool-seo-step">
      <strong>1. Select JPG or PNG Files</strong>
      <span>Upload one photo or batch-select multiple images from your phone gallery or desktop folder.</span>
    </div>
    <div class="tool-seo-step">
      <strong>2. Automatic Page Alignment</strong>
      <span>Each image is scaled proportionally onto clean PDF sheets without cropping important edges.</span>
    </div>
    <div class="tool-seo-step">
      <strong>3. Download Ready-to-Send PDF</strong>
      <span>Click Process Now and download a single PDF ready for printing or formal submission.</span>
    </div>
  </div>
</article>`,

  "en/tools/pdf-to-jpg.html": `
<article class="tool-seo-wide">
  <span class="seo-tag">High-Resolution Image Extraction</span>
  <h2>Convert PDF Pages into Sharp JPG Images for Slides & Instant Sharing</h2>
  <p>
    When you want to embed a PDF brochure page into a presentation slide or share a quick visual preview over messaging apps, standard image files are far easier to view. <strong>PDF to JPG on JagoPDF Studio</strong> renders every PDF page into crisp, high-resolution <strong>JPG images</strong>.
  </p>

  <h3>How to Convert PDF Pages to JPG</h3>
  <div class="tool-seo-grid">
    <div class="tool-seo-step">
      <strong>1. Upload Your PDF</strong>
      <span>Select the PDF document you wish to convert into image files.</span>
    </div>
    <div class="tool-seo-step">
      <strong>2. High-DPI Page Rendering</strong>
      <span>Each page is rendered cleanly with accurate colors, charts, and sharp typography.</span>
    </div>
    <div class="tool-seo-step">
      <strong>3. Save JPG Images</strong>
      <span>Preview your rendered pages and download the JPG files directly to your device.</span>
    </div>
  </div>
</article>`
};

// 3. Ganti blok artikel SEO lama di ke-12 halaman tool dengan artikel baru yang lebih lebar & mendalam
let updatedCount = 0;
Object.entries(seoArticles).forEach(([filePath, newArticleHTML]) => {
  if (!fs.existsSync(filePath)) return;
  let html = fs.readFileSync(filePath, 'utf8');

  // Ganti elemen <article ...>...</article> atau <section class="seo-article"...>...</section> di bawah area tool
  if (/<article[\s\S]*?<\/article>/.test(html)) {
    html = html.replace(/<article[\s\S]*?<\/article>/, newArticleHTML.trim());
  } else if (/<section class="seo-[^"]*"[\s\S]*?<\/section>/.test(html)) {
    html = html.replace(/<section class="seo-[^"]*"[\s\S]*?<\/section>/, newArticleHTML.trim());
  } else {
    html = html.replace('</main>', newArticleHTML.trim() + '\n</main>');
  }

  fs.writeFileSync(filePath, html);
  updatedCount++;
});

console.log(\`✅ Berhasil memperlebar & memperkaya artikel SEO AdSense-ready di \${updatedCount} halaman alat!\`);
