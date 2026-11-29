import { marqueeItems } from "@/config/content";

/**
 * Faixa verde com os serviços rolando. Decorativa (o conteúdo está nas
 * seções), por isso fica oculta para leitores de tela.
 */
export function Marquee() {
  // Duas cópias seguidas: a animação desloca 50% e recomeça sem emenda
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <div aria-hidden className="marquee theme-dark relative overflow-hidden border-y border-forest py-5 sm:py-6">
      <div className="marquee-track flex w-max items-center">
        {items.map((item, i) => (
          <span
            key={i}
            className="flex items-center font-display text-2xl font-semibold tracking-tight whitespace-nowrap text-fg sm:text-3xl"
          >
            <span className="px-6 sm:px-8">{item}</span>
            <svg viewBox="0 0 20 20" className="size-4 text-sage" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="2" y1="18" x2="18" y2="2" />
              <line x1="2" y1="10" x2="18" y2="10" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
