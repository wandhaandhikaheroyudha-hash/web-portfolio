import fs from 'node:fs'

const lines = [
  ['H', 'YUDHA — FRONTEND DEVELOPER'],
  ['', ''],
  ['S', 'PROFIL'],
  ['T', 'Frontend developer dengan pengalaman membangun antarmuka web dan mobile'],
  ['T', 'yang responsif, cepat, dan mudah dipakai.'],
  ['', ''],
  ['S', 'PROJECT'],
  ['T', 'ParmaFood  — aplikasi pemesanan makanan kantin kampus (React)'],
  ['T', 'SiRPS      — chatbot AI mobile berbasis DeepSeek untuk cakupan RPS'],
  ['T', 'ChatbotAI  — versi web dari SiRPS (Next.js)'],
  ['T', 'Petergraph — website portfolio Pesona'],
  ['', ''],
  ['S', 'TECH STACK'],
  ['T', 'HTML, CSS, JavaScript, TypeScript, React, Next.js, Flutter,'],
  ['T', 'Tailwind CSS, Git, Figma, REST API'],
  ['', ''],
  ['S', 'CATATAN'],
  ['T', 'Ini file PDF placeholder. Ganti dengan CV asli kamu di:'],
  ['T', 'public/cv.pdf'],
]

const esc = (s) => s.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')

let y = 780
const ops = []
for (const [kind, text] of lines) {
  if (!text) { y -= 14; continue }
  if (kind === 'H') ops.push(`BT /F2 22 Tf 60 ${y} Td (${esc(text)}) Tj ET`)
  else if (kind === 'S') ops.push(`BT /F2 13 Tf 60 ${y} Td (${esc(text)}) Tj ET`)
  else ops.push(`BT /F1 11 Tf 60 ${y} Td (${esc(text)}) Tj ET`)
  y -= kind === 'H' ? 34 : kind === 'S' ? 22 : 18
}
const content = ops.join('\n')

const objects = [
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>',
  `<< /Length ${content.length} >>\nstream\n${content}\nendstream`,
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>',
]

let pdf = '%PDF-1.4\n'
const offsets = []
objects.forEach((body, i) => {
  offsets.push(pdf.length)
  pdf += `${i + 1} 0 obj\n${body}\nendobj\n`
})
const xrefStart = pdf.length
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`
for (const off of offsets) pdf += `${String(off).padStart(10, '0')} 00000 n \n`
pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`

fs.mkdirSync('public', { recursive: true })
fs.writeFileSync('public/cv.pdf', pdf, 'latin1')
console.log('cv.pdf bytes:', fs.statSync('public/cv.pdf').size)
