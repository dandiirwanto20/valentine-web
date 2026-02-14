# 💘 Valentine Special Website

Website Valentine dengan 5 fitur seru: Love Compatibility Test, Love Story Quiz, Will You Be My Valentine?, Puzzle Foto, dan Escape Room Mini. Siap deploy ke Netlify.

## Fitur

1. **Love Compatibility Test** – Input nama, nama pasangan, tanggal jadian → Love Score dengan progress bar, confetti, dan tombol simpan/share gambar.
2. **Love Story Quiz** – Quiz pilihan ganda; di akhir dapat level: Rookie Lover, True Couple, atau Soulmate 💍.
3. **Will You Be My Valentine?** – Tombol YES/NO; tombol NO pindah dan mengecil, ada popup “Yakin nih? 🥺”; akhirnya hanya YES.
4. **Puzzle Foto Romantis** – Upload foto → dipecah 3×3 → susun lagi → “You Complete Me ❤️”.
5. **Escape Room Mini** – Tebakan Valentine (umum); kalau semua jawaban benar bisa tampil video/hadiah.

## Customize Escape Room (opsional)

Edit `app.js`, cari objek **ESCAPE_CONFIG**:

- **questions**: Pertanyaan default untuk general audience (tanggal Valentine, Cupid, simbol cinta, dll). Bisa ditambah atau diganti; **answer** bisa string atau array string (mis. `['merah', 'pink']`).
- **videoUrl**: Opsional. Isi URL embed video (mis. YouTube) untuk ditampilkan setelah pemain berhasil menjawab semua.

## Deploy ke Netlify

1. Push project ini ke GitHub (atau GitLab/Bitbucket).
2. Login ke [Netlify](https://www.netlify.com) → **Add new site** → **Import an existing project**.
3. Pilih repo ini.
4. **Build settings**:
   - **Build command**: kosongkan atau `echo 'No build'`
   - **Publish directory**: `.` (root)
5. Deploy. Situs akan live di `https://nama-site.netlify.app`.

Atau deploy manual: drag-and-drop folder project ke [Netlify Drop](https://app.netlify.com/drop).

File `netlify.toml` sudah diset untuk publish root (static site).
