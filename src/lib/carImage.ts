import type { Car, CarCategory } from "@/data/cars";

const gradients: Record<CarCategory, [string, string]> = {
  suv: ["#3b82f6", "#1e3a8a"],
  sedan: ["#0ea5e9", "#0c4a6e"],
  sport: ["#ef4444", "#7f1d1d"],
  hatchback: ["#8b5cf6", "#4c1d95"],
  mpv: ["#10b981", "#064e3b"],
  van: ["#f59e0b", "#78350f"],
  wagon: ["#6366f1", "#312e81"],
};

const carSilhouette =
  "M55 360 L120 360 C132 330 160 312 200 312 C240 312 268 330 280 360 " +
  "L520 360 C532 330 560 312 600 312 C640 312 668 330 680 360 L745 360 " +
  "L745 330 C745 318 738 308 726 305 L640 288 L560 232 C548 224 534 220 519 220 " +
  "L300 220 L210 292 L90 312 C70 315 55 332 55 352 Z";

export function carImageDataUri(car: Car): string {
  const [from, to] = gradients[car.category] ?? gradients.sedan;
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 600' preserveAspectRatio='xMidYMid slice'>
    <defs>
      <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0' stop-color='${from}'/>
        <stop offset='1' stop-color='${to}'/>
      </linearGradient>
      <radialGradient id='glow' cx='0.7' cy='0.25' r='0.8'>
        <stop offset='0' stop-color='#ffffff' stop-opacity='0.28'/>
        <stop offset='1' stop-color='#ffffff' stop-opacity='0'/>
      </radialGradient>
    </defs>
    <rect width='800' height='600' fill='url(#g)'/>
    <rect width='800' height='600' fill='url(#glow)'/>
    <circle cx='150' cy='140' r='220' fill='#ffffff' opacity='0.05'/>
    <circle cx='690' cy='500' r='180' fill='#000000' opacity='0.08'/>
    <g transform='translate(30 70) scale(1.05)'>
      <path d='${carSilhouette}' fill='#ffffff' opacity='0.92'/>
      <circle cx='200' cy='362' r='40' fill='#0f172a'/>
      <circle cx='200' cy='362' r='18' fill='#94a3b8'/>
      <circle cx='600' cy='362' r='40' fill='#0f172a'/>
      <circle cx='600' cy='362' r='18' fill='#94a3b8'/>
      <path d='M320 236 L500 236 L556 285 L300 285 Z' fill='${to}' opacity='0.5'/>
    </g>
    <text x='48' y='520' font-family='Arial, sans-serif' font-size='52' font-weight='700' fill='#ffffff'>${escapeXml(
      car.brand,
    )}</text>
    <text x='48' y='566' font-family='Arial, sans-serif' font-size='30' font-weight='400' fill='#ffffff' opacity='0.8'>${escapeXml(
      `${car.model} ${car.trim}`,
    )}</text>
  </svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

function escapeXml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
