import type { APIRoute } from "astro";

export const GET: APIRoute = () => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#FFFFFF"/>
  <line x1="72" y1="116" x2="1128" y2="116" stroke="#E4E4E7" stroke-width="1"/>
  <line x1="72" y1="514" x2="1128" y2="514" stroke="#E4E4E7" stroke-width="1"/>
  <rect x="72" y="72" width="12" height="12" fill="#DC2626"/>
  <text x="98" y="84" font-family="system-ui,sans-serif" font-size="16" font-weight="600" letter-spacing="2" fill="#09090B">GRIDHAUS FOUNDRY · BASEL</text>
  <text x="72" y="310" font-family="system-ui,sans-serif" font-size="80" font-weight="700" letter-spacing="-3" fill="#09090B">Enterprise Type Systems.</text>
  <text x="72" y="372" font-family="system-ui,sans-serif" font-size="24" fill="#52525B">Retail families, bespoke corporate typefaces, and perpetual global licensing.</text>
  <text x="72" y="562" font-family="system-ui,sans-serif" font-size="16" font-weight="500" fill="#DC2626">Release 09.4 · Perpetual EULA · 1000 UPM</text>
</svg>`;
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml; charset=utf-8" } });
};
