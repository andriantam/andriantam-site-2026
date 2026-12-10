// One place for everything about you and the site.
export const SITE = {
  url: "https://andriantam.com",
  name: "andriantam",
  // Full name: in the home page heading, the resume and the Person structured data.
  person: "Andrian Tam",
  handle: "andriantam",
  title: "Andrian Tam | Full-stack Software Engineer and Applied AI",
  // 150-160 characters: what Bing and Google show in results without truncating. Used for <meta name="description">.
  metaDescription:
    "Andrian Tam (andriantam) is a full-stack software engineer in Singapore: applied AI and MCP tools. Also a techie: cars, cameras, coffee and code.",
  // The three roles, in this order, everywhere they appear.
  roles: ["Full-stack software engineer", "Applied AI", "Digital product"],
  description:
    "andriantam is Andrian Tam, a full-stack software engineer in Singapore who applies AI and builds MCP tools, with a focus on digital products. A techie at heart: cars, cameras, coffee and code.",
  // The one slogan. Used in the footer, llms.txt and the home page.
  tagline: "Good software should feel as effortless as a well-tuned car.",
  // Where things stand on work. One wording, used wherever availability is mentioned.
  availability: "Open to conversations about full-stack, applied AI and MCP projects.",
  locale: "en_SG",
  location: { city: "Singapore", country: "Singapore", countryCode: "SG" },
  email: "andriantamwj@gmail.com",
  social: {
    instagram: "https://www.instagram.com/andriantam/",
    instagramToge: "https://www.instagram.com/togelifestyle/",
    youtube: "https://www.youtube.com/@AndrianTam",
    linkedin: "https://www.linkedin.com/in/andriantam/",
    github: "https://github.com/andriantam",
    twitch: "https://www.twitch.tv/andriantam",
    flickr: "https://www.flickr.com/photos/39413324@N06/",
    blogger: "https://diy-andrian.blogspot.com/",
  },
  business: {
    name: "Toge Business Solutions",
    registration: "202403168509 (RA0114024-P)",
  },
};

// Feature flags
export const FLAGS = {
  // Software projects are supported on the previous work page but hidden until you switch this on.
  showDevProjects: false,
};

// Ads: AdSense loads on article pages only. Auto ads work with just the client id.
// Add slot ids from your AdSense account to place fixed in-article units instead.
export const ADS = {
  client: "ca-pub-4471934479866915",
  inArticleSlot: "",
  endOfArticleSlot: "",
};

// Cloudflare Web Analytics (cookieless). Paste the token from the Cloudflare dashboard.
export const ANALYTICS = {
  cloudflareToken: "",
  // Google Analytics 4 measurement id (GA admin > Data streams) and Tag Manager container id.
  // Set PUBLIC_GA_MEASUREMENT_ID and PUBLIC_GTM_ID in .env locally and in the Cloudflare build variables; leave
  // either unset to skip it. Don't also add a GA4 config tag for the same id inside GTM, or page views count twice.
  gaMeasurementId: (import.meta.env.PUBLIC_GA_MEASUREMENT_ID as string | undefined) || "",
  gtmId: (import.meta.env.PUBLIC_GTM_ID as string | undefined) || "",
};
