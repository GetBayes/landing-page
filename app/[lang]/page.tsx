import { getDictionary, hasLocale, type Locale } from "./dictionaries";
import { notFound } from "next/navigation";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import HowItWorks from "./components/HowItWorks";
import SpeedQuality from "./components/SpeedQuality";
import Explore from "./components/Explore";
import Services from "./components/Services";
import FAQ from "./components/FAQ";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { buildOfferingSchemas } from "./layout";


const baseUrl = "https://getbayes.me";

export default async function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  // Homepage-level schemas (moved out of the layout so sub-pages can emit
  // their own FAQPage/BreadcrumbList without duplicates). Built from our own
  // dictionary strings only — safe to serialize.
  const offeringSchemas = buildOfferingSchemas(lang, dict);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: dict.faq.items.map(
      (item: { question: string; answer: string }) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })
    ),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: baseUrl + "/" + lang,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {offeringSchemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <Navbar lang={lang as Locale} nav={dict.nav} onHomepage />
      <main id="main-content">
        <Hero
          lang={lang as Locale}
          hero={dict.hero}
          heroPreview={dict.heroPreview}
          trustBar={dict.trustBar}
        />
        <HowItWorks howItWorks={dict.howItWorks} />
        <Services lang={lang as Locale} services={dict.services} />
        <Explore lang={lang as Locale} explore={dict.explore} />
        <SpeedQuality lang={lang as Locale} speedQuality={dict.speedQuality} />
        <Testimonials testimonials={dict.testimonials} />
        <FAQ faq={dict.faq} />
        <Contact contact={dict.contact} />
      </main>
      <Footer lang={lang as Locale} nav={dict.nav} footer={dict.footer} onHomepage />
    </>
  );
}
