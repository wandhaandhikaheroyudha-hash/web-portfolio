# Design Spec — "Template Web Portfolio" (Figma: JRySFsK6fRoyfUNU9RVMDt)

Source of truth: Figma file `Template Web Portfolio`, frame utama `1:2` (MacBook Pro 14", 1512px wide, total tinggi ~8870px).

## Design Tokens

### Colors
| Token | Hex | Usage |
|---|---|---|
| `navy-primary` | `#2B4360` | Hero bg, service pill bg (50% opacity di services), aksen, hover fill |
| `navy-deep` | `#1C2C40` | Projects section bg, about navy band, subtitle work process |
| `navy-soft` | `#AFC4DC` | Aksen terang di atas latar gelap/mid: angka 01–06 di section abu, spark icon, nilai metrik & bullet modal project |
| `gray-dark` | `#56606F` | Services section bg, testimonials section bg |
| `white` | `#FFFFFF` | Text on dark, section bg (about/process/footer) |
| `black` | `#000000` | Footer text, project card bg |
| `border-gray` | `#555555` | Testimonial card border (1px) |

### Typography
- **Oswald** (Google Fonts) — semua heading & display. Weights: 300, 400, 500, 700.
  - Hero name: 700, 200px (clamp di web), line-height ~1.48 relative, uppercase, white
  - Section heading (SERVICES / ABOUT ME / PROJECTS / TESTIMONIALS / WORK PROCESS): 700, 64px
  - Service pill label: 400, 64px
  - Service number: 700, 128px, warna `#AFC4DC`
  - Body hero/process: 300–400, 24–40px
- **Poppins** — body & testimoni. Weights: 400, 600, 800.
  - Testimoni: 400, 20px / lh 30px
  - Project desc: 400, 24px / lh 36px
  - Footer links: 400, 24px

### Radius
- Service pill: 50px
- Testimonial card: 25px
- Project image: 25px; project card outer: 50px
- Process pill: 50px (border 4px gradient black→navy)

## Section Layout (urutan vertikal)

1. **Hero** (`#2B4360`, tinggi ~982px)
   - Nav kanan atas: WORK · SERVICES · RESUME (Oswald 400 40px, white)
   - Kiri: "Welcome To My Portfolio" (Oswald 400 40px), lalu "EISHAL" + "IQBAL" (Oswald 700 200px, dua baris, white) dengan icon star/badge di antara
   - Karakter 3D (`character-full.png`) di tengah, tinggi ~950px
   - Kiri bawah: "EXPLORE MORE →" dengan arrow icon
   - Kanan bawah: "Follow me" (Oswald 400 48px) + 4 social icon (instagram, linkedin, behance, tiktok) berwarna hitam
   - "Just scroll down" (Oswald 24px) dekat kanan tengah dengan garis lengkung
   - Corner bracket putih di 4 sudut (frame seperti kamera viewfinder)

2. **About Me** (bg putih ~1013px)
   - Heading "ABOUT ME" (Oswald 700 64px, black) kiri
   - Kanan: "Want to know / about me ?" (Oswald 400 48px, black)
   - Band navy `#1C2C40` di bagian bawah (~645px) dengan teks bio putih (Oswald 400 40px, 3 paragraf dipisah baris), karakter 3D di kanan overlapping band
   - Teks bio: "I'm a UI/UX designer with 1.5+ years of experience..." (lihat copy di bawah)

3. **Services** (bg `#56606F`, ~1979px)
   - Heading "SERVICES" (Oswald 700 64px, white)
   - 6 service pill (bg `#2B4360` 50% opacity, radius 50px, 531×169px), nomor Oswald 700 128px `#AFC4DC`, label Oswald 400 64px white
   - Layout zigzag: 01 UX STRATEGY (kanan), 02 WIREFRAMING (kanan), 03 UI DESIGN (kanan), 04 WORDPRESS (kiri), 05 DEVELOPMENT (kiri), 06 PROTOTYPE (kiri)
   - Teks deskripsi kiri (Oswald 400 48px white, 2 paragraf)
   - Karakter 3D kanan bawah + teks "Just give me IDEA / I will blow you mind" (Oswald 400 48px white) + arrow lengkung putih

4. **Work Process** (bg putih, ~921px)
   - Heading "WORK PROCESS" (Oswald 700 64px, black)
   - Subtitle "My Process Is Chill, But Strategic AF" (Oswald 400 40px, `#1C2C40`)
   - 6 pill step: Discovery → UX Research → Wireframing → UI Design → Prototyping → Feedback (Oswald 24px black, border 4px gradient black→#1C2C40, radius 50, 180×90px) dipisah arrow "↗"-style icon
   - Paragraf kiri (Oswald 300 32px black)
   - Karakter 3D tengah + kanan: "If you want to hire me?" (Oswald 500 64px `#2B4360`), "Email me :" + email (Oswald 300 36px black) dengan arrow lengkung hitam

5. **Testimonials** (bg `#56606F`, ~1037px)
   - Heading "TESTIMONIALS" (Oswald 700 64px white)
   - Tagline "My design made your dev cry, in a good way. Maybe your next review?" (Oswald 400 36px white)
   - 2 kartu (1213×250px): bg white 25% opacity, border 1px `#555555`, radius 25px, backdrop blur; avatar bulat (avatar-1.png / avatar-2.png) kiri; teks Poppins 400 20px white

6. **Projects** (bg `#1C2C40`, ~2021px)
   - Heading "PROJECTS" (Oswald 700 64px white) + "websites, apps & case studies" (Oswald 400 32px)
   - Kanan atas: karakter 3D + "want to judge me? / Look at my projects, hahaha" (Oswald 400 32px white)
   - Grid 2×2 project card (550×683px): card bg hitam radius 50px, image project radius 25px (463×398px), judul Oswald 700 36px white, desc Poppins 400 24px white, arrow icon ↗ kanan bawah image
   - Divider horizontal tipis (1341×14) & vertikal (14×1533) — garis pemisah antar kartu
   - Projects: Case Study / Mairaj's Hub Website / TrackMoney App / Zystrem Portfolio (copy di bawah)

7. **Footer** (bg putih, ~935px)
   - "Eishal Iqbal" (Oswald 500 64px, black)
   - Bio Oswald 300 24px black + "Socials:" (Poppins 600 24px) + 4 icon social hitam
   - Kolom kanan: "Sections" (Poppins 600 24px) → Home, About me, Packages, Projects, Testimonials, Work process, Services (Poppins 400 24px)
   - Kolom "Contact": email + phone (Poppins 400 24px)
   - Bar bawah: "All rights are reserved © eishaliqbal2025" (Oswald 400 24px) dipisah garis

## Copy (verbatim dari Figma)

- Bio about: "I'm a UI/UX designer with 1.5+ years of experience, skilled in creating user-centered and conversion-focused digital products." / "I've successfully delivered 10+ projects, combining strategy and design to build intuitive, modern, and responsive interfaces." / "I help brands stand out by designing clean, engaging, and high-performing user experiences tailored to their goals."
- Services p1: "I craft clean, intuitive, and emotionally engaging user experiences that not only look stunning but function flawlessly"
- Services p2: "From wireframes to interactive prototypes, every element is designed to enhance usability and leave a lasting impression."
- Process body: "My work process is structured yet flexible designed to deliver high-quality results without wasting time. I begin by understanding your goals, then move through research, design, development, and final testing. Every step is backed by strategy, collaboration, and attention to detail, ensuring a smooth and impactful project journey from start to finish."
- Testimonial 1: "Working with EISHAL was a game-changer for our brand. She not only redesigned our website with a clean and modern UI/UX approach but also developed it flawlessly on WordPress. Her attention to detail, smooth communication, and ability to bring our vision to life truly set her apart. Highly recommended for anyone looking for both design and development expertise under one roof!" — Ahmed Mairaj, Founder of Mairaj's Hub
- Testimonial 2: "EISHAL'S design sense is top-notch — she understands user behavior and turns that into interfaces that are both visually stunning and highly functional. From wireframes to the final WordPress launch, she handled everything seamlessly. Her blend of creativity and technical skill is rare to find." — Umar Farooq, Founder of Zystrem
- Projects:
  - **Case Study** — "Designed the digital experience for a health-focused dairy brand. Clean UI, smooth flow, and bold visuals to make gut health feel cool, not clinical."
  - **Mairaj's Hub Website** — "Crafted a sleek, mobile-first website for a modern jewelry label. Soft tones, cinematic visuals, and a seamless buying journey built to convert."
  - **TrackMoney App** — "Designed a sleek finance app with smart insights and a UI that makes budgeting feel effortless and fun."
  - **Zystrem Portfolio** — "Design a modern digital agency portfolio website in using web design and micro-interactions (hover, scroll animations)."
- Footer contact: `XXXXXXXXX@gmail.com` / `+000000000`

## Assets (sudah ada di `src/assets/images/`)
- `character-full.png` — karakter 3D (dipakai Hero, About, Services, Work Process, Projects)
- `avatar-1.png`, `avatar-2.png` — avatar testimoni
- `project-case-study.png`, `project-mairaj-hub.png`, `project-trackmoney.png`, `project-zystrem.png` — screenshot project

## Catatan implementasi
- Konten person (nama "EISHAL IQBAL", dsb) dipertahankan sesuai desain; ini template.
- Icons social & arrow: pakai inline SVG (lucide-react boleh), tanpa dependency berat.
- Fonts: Google Fonts `Oswald` + `Poppins` via `<link>` di index.html.
- Responsive: 1512px reference, scale down wajar (clamp typography), grid jadi 1 kolom di mobile.

---

## Adaptasi portfolio (revisi terakhir)

Design Figma dipertahankan sebagai basis visual, tapi konten & section disesuaikan jadi portfolio frontend developer:

### Section final
1. **Hero** - bg `#2B4360`, nama 2 baris (Oswald 700, clamp 64-176px) + star badge, foto profil 3:4 berbingkai + floating badge `2+ years`, tombol **Download CV**, nav WORK/SERVICES/STACK, 3 social (Instagram, LinkedIn, GitHub), marquee tech strip di dasar section.
2. **About** - heading hitam + band `#1C2C40` (bio 3 paragraf), polaroid foto miring 3deg di kanan (lg+), tombol Download CV, strip 4 statistik.
3. **Services** - bg `#56606F`, 6 pill layanan `01-06` (angka 96px, pill 120px, zigzag `md:pl-[18%]` pada item ganjil), blok copy + card "Just give me the IDEA".
4. **Tools & Tech Stack** (pengganti *Work Process*) - 6 pill gradient border (React, TypeScript, Tailwind, Next.js, Flutter, Git & GitHub), 3 grup skill dengan progress bar animasi, chip "Also in the toolbox", CTA hitam berisi email.
5. **Projects** - bg `#1C2C40`, 4 kartu hitam radius 46, klik → modal detail (`?project=id`).
6. **Footer / Contact** - nama besar, bio singkat, 3 social, download CV, kolom Sections & Contact, copyright.

Testimonials dihapus.

### Yang berubah dari Figma
| Item | Sebelum | Sesudah |
|---|---|---|
| Karakter 3D | dipakai di 4 section | diganti foto profil (hero + polaroid about) |
| Work Process | 6 step proses desain | Tools & Tech Stack |
| Testimonials | 2 glass card | dihapus |
| Social | 4 (IG, LinkedIn, Behance, TikTok) | 3 (IG, LinkedIn, GitHub) |
| Projects | 4 template acak | ParmaFood, SiRPS, ChatbotAI, Petergraph + modal |

### Sistem animasi
- `.reveal` + `Reveal.jsx` (IntersectionObserver, `--reveal-delay`)
- keyframes di `index.css`: `fade-up`, `fade-in`, `float-slow`, `marquee`, `pop-in`, `spin-slow`
- progress bar pakai `useInView` + transisi width
- semua dimatikan via `@media (prefers-reduced-motion: reduce)`

### Catatan aset
- `profile-photo.jpg` (3:4) dan `public/cv.pdf` masih **placeholder** — tinggal ditimpa file asli.
- `project-*.jpg` juga placeholder cover; ganti dengan screenshot asli.

### Skala responsif (revisi terakhir)
Seluruh ukuran desktop (heading, tinggi foto, pill, padding section) dikonversi ke `rem`, dan root `font-size` diskalakan proporsional di `src/index.css`:

- `--design-width: 1600` - lebar kanvas acuan. Di >=1600px hasilnya 1:1; di laptop 1350px semua elemen otomatis ~84% (proporsi identik, tidak ada yang terpotong/terasa zoom).
- `--ui-min: 13px` - batas bawah root font-size agar teks kecil tetap terbaca.
- Mobile (<768px) tidak berubah (root tetap 16px).
- Catatan teknis: breakpoint Tailwind (`md`/`lg`) tetap memakai rem awal 16px, jadi titik pindah layout tidak ikut bergeser.
- Foto hero memakai lebar tetap + `aspect-[3/4]` (bukan tinggi tetap) supaya tidak gepeng di 768-1024px.
