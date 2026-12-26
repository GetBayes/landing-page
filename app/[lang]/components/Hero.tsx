import type { Dictionary, Locale } from "../dictionaries";
import { MessageCircle } from "lucide-react";
import HeroReport from "./HeroReport";
import { localizedPath } from "../slugs";
import { topicPath, type TopicKey } from "../../../content/slugs";

type HeroProps = {
  lang: Locale;
  hero: Dictionary["hero"];
  heroPreview: Dictionary["heroPreview"];
  trustBar: Dictionary["trustBar"];
};

export default function Hero({ lang, hero, heroPreview, trustBar }: HeroProps) {
  return (
    <section aria-label="Hero" className="bg-gradient-to-b from-background to-background-warm">
      {/* Split hero */}
      <div className="max-w-6xl mx-auto px-6 py-14 md:py-20 flex flex-col md:flex-row items-center gap-12 md:gap-16">
        {/* Left column - text */}
        <div className="flex-1 text-center md:text-left">
          <p className="text-xs font-sans uppercase tracking-[0.2em] text-foreground-muted mb-4">
            {hero.eyebrow}
          </p>
          <h1 className="text-4xl md:text-5xl font-serif font-semibold leading-tight text-foreground mb-6">
            {hero.headline}
          </h1>
          <p className="text-lg font-sans text-foreground-muted leading-relaxed mb-8 max-w-lg mx-auto md:mx-0">
            {hero.subtext}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
            <a
              href={localizedPath("info", lang)}
              className="inline-flex items-center justify-center px-8 py-3 bg-accent text-accent-foreground font-sans font-medium rounded-lg hover:opacity-90 transition-opacity"
            >
              {hero.cta}
            </a>
            <a
              href="https://wa.me/905016510674"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-[#25D366] text-white font-sans font-medium rounded-lg hover:bg-[#22c55e] transition-colors"
            >
              <MessageCircle size={18} />
              {hero.ctaWhatsapp}
            </a>
          </div>
          <a
            href={topicPath("sample-report", lang)}
            className="inline-flex items-center justify-center text-sm font-sans text-foreground-muted hover:text-foreground transition-colors mt-4 mx-auto md:mx-0"
          >
            {hero.ctaSecondary} →
          </a>
        </div>

        {/* Right column - excerpt from the public sample report */}
        <HeroReport preview={heroPreview} />
      </div>

      {/* Track record, then what ships with every delivery */}
      <div className="border-t border-border">
        <div className="max-w-6xl mx-auto px-6 py-10">
          <dl className="flex flex-col sm:flex-row gap-x-16 gap-y-6 mb-10">
            {trustBar.figures.map((figure) => (
              <div key={figure.value} className="flex items-center gap-4">
                <dt className="order-2 text-sm font-sans text-foreground-muted max-w-[15rem]">
                  {"topic" in figure && figure.topic ? (
                    <a
                      href={topicPath(figure.topic as TopicKey, lang)}
                      className="underline underline-offset-4 decoration-border-dark hover:decoration-foreground transition-colors"
                    >
                      {figure.label}
                    </a>
                  ) : (
                    figure.label
                  )}
                </dt>
                <dd className="text-4xl font-serif font-semibold text-foreground whitespace-nowrap">{figure.value}</dd>
              </div>
            ))}
          </dl>
          <h2 className="text-base font-sans font-semibold text-foreground mb-6">
            {trustBar.heading}
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-6 list-none">
            {trustBar.items.map((item) => (
              <li key={item.title}>
                <p className="text-lg font-serif font-semibold text-foreground">{item.title}</p>
                <p className="text-sm font-sans text-foreground-muted mt-1">{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
