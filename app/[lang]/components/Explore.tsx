import type { Dictionary, Locale } from "../dictionaries";
import { ArrowRight } from "lucide-react";
import { localizedPath } from "../slugs";
import { topicLabels, topicPath, type TopicKey } from "../../../content/slugs";
import ScrollReveal from "./ScrollReveal";

type ExploreProps = {
  lang: Locale;
  explore: Dictionary["explore"];
};

type Field = {
  key: keyof Dictionary["explore"]["fields"];
  topic: TopicKey;
  where?: TopicKey;
};

const fields: Field[] = [
  { key: "medicine", topic: "biostatistics", where: "medical-find-service" },
  { key: "dentistry", topic: "dentistry-statistics", where: "dentistry-find-service" },
  { key: "nursing", topic: "nursing-statistics", where: "nursing-find-service" },
  { key: "psychology", topic: "psychology-statistics", where: "psychology-find-service" },
  { key: "education", topic: "education-statistics" },
];

const guides: TopicKey[] = [
  "which-test",
  "sample-size",
  "normality-test",
  "reliability-analysis",
  "factor-analysis",
  "regression-interpretation",
  "ancova",
  "mediation-moderation",
  "reporting-results",
];

// The homepage collects most of the site's external links; without this
// section the field pages and guides were only reachable through the hub.
export default function Explore({ lang, explore }: ExploreProps) {
  return (
    <section id="fields" className="py-20 md:py-28 bg-background">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-14 lg:gap-20">
        <ScrollReveal>
          <p className="text-xs font-sans uppercase tracking-[0.2em] text-foreground-muted mb-3">
            {explore.eyebrow}
          </p>
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-foreground mb-4 text-balance">
            {explore.headline}
          </h2>
          <p className="text-base font-sans text-foreground-muted leading-relaxed mb-8 max-w-xl">
            {explore.subtext}
          </p>
          <ul className="border-t border-border-dark list-none">
            {fields.map(({ key, topic, where }) => (
              <li
                key={key}
                className="border-b border-border-dark py-4 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1"
              >
                <a
                  href={topicPath(topic, lang)}
                  className="text-xl font-serif font-semibold text-foreground hover:underline underline-offset-4"
                >
                  {explore.fields[key]}
                </a>
                {where && (
                  <a
                    href={topicPath(where, lang)}
                    aria-label={topicLabels[where][lang]}
                    className="text-sm font-sans text-foreground-muted hover:text-foreground hover:underline underline-offset-4"
                  >
                    {explore.whereLink}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </ScrollReveal>

        <ScrollReveal delay={100}>
          <h3 className="text-xl font-serif font-semibold text-foreground mb-5">
            {explore.guidesHeading}
          </h3>
          <ul className="space-y-3 list-none">
            {guides.map((key) => (
              <li key={key}>
                <a
                  href={topicPath(key, lang)}
                  className="text-base font-sans text-foreground-muted hover:text-foreground hover:underline underline-offset-4"
                >
                  {topicLabels[key][lang]}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={localizedPath("guides", lang)}
            className="inline-flex items-center gap-1 mt-6 text-sm font-sans font-medium text-foreground hover:opacity-70 transition-opacity"
          >
            {explore.allGuides}
            <ArrowRight size={14} aria-hidden="true" />
          </a>
        </ScrollReveal>
      </div>
    </section>
  );
}
