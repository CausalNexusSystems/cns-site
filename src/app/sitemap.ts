import type { MetadataRoute } from "next";

const SITE = "https://www.causalnexussystems.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: SITE + "/", lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: SITE + "/ninurta/preprints/NINURTA-PUB-0001-v2_Witnessed_Anchors.pdf", lastModified: now, priority: 0.6 },
    { url: SITE + "/ninurta/preprints/NINURTA-PUB-0002-v1_Rollback_Resistant_Gate.pdf", lastModified: now, priority: 0.6 },
    { url: SITE + "/ninurta/preprints/NINURTA-PUB-0003-v1_Compromised_Agent_Evaluation.pdf", lastModified: now, priority: 0.6 },
    { url: SITE + "/ucae/preprints/UCAE-PUB-0001-v2_Temporal_Adversarial_Radii.pdf", lastModified: now, priority: 0.6 },
    { url: SITE + "/aetra/preprints/AETRA-PUB-0001-v2_Budget_Certified_Verdicts.pdf", lastModified: now, priority: 0.6 },
  ];
}
