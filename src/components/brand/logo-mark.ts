/**
 * Geometria do símbolo da Tchin Digital: a palavra "TCHIN" desenhada com
 * traços retos (vetorizada a partir da arte original da marca).
 *
 * Fonte única usada pelo componente <Logo />, pelo favicon (icon.svg), pela
 * imagem Open Graph e pelo script de geração de ícones. Para trocar o
 * símbolo, altere apenas aqui e rode `npm run icons`.
 */

/** Área útil do desenho (unidades da arte original). */
export const LOGO_VIEWBOX = "150 480 1176 1040";

/** Cada traço do símbolo: [x1, y1, x2, y2]. */
export const LOGO_LINES: ReadonlyArray<readonly [number, number, number, number]> = [
  [157, 653.5, 1319, 653.5], // barra superior (T)
  [351, 653.5, 347.5, 1392], // haste do T
  [720, 696, 184, 1095], // C: diagonal superior
  [184, 1095, 1251, 1221], // C: diagonal inferior
  [534.5, 719, 534.5, 1513], // H: haste esquerda
  [681.5, 803, 681.5, 1463], // H: haste direita
  [800, 716, 814, 1510], // I
  [906, 798, 950, 1313], // N: haste esquerda
  [910.5, 800, 1116, 1380], // N: diagonal
  [1047.5, 488, 1119.5, 1380], // N: haste direita
];

/** Espessura original do traço (na escala do viewBox). */
export const LOGO_STROKE_WIDTH = 13;

/** Cores oficiais da marca. */
export const BRAND_COLORS = {
  moss: "#274323",
  forest: "#1A3417",
  olive: "#363F34",
  charcoal: "#282F27",
  ink: "#0D100D",
  cream: "#F5F4EE",
} as const;

/** Traços do símbolo como elementos SVG <line> (string). */
export function logoLinesSvg(stroke: string, strokeWidth = LOGO_STROKE_WIDTH): string {
  return LOGO_LINES.map(
    ([x1, y1, x2, y2]) =>
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${strokeWidth}"/>`,
  ).join("");
}

/**
 * SVG completo do ícone do app (quadrado verde + símbolo em creme), em
 * string. Usado para gerar favicon e ícones PNG. O traço é engrossado para
 * continuar legível em tamanhos pequenos.
 */
export function buildAppIconSvg(size = 512): string {
  // Quadrado de 1400 unidades centrado no símbolo
  const cx = 150 + 1176 / 2;
  const cy = 480 + 1040 / 2;
  const half = 760;
  const x = cx - half;
  const y = cy - half;
  const stroke = size <= 48 ? 70 : 46;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${x} ${y} ${half * 2} ${half * 2}"><rect x="${x}" y="${y}" width="${half * 2}" height="${half * 2}" rx="320" fill="${BRAND_COLORS.forest}"/>${logoLinesSvg(BRAND_COLORS.cream, stroke)}</svg>`;
}
