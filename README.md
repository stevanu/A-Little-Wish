# December, 28 — A Day For You

A quiet, cinematic birthday letter for **Novita**.
Built with React 18 + Vite 5 + Tailwind CSS 3 + Framer Motion + Lucide React.

---

## 1. Jalankan di komputer sendiri

```bash
npm install
npm run dev      # buka http://localhost:5173
npm run build    # output ke folder dist/
npm run preview  # cek hasil build
```

Isi `node_modules/` tidak disertakan — jalankan `npm install` sekali, lalu siap.

---

## 2. Deploy ke Vercel

1. Upload folder project ini ke Vercel (**Add New → Project → Import**).
2. Vercel otomatis membaca `package.json`:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Klik **Deploy**.

> `vercel.json` sudah berisi rewrite SPA, jadi semua route aman.

### Alternatif: Vercel CLI

```bash
npm i -g vercel
vercel          # preview
vercel --prod   # production
```

---

## 3. Mengganti teks (semua di satu tempat)

Semua teks ada di **`src/content.js`**. Buka file itu, ubah sesuka hati, save.
Tidak perlu menyentuh komponen lain.

| Yang diubah | Lokasi di `src/content.js` |
|---|---|
| Nama & tanggal lahir | `personal` |
| Teks pembuka / hero | `opening` |
| Surat cinta | `letter` |
| Kartu "little things" | `littleThings` |
| Caption & tanggal foto | `memories` |
| Daftar doa | `wish` |
| Playlist & file lagu | `playlist` |
| Kalimat penutup | `finalLetter` |

---

## 4. Mengganti foto

Foto ada di **`public/images/`**:

```
public/images/
├── album/seandainya-kau-tahu-cover.jpg
├── memories/memory-01.jpg ... memory-12.jpg
└── moments/moment-01.jpg ... moment-36.jpg
```

Untuk memakai lebih dari 12 foto, tambahkan entri baru di `memories.items`
di `src/content.js` dan salin file fotonya (memory-13.jpg, dst).

---

## 5. Mengganti lagu

Ada 5 lagu di **`public/audio/song-1.mp3` … `song-5.mp3`**, berurutan
sebagai playlist. Ubah judul / artis / file di `playlist` pada `src/content.js`:

```js
export const playlist = [
  {
    id: 1,
    title: "Seandainya Kau Tahu",
    artist: "…",
    src: "/audio/song-1.mp3",
  },
  // ... 4 lagu lainnya
];
```

**Autoplay:** lagu pertama otomatis diputar saat halaman dibuka. Kalau browser
memblokir (kebijakan autoplay), player mencoba mode muted lalu otomatis
menyuarakan lagu pada sentuhan/klik pertama. Tombol next / prev / pilih lagu
tersedia di player.

> Jangan re-encode file mp3 — encoding ulang bisa mematikan autoplay di Chromium.

---

## 6. Struktur folder

```
.
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── vercel.json
├── public/
│   ├── audio/song-1.mp3 ... song-5.mp3
│   └── images/
│       ├── album/seandainya-kau-tahu-cover.jpg
│       ├── memories/memory-01.jpg ... memory-12.jpg
│       └── moments/moment-01.jpg ... moment-36.jpg
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── content.js          <- SEMUA TEKS ADA DI SINI
    ├── index.css
    ├── audio/
    │   └── AudioProvider.jsx
    ├── components/
    │   ├── DustField.jsx
    │   ├── GlassPanel.jsx
    │   ├── Moon.jsx
    │   ├── MusicPlayer.jsx
    │   ├── NavigationProgress.jsx
    │   ├── Petals.jsx
    │   ├── Reveal.jsx
    │   ├── SectionHeading.jsx
    │   ├── SectionLabel.jsx
    │   └── StarField.jsx
    ├── hooks/
    │   ├── useActiveSection.js
    │   └── useScrollProgress.js
    └── sections/
        ├── OpeningScene.jsx
        ├── EnvelopeLetter.jsx
        ├── LittleThings.jsx
        ├── MemoryGallery.jsx
        ├── StarMessages.jsx
        ├── BirthdayWish.jsx
        ├── MusicExperience.jsx
        ├── NextChapter.jsx
        └── FinalLetter.jsx
```

---

## 7. Catatan teknis

- **Warna:** Midnight Navy `#101827`, Deep Blue `#17243A`, Warm Ivory `#F5F0E8`,
  Muted Lavender `#B8AFC9`, Soft Silver `#D9DCE4`
- **Font:** Playfair Display (judul), Plus Jakarta Sans (isi), Caveat (tulisan tangan)
- **Animasi:** semua pakai Framer Motion, lambat & halus, dan otomatis
  dinonaktifkan kalau pengguna mengaktifkan `prefers-reduced-motion`
- **Audio:** playlist 5 lagu dengan autoplay + fallback muted, skip next/prev,
  dan pemilih lagu
- **Galeri foto:** grid 2 kolom, caption di bawah foto, lightbox
- **Responsif:** sudah diuji di 1440px dan 390px, tidak ada horizontal overflow
- **Aksesibilitas:** `alt` pada semua foto, `aria-label` pada tombol,
  fokus keyboard bisa dipakai
