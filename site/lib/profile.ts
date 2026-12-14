import profile from "../content/profile.json";

export const {
  site,
  homepage,
  bios,
  credentials,
  timeline,
  speakingTopics,
  operator,
  externalLinks,
} = profile;

const cofounders = [
  { "@type": "Person", "@id": site.url + "/#person", name: site.name },
  { "@type": "Person", name: "Sugey Cruz-Everts", alternateName: "Sugey Cruz" },
];

export const publisher = {
  "@type": "Person",
  "@id": `${site.url}/#person`,
  name: site.name,
  url: `${site.url}/about`,
};

export const person = {
  "@context": "https://schema.org",
  ...publisher,
  alternateName: ["Rich Everts", "Richard C. Everts", "The Operator"],
  description: bios.short,
  sameAs: [site.linkedin, site.x, site.github],
  knowsAbout: [
    "Artificial intelligence",
    "World models",
    "Sensor fusion",
    "Predictive cognition",
    "Dynamic causal geometry",
    "Holographic Functional Intelligence",
    "Simulation",
    "Software engineering",
    "Engineering management",
    "Autonomous software engineering",
    "Documentary filmmaking",
    "Autism and disability advocacy",
    "Assistive technology for dementia care",
    "Philosophy",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Franklin & Marshall College",
  },
  subjectOf: [
    {
      "@type": "ProfilePage",
      "@id": site.url + "/about",
      url: site.url + "/about",
    },
  ],
  hasOccupation: [
    { "@type": "Occupation", name: "AI researcher and engineer" },
    { "@type": "Occupation", name: "Engineering leader" },
    { "@type": "Occupation", name: "Filmmaker" },
    { "@type": "Occupation", name: "Author" },
  ],
  worksFor: [
    {
      "@type": "Organization",
      name: "Deep SIML Labs",
      url: "https://www.siml.life",
      founder: { "@id": site.url + "/#person" },
    },
    {
      "@type": "EmployeeRole",
      roleName: "Founder and lead AI engineer",
      worksFor: {
        "@type": "Organization",
        name: "Psychic Unicorn",
        url: "https://psychicunicorn.com",
        founder: { "@id": site.url + "/#person" },
      },
    },
  ],
  affiliation: [
    {
      "@type": "OrganizationRole",
      roleName: "Co-founder and vice president",
      startDate: "2005",
      endDate: "2023",
      affiliation: {
        "@type": "Organization",
        name: "The Tommy Foundation",
        founder: cofounders,
        url: site.url + "/work/the-tommy-foundation",
      },
    },
    {
      "@type": "OrganizationRole",
      roleName:
        "Co-founder, CEO, CTO, principal full-stack AI engineer, and engineering manager",
      startDate: "2020",
      endDate: "2024",
      affiliation: {
        "@type": "Organization",
        name: "Bestie Bot",
        founder: cofounders,
        url: site.url + "/work/bestie-bot",
      },
    },
    {
      "@type": "Organization",
      name: "Deep SIML Labs",
      url: "https://www.siml.life",
    },
    {
      "@type": "OrganizationRole",
      roleName: "Founder and lead organizer",
      startDate: "2017",
      affiliation: {
        "@type": "EducationalOrganization",
        name: "Lancaster AI",
        url: "https://www.lancasterai.com/",
        foundingDate: "2017",
        founder: { "@id": site.url + "/#person" },
      },
    },
  ],
};
