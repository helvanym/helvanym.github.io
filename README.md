# Helvany Mutia — Portfolio Website (`helvanym.github.io`)

Website portofolio interaktif dwibahasa (**EN | ID**) milik **Helvany Mutia** (Communication, Media & Customer Service Expert), siap di-deploy ke **GitHub Pages** maupun dijalankan secara lokal.

## Struktur File
- `index.html` — Struktur halaman utama, navbar, hero, highlights, about, capabilities, 11 project portfolio (masonry 3 kolom PC / 2 kolom HP sesuai rasio thumbnail), workflow, contact, dan modal.
- `style.css` — Styling kustom halaman utama (bersih dari CSS template cetak).
- `script.js` — Data 11 projek, fitur terjemahan penuh `EN | ID`, navigasi halaman detail projek, lightbox zoom, tombol Enter-scroll hero, dan interaksi modal.
- `assets/` — Seluruh aset gambar & ilustrasi (termasuk potongan potret transparan hero dan dokumentasi karya).

## Cara Deploy ke GitHub Pages
1. Ekstrak seluruh isi ZIP ini ke folder repositori `helvanym.github.io` (timpa file lama `index.html`, `style.css`, `script.js`, dan folder `assets/`).
2. Commit dan push ke branch `main`:
   ```bash
   git add .
   git commit -m "Fix desktop layout & responsive masonry portfolio"
   git push origin main
   ```
3. Buka `https://helvanym.github.io` (tekan `Ctrl+Shift+R` untuk membersihkan cache browser).
