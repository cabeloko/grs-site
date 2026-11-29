import { ArrowRight, Check } from "lucide-react";
import { LogoMark } from "@/components/brand/Logo";
import { Reveal } from "@/components/motion/Reveal";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ecommerceContent } from "@/config/content";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

/**
 * "Como funcionamos": apresentação do serviço de e-commerce e loja virtual,
 * em faixa verde da marca.
 */
export function Ecommerce() {
  const c = ecommerceContent;

  return (
    <Section id="loja-virtual" labelledBy="loja-virtual-title" className="theme-dark overflow-hidden">
      {/* Símbolo da marca em marca d'água */}
      <LogoMark
        strokeWidth={10}
        className="pointer-events-none absolute -right-24 -bottom-24 h-auto w-[640px] max-w-[90vw] text-cream/[0.05]"
      />

      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div>
            <Reveal>
              <SectionHeading
                id="loja-virtual-title"
                index="02"
                eyebrow={c.eyebrow}
                title={c.title}
                className="max-w-3xl"
              />
            </Reveal>

            <Reveal delay={0.05} className="mt-8 space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              {c.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </Reveal>

            <Reveal delay={0.1} className="mt-10">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-subtle">
                {c.marketplacesLabel}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {c.marketplaces.map((m) => (
                  <li
                    key={m}
                    className="rounded-full border border-line-strong px-4 py-2 text-sm font-medium text-fg"
                  >
                    {m}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <div className="rounded-card bg-cream p-7 text-ink shadow-[0_40px_80px_-40px_rgb(0_0_0/0.5)] sm:p-9 lg:sticky lg:top-28">
              <h3 className="text-2xl font-semibold">{c.solutionsTitle}</h3>
              <ul className="mt-6 divide-y divide-ink/10">
                {c.solutions.map((item) => (
                  <li key={item} className="flex items-start gap-3 py-3.5">
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-moss text-cream">
                      <Check aria-hidden className="size-3.5" strokeWidth={2.5} />
                    </span>
                    <span className="leading-snug text-charcoal">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Fechamento + CTA */}
        <Reveal className="mt-20 border-t border-line pt-12 lg:mt-24">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="text-h2 font-display font-semibold text-fg">{c.closingTitle}</p>
              <p className="mt-4 text-lg text-muted">{c.closingText}</p>
            </div>
            <ButtonLink
              href={buildWhatsAppUrl(c.whatsappMessage)}
              external
              size="lg"
              className="shrink-0"
            >
              {c.cta}
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform duration-200 group-hover/btn:translate-x-0.5"
              />
              <span className="sr-only"> (WhatsApp, abre em nova aba)</span>
            </ButtonLink>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
