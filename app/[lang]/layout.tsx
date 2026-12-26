import type { Metadata } from "next";
import { Source_Serif_4, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { getDictionary, hasLocale, type Locale } from "./dictionaries";
import { notFound } from "next/navigation";
import ChatWidget from "./components/ChatWidget";
import CookieConsent from "./components/CookieConsent";
import { organizationRef } from "./schema";
import "../globals.css";

const sourceSerif = Source_Serif_4({
  variable: "--font-serif",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const baseUrl = "https://getbayes.me";

export async function generateStaticParams() {
  return [{ lang: "en" }, { lang: "tr" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = await getDictionary(lang as Locale);

  const canonicalUrl = `${baseUrl}/${lang}`;
  const ogImageUrl = `${baseUrl}/og-image.png`;

  return {
    title: dict.meta.title,
    description: dict.meta.description,
    metadataBase: new URL(baseUrl),
    alternates: {
      canonical: canonicalUrl,
      languages: {
        en: `${baseUrl}/en`,
        tr: `${baseUrl}/tr`,
        "x-default": `${baseUrl}/tr`,
      },
    },
    openGraph: {
      title: dict.meta.title,
      description: dict.meta.description,
      url: canonicalUrl,
      siteName: "GetBayes",
      locale: lang === "tr" ? "tr_TR" : "en_US",
      alternateLocale: lang === "tr" ? "en_US" : "tr_TR",
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: "GetBayes - Statistical Analysis for Academic Research",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: dict.meta.title,
      description: dict.meta.description,
      images: [ogImageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    // No `keywords`: Google and Bing have both ignored meta keywords for
    // years. This tag inherited from the layout put the same 21 terms on
    // every URL — dead bytes on each crawl, and a keyword-stuffing footprint
    // on pages the terms have nothing to do with (privacy, terms, guides).
    authors: [{ name: "GetBayes" }],
    creator: "GetBayes",
    publisher: "GetBayes",
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
  };
}

function buildStructuredData(lang: string, dict: Awaited<ReturnType<typeof getDictionary>>) {
  const isEn = lang === "en";

  const organizationSchema = {
    "@context": "https://schema.org",
    ...organizationRef,
    // Matches the Instagram name; tells us apart from the unrelated getbayes.com.
    alternateName: "GetBayes İstatistik",
    logo: baseUrl + "/apple-icon.png",
    image: baseUrl + "/og-image.png",
    telephone: "+905016510674",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ankara",
      addressCountry: "TR",
    },
    description: isEn
      ? "Professional statistical analysis services for academic research. Publication-ready results delivered quickly."
      : "Akademik araştırmalar için profesyonel istatistik analiz hizmeti. Tez istatistik, SPSS analiz, örneklem büyüklüğü hesaplama.",
    email: "info@getbayes.me",
    sameAs: ["https://instagram.com/getbayes.me", "https://www.youtube.com/@GetBayesIstatistik"],
    knowsAbout: [
      "Statistical Analysis",
      "Biostatistics",
      "SPSS",
      "R",
      "Power Analysis",
      "Sample Size Calculation",
      "Thesis Statistics",
      "Medical Research Statistics",
      "Psychology Research Statistics",
      "Regression Analysis",
      "ANOVA",
      "Factor Analysis",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      email: "info@getbayes.me",
      telephone: "+905016510674",
      contactType: "customer service",
      availableLanguage: ["English", "Turkish"],
    },
    areaServed: [
      { "@type": "Country", name: "Turkey" },
      { "@type": "Country", name: "United States" },
      { "@type": "Country", name: "United Kingdom" },
    ],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "GetBayes",
    url: baseUrl,
    inLanguage: isEn ? "en" : "tr",
    description: dict.meta.description,
    publisher: organizationRef,
  };

  // Only the site-wide identity schemas belong in the layout. ProfessionalService
  // and the Service list describe the homepage's offering; emitting them from
  // here put three generic Service entities on /privacy, /terms, the guides
  // hub, and — worst — on service topic pages that already emit their own, more
  // specific Service. buildOfferingSchemas below covers those, and only the
  // homepage calls it.
  return [organizationSchema, websiteSchema];
}

export function buildOfferingSchemas(
  lang: string,
  dict: Awaited<ReturnType<typeof getDictionary>>
) {
  const isEn = lang === "en";

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${baseUrl}/#business`,
    parentOrganization: organizationRef,
    telephone: "+905016510674",
    name: "GetBayes",
    description: isEn
      ? "Professional statistical analysis for academic research. Analysis in 15 minutes, publication-ready results delivered the same day — within hours, even minutes."
      : "Akademik araştırmalar için profesyonel istatistiksel analiz: analiz 15 dakikada, yayına hazır sonuçlar aynı gün, saatler hatta dakikalar içinde.",
    url: baseUrl,
    email: "info@getbayes.me",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Ankara",
      addressCountry: "TR",
    },
    priceRange: "$$",
    image: baseUrl + "/og-image.png",
    sameAs: ["https://instagram.com/getbayes.me", "https://www.youtube.com/@GetBayesIstatistik"],
  };

  const serviceAudience = {
    "@type": "Audience",
    audienceType: isEn
      ? "PhD candidates, master's students, medical and dental residents, psychology and nursing researchers, academics"
      : "Doktora öğrencileri, yüksek lisans öğrencileri, tıpta ve diş hekimliğinde uzmanlık öğrencileri, psikoloji ve hemşirelik araştırmacıları, akademisyenler",
  };

  const serviceSchemas = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: isEn ? "Statistical Analysis" : "İstatistiksel Analiz Hizmeti",
      description: dict.services.featured.description,
      provider: organizationRef,
      serviceType: "Statistical Analysis",
      areaServed: "Worldwide",
      audience: serviceAudience,
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: isEn ? "A Priori Power Analysis" : "Güç Analizi Hesaplama ve Örneklem Büyüklüğü Hesaplama",
      description: dict.services.items[0].description,
      provider: organizationRef,
      serviceType: "Power Analysis",
      areaServed: "Worldwide",
      audience: serviceAudience,
    },
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: isEn
        ? "Thesis & Dissertation Statistical Analysis"
        : "Tez İstatistik Analizi (Doktora, Yüksek Lisans, Uzmanlık Tezi)",
      description: isEn
        ? "Complete statistical analysis for PhD dissertations, master's theses, and medical or dental specialty theses — method selection, analysis, and SPSS-compatible, publication-ready reporting."
        : "Doktora, yüksek lisans ve tıpta/diş hekimliğinde uzmanlık tezleri için eksiksiz istatistik analizi — yöntem seçimi, analiz ve SPSS uyumlu, yayına hazır raporlama.",
      provider: organizationRef,
      serviceType: "Thesis Statistics",
      areaServed: "Worldwide",
      audience: serviceAudience,
    },
  ];

  return [localBusinessSchema, ...serviceSchemas];
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang as Locale);

  const structuredData = buildStructuredData(lang, dict);
  // All schema objects are constructed from our own static data and dictionary
  // strings, so there is no untrusted content in this serialization.
  const jsonLdScripts = structuredData.map((schema) => JSON.stringify(schema));

  return (
    <html
      lang={lang}
      className={`${sourceSerif.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
      // The inline script below adds the "js" class before hydration, so the
      // DOM className never matches the server-rendered one.
      suppressHydrationWarning
    >
      <head>
        {/* Marks JS availability before first paint; scroll-reveal hiding is
            gated on html.js so no-JS visitors see all content. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js")`,
          }}
        />
        {jsonLdScripts.map((scriptContent, index) => (
          <script
            key={index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: scriptContent }}
          />
        ))}
      </head>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-accent focus:text-accent-foreground focus:px-4 focus:py-2 focus:rounded-md focus:top-2 focus:left-2"
        >
          {lang === "tr" ? "Ana içeriğe atla" : "Skip to main content"}
        </a>
        {children}
        <ChatWidget chatWidget={dict.chatWidget} />
        <CookieConsent
          lang={lang as Locale}
          gaId={process.env.NEXT_PUBLIC_GA_ID}
          copy={dict.cookieConsent}
        />
      </body>
    </html>
  );
}
