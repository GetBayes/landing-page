// One stable @id for the company, so every page's structured data points at the
// same entity instead of declaring a new anonymous "GetBayes" each time.
export const organizationRef = {
  "@type": "Organization",
  "@id": "https://getbayes.me/#organization",
  name: "GetBayes",
  url: "https://getbayes.me",
} as const;
