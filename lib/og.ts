/**
 * Link-preview image (WhatsApp, LinkedIn, X, Slack…). The file is
 * `app/opengraph-image.png`, which Next applies to every page automatically,
 * except pages that set their own `openGraph` object: that replaces the
 * inherited one, image included. Those pages pass this in explicitly.
 */
export const ogImages = [
  {
    url: "/opengraph-image.png",
    width: 1200,
    height: 630,
    alt: "Navigator Sea Land — Navigating Your Success",
  },
];
