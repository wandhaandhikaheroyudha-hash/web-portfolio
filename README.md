# Portfolio — Yudha DK

Portfolio website (React + Vite + Tailwind v4) hasil implementasi design Figma **"Template Web Portfolio"** (`JRySFsK6fRoyfUNU9RVMDt`), lalu diadaptasi jadi portfolio frontend developer.

## Stack

- **React 19** + **Vite 8**
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- Font: **Oswald** (display) + **Poppins** (body)
- Tanpa library animasi eksternal — semua motion pakai CSS + `IntersectionObserver`

## Menjalankan

```bash
pnpm install
pnpm dev        # http://localhost:5173
pnpm run build
pnpm run preview
pnpm run lint
```

## Cara ganti konten (paling penting)

Hampir semua teks ada di **satu file**: `src/data/site.js`

| Yang mau diganti | Di `src/data/site.js` |
|---|---|
| Nama, role, email, no. HP, lokasi | `profile` |
| Foto profil | `profile.photo` → ganti file `src/assets/images/profile-photo.jpg` |
| File CV | `profile.cv` → ganti file `public/cv.pdf` |
| Sosmed (Instagram / LinkedIn / GitHub) | `socials` (isi URL asli kamu) |
| Bio & statistik about | `about` |
| Daftar layanan 01–06 | `services.items` |
| Tech stack + level bar | `techStack` |
| 4 project + isi detail modal | `projects` |
| Link footer & copyright | `footer` |

### Ganti foto profil

1. Timpa `src/assets/images/profile-photo.jpg` dengan fotomu (rasio **3:4**, mis. 900×1200).
2. Kalau nama file beda, sesuaikan import di baris atas `src/data/site.js`.

### Ganti CV

1. Timpa `public/cv.pdf` dengan CV asli.
2. Nama file unduhan diatur di `profile.cvFileName`.
3. Placeholder `cv.pdf` bisa dibuat ulang dengan `node scripts/make-cv.mjs`.

### Ganti screenshot project

Timpa 4 file di `src/assets/images/`:
`project-parmafood.jpg`, `project-sirps.jpg`, `project-chatbotai.jpg`, `project-petergraph.jpg` (rasio ±463:398).

## Skala tampilan (kalau terasa terlalu besar / "ke-zoom")

Layout digambar di kanvas **1600px**. Supaya proporsinya tetap sama di layar mana pun
(tidak "ke-zoom" di laptop), semua ukuran desktop memakai `rem` dan root `font-size`
diskalakan otomatis di `src/index.css`:

```css
:root {
  --design-width: 1600;  /* kecilkan angka ini = halaman lebih besar */
  --ui-min: 13px;        /* batas terkecil agar teks tidak mungil */
}
```

- Layar ≥1600px → 1:1 dengan desain.
- Laptop 1350px → seluruh halaman otomatis ±84% (proporsi sama, tidak ada yang terpotong).
- Mobile (<768px) tidak terpengaruh, tetap desain mobile.

Jadi kalau masih ingin lebih kecil/lapang, cukup ubah `--design-width` (mis. `1700`),
tidak perlu menyentuh komponen. Kalau terasa aneh, pastikan zoom browser di **100%** (Ctrl+0).

## Struktur

```
src/
  data/site.js        # SEMUA konten: profil, services, stack, projects, footer
  components/
    Hero.jsx          # hero navy, foto profil, download CV, socials, marquee
    About.jsx         # bio + band navy + polaroid + statistik
    Services.jsx      # 6 layanan (pill 01–06)
    TechStack.jsx     # tools & tech stack + progress bar + CTA
    Projects.jsx      # 4 project card → modal detail (?project=id)
    Footer.jsx        # socials, sections, kontak, copyright
    Reveal.jsx        # wrapper scroll-reveal (IntersectionObserver)
    Icons.jsx         # inline SVG icons
  hooks/useInView.js  # trigger animasi progress bar
  index.css           # design token + keyframes + reveal utilities
public/cv.pdf         # file CV (placeholder)
```

## Interaksi & animasi

- Scroll reveal bertingkat (`Reveal.jsx`, delay per item)
- Marquee tech strip di bawah hero
- Hero: fade-up headline, portrait fade-in, floating badge, hover zoom
- Progress bar tech stack yang mengisi saat masuk viewport
- Project card: lift + zoom cover + arrow rotate, modal pop-in
- Hover micro-interaction di pill layanan, chip, social icon, link (underline sweep)
- Semua animasi dimatikan otomatis kalau user pakai `prefers-reduced-motion`

## Detail project

Klik kartu project → modal detail berisi role, stack, ringkasan, 3 metrik, dan daftar fitur.
Bisa dibuka langsung lewat URL: `/?project=parmafood`, `?project=sirps`, `?project=chatbotai`, `?project=petergraph`.
Tutup dengan tombol ×, klik backdrop, atau tombol `Esc`.

## Design token

| Token | Nilai |
|---|---|
| `--color-brand-red` | `#2B4360` |
| `--color-brand-red-deep` | `#1C2C40` |
| `--color-brand-red-soft` | `#AFC4DC` |
| `--color-brand-gray` | `#56606F` |
| `--font-display` | Oswald |
| `--font-body` | Poppins |

> Catatan: nama token sengaja tetap `brand-red*` (warisan palet lama) agar class
> `bg-brand-red` / `text-brand-red` di komponen tetap jalan — palet visualnya kini **navy**.

Spek layout lengkap ada di `DESIGN-SPEC.md`.
