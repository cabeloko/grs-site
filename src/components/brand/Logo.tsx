import { cn } from "@/lib/cn";
import { LOGO_LINES, LOGO_VIEWBOX } from "./logo-mark";

type LogoMarkProps = {
  className?: string;
  /** Texto alternativo. Omitir quando houver texto visível ao lado. */
  title?: string;
  /**
   * Espessura do traço em unidades do desenho (1040 de altura). Valores
   * maiores para tamanhos pequenos; ~13 reproduz a arte original em tamanho
   * grande.
   */
  strokeWidth?: number;
  /** Desenha os traços em sequência (usado no Hero). */
  animated?: boolean;
};

/** Símbolo da Tchin Digital: "TCHIN" em traços retos. Usa currentColor. */
export function LogoMark({ className, title, strokeWidth = 40, animated }: LogoMarkProps) {
  return (
    <svg
      viewBox={LOGO_VIEWBOX}
      className={cn("shrink-0 overflow-visible", className)}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
    >
      {LOGO_LINES.map(([x1, y1, x2, y2], i) => (
        <line
          key={i}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          {...(animated
            ? {
                pathLength: 1,
                className: "draw-line",
                style: { animationDelay: `${150 + i * 90}ms` },
              }
            : {})}
        />
      ))}
    </svg>
  );
}

type LogoProps = {
  className?: string;
  /** Exibe o nome "tchin digital" ao lado do símbolo. */
  withWordmark?: boolean;
};

/**
 * Logotipo completo (símbolo + nome). Para substituir a marca, troque este
 * componente e o arquivo `logo-mark.ts`.
 */
export function Logo({ className, withWordmark = true }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3 text-fg", className)}>
      <LogoMark className="h-9 w-auto" strokeWidth={44} />
      {withWordmark && (
        <span className="font-display text-[1.0625rem] leading-none font-semibold tracking-tight lowercase">
          tchin <span className="font-medium text-muted">digital</span>
        </span>
      )}
    </span>
  );
}
