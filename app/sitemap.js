const SITE = "https://www.rayyanmasroor.com";

// One page site. Add new routes here when they exist.
export default function sitemap() {
  return [
    { url: SITE, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE}/Muhammad_Rayyan_Resume.pdf`, changeFrequency: "monthly", priority: 0.5 },
  ];
}
