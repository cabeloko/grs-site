import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { BRAND_COLORS, LOGO_LINES, LOGO_VIEWBOX } from "@/components/brand/logo-mark";
import { siteConfig } from "@/config/site";

// Imagem Open Graph gerada no build, na identidade visual da Tchin Digital
export const alt = `${siteConfig.name} — lojas virtuais, sites e marcas para todo o Brasil`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Fontes lidas no nível do módulo (padrão da documentação): assim a imagem
// é gerada no build e servida como arquivo estático
const fontsDir = join(process.cwd(), "assets/fonts");
const [display, mono] = await Promise.all([
  readFile(join(fontsDir, "SpaceGrotesk-600.ttf")),
  readFile(join(fontsDir, "JetBrainsMono-500.ttf")),
]);

export default async function OpengraphImage() {
  const { cream, forest, moss, ink } = BRAND_COLORS;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: cream,
          fontFamily: "Space Grotesk",
          color: ink,
        }}
      >
        {/* Mensagem */}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 72px", width: 720 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 30, fontWeight: 600, letterSpacing: -0.5 }}>
            tchin digital
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 66, fontWeight: 600, lineHeight: 1.02, letterSpacing: -2.5 }}>
              Seu negócio, novos mercados, infinitas possibilidades.
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 30, fontFamily: "JetBrains Mono", fontSize: 18, color: moss }}>
              <div style={{ width: 10, height: 10, borderRadius: 9999, background: moss }} />
              E-commerce · Sites · Redes sociais · Branding
            </div>
          </div>
        </div>

        {/* Painel verde com o símbolo */}
        <div style={{ display: "flex", flex: 1, margin: 28, borderRadius: 36, background: forest, alignItems: "center", justifyContent: "center" }}>
          <svg width="340" height="300" viewBox={LOGO_VIEWBOX}>
            {LOGO_LINES.map(([x1, y1, x2, y2], i) => (
              <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke={cream} strokeWidth={22} />
            ))}
          </svg>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Space Grotesk", data: display, style: "normal", weight: 600 },
        { name: "JetBrains Mono", data: mono, style: "normal", weight: 500 },
      ],
    },
  );
}
