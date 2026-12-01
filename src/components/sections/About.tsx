import { Reveal } from "@/components/motion/Reveal";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutContent } from "@/config/content";

/** "Sobre a Tchin": história, missão, visão e valores. */
export function About() {
  const c = aboutContent;

  return (
    <Section id="sobre" labelledBy="sobre-title">
      <Container>
        <Reveal>
          <SectionHeading
            id="sobre-title"
            index="08"
            eyebrow={c.eyebrow}
            title={c.title}
            className="max-w-3xl"
          />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <Reveal className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            {c.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
            <p className="border-l-2 border-moss pl-5 font-display text-xl leading-snug font-medium text-fg sm:text-2xl">
              {c.closing}
            </p>
          </Reveal>

          <div className="grid gap-4 self-start">
            <Reveal>
              <Card className="theme-dark border-transparent p-7 sm:p-8">
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-accent-soft">
                  {c.mission.title}
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-fg">{c.mission.text}</p>
              </Card>
            </Reveal>
            <Reveal delay={0.06}>
              <Card className="p-7 sm:p-8">
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-accent-soft">
                  {c.vision.title}
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-fg">{c.vision.text}</p>
              </Card>
            </Reveal>
            <Reveal delay={0.12}>
              <Card className="bg-surface-2 p-7 sm:p-8">
                <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-accent-soft">
                  {c.values.title}
                </h3>
                <ul className="mt-4 divide-y divide-line">
                  {c.values.items.map((item, i) => (
                    <li key={item} className="flex items-baseline gap-4 py-2.5 text-fg">
                      <span className="font-mono text-xs text-subtle">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
