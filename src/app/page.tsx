import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Differentials } from "@/components/sections/Differentials";
import { Ecommerce } from "@/components/sections/Ecommerce";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Portfolio } from "@/components/sections/Portfolio";
import { Process } from "@/components/sections/Process";
import { Solutions } from "@/components/sections/Solutions";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd } from "@/lib/seo";

/** Landing page da Tchin Digital. */
export default function Home() {
  return (
    <main id="conteudo" tabIndex={-1} className="outline-none">
      <JsonLd data={faqJsonLd()} />
      <Hero />
      <Marquee />
      <Solutions />
      <Ecommerce />
      <Differentials />
      <Portfolio />
      <Process />
      <Contact />
      <Faq />
      <About />
    </main>
  );
}
