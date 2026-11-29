import { ArrowRight, MapPin } from "lucide-react";
import { LogoMark } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { heroContent } from "@/config/content";
import { QUOTE_ANCHOR } from "@/config/site";

/** Rótulos flutuantes ao redor do símbolo no painel do Hero. */
const TAGS = [
  { label: "E-commerce", className: "top-6 left-6 sm:top-8 sm:left-8" },
  { label: "Branding", className: "top-6 right-6 sm:top-8 sm:right-8" },
  { label: "Redes sociais", className: "bottom-6 left-6 sm:bottom-8 sm:left-8" },
  { label: "Sites", className: "bottom-6 right-6 sm:bottom-8 sm:right-8" },
];

/**
 * Hero. Componente de servidor: a animação de entrada é feita em CSS para
 * não depender da hidratação nem atrasar o LCP.
 */
export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden pt-header"
    >
      {/* Fundo: grade fina dissolvida nas bordas + brilho verde suave */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="bg-blueprint mask-fade absolute inset-0 opacity-60" />
        <div className="absolute -top-48 -right-40 h-[560px] w-[760px] max-w-[160vw] rounded-full bg-[radial-gradient(closest-side,rgb(39_67_35/0.14),transparent)]" />
      </div>

      <Container className="grid items-center gap-12 py-14 sm:py-20 lg:min-h-[min(820px,calc(100svh-var(--spacing-header)))] lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:py-20">
        <div>
          <p
            className="hero-in mb-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-xs uppercase tracking-[0.14em] text-muted"
            style={{ animationDelay: "0ms" }}
          >
            <span aria-hidden className="size-1.5 rounded-full bg-moss" />
            {heroContent.eyebrow}
          </p>

          <h1 id="hero-title" className="hero-in-rise text-mega font-bold text-fg">
            {heroContent.title}
          </h1>

          <p
            className="hero-in mt-7 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            style={{ animationDelay: "120ms" }}
          >
            {heroContent.subtitle}
          </p>

          <div
            className="hero-in mt-9 flex flex-col gap-3 sm:flex-row"
            style={{ animationDelay: "200ms" }}
          >
            <ButtonLink href={`#${QUOTE_ANCHOR}`} size="lg">
              {heroContent.primaryCta}
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform duration-200 group-hover/btn:translate-x-0.5"
              />
            </ButtonLink>
            <ButtonLink href="#solucoes" variant="secondary" size="lg">
              {heroContent.secondaryCta}
            </ButtonLink>
          </div>

          <p
            className="hero-in mt-8 flex items-center gap-2 text-sm text-subtle"
            style={{ animationDelay: "280ms" }}
          >
            <MapPin aria-hidden className="size-4 text-accent-soft" />
            {heroContent.support}
          </p>
        </div>

        {/* Painel da marca: símbolo sendo desenhado sobre o verde */}
        <div
          aria-hidden
          className="hero-in theme-dark relative mx-auto aspect-[1/1] w-full max-w-[520px] overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-40px_rgb(26_52_23/0.6)] lg:max-w-none"
          style={{ animationDelay: "160ms" }}
        >
          <div className="bg-blueprint absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,#000_20%,transparent_75%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgb(201_214_184/0.16),transparent_55%)]" />
          <LogoMark
            animated
            strokeWidth={16}
            className="absolute inset-[18%] h-auto w-[64%] text-cream"
          />
          {TAGS.map((tag) => (
            <span
              key={tag.label}
              className={`absolute rounded-full border border-line-strong bg-white/5 px-3 py-1.5 font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-muted backdrop-blur-sm ${tag.className}`}
            >
              {tag.label}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}
