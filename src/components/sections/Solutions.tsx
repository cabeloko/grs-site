import {
  ArrowUpRight,
  Info,
  Megaphone,
  Monitor,
  PenTool,
  Store,
  Target,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { solutionsContent, type Service, type ServiceIcon } from "@/config/content";
import { cn } from "@/lib/cn";

const ICONS: Record<ServiceIcon, LucideIcon> = {
  store: Store,
  target: Target,
  monitor: Monitor,
  megaphone: Megaphone,
  "pen-tool": PenTool,
};

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const Icon = ICONS[service.icon];
  const featured = index === 0;

  return (
    <Card
      interactive
      className={cn(
        "group flex h-full flex-col p-7 sm:p-8",
        featured && "theme-dark border-transparent sm:p-10",
      )}
    >
      <div className="flex items-start justify-between">
        <span
          className={cn(
            "flex size-12 items-center justify-center rounded-2xl",
            featured ? "bg-cream text-forest" : "bg-surface-3 text-accent-soft",
          )}
        >
          <Icon aria-hidden className="size-6" strokeWidth={1.7} />
        </span>
        <span className="font-mono text-sm text-subtle">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <h3
        className={cn(
          "mt-auto pt-12 font-semibold text-fg",
          featured ? "text-3xl sm:text-4xl" : "text-2xl",
        )}
      >
        {service.title}
      </h3>
      <p className={cn("mt-3 leading-relaxed text-muted", featured && "max-w-lg sm:text-lg")}>
        {service.description}
      </p>

      {service.href && (
        <a
          href={service.href}
          className="mt-6 inline-flex min-h-11 items-center gap-1.5 self-start font-medium text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-fg"
        >
          {solutionsContent.moreLabel}
          <span className="sr-only">: {service.title}</span>
          <ArrowUpRight aria-hidden className="size-4" />
        </a>
      )}
    </Card>
  );
}

export function Solutions() {
  const { services } = solutionsContent;

  return (
    <Section id="solucoes" labelledBy="solucoes-title">
      <Container>
        <Reveal>
          <SectionHeading
            id="solucoes-title"
            index="01"
            eyebrow={solutionsContent.eyebrow}
            title={solutionsContent.title}
            subtitle={solutionsContent.subtitle}
          />
        </Reveal>

        {/* Bento: o primeiro serviço (loja virtual) ganha destaque em verde */}
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {services.map((service, i) => (
            <Reveal
              as="li"
              key={service.title}
              delay={(i % 3) * 0.08}
              className={cn(i === 0 && "sm:col-span-2")}
            >
              <ServiceCard service={service} index={i} />
            </Reveal>
          ))}
        </ul>

        <p className="mt-10 flex items-start gap-3 text-sm leading-relaxed text-subtle">
          <Info aria-hidden className="mt-0.5 size-4 shrink-0" />
          {solutionsContent.scopeNote}
        </p>
      </Container>
    </Section>
  );
}
