import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { contact, hours, identity, meta } from "@/content/site";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
};

export const viewport: Viewport = {
  themeColor: "#0d0c0d",
};

const contract = `<!--
THESIS: The professional detailing site played straight: dark, photo-led, restrained. Canon reuse directed by the user 13 Aug 2026: "similar to the website u made for showroomdetailing".
OWN-WORLD: Warm graphite ground, hairline rules, claret accent taken from the client's own deep red Taycan hero photo. Wide-stretched Archivo caps for display, quiet grotesk body. Real photography carries the page.
STORY: A Newport owner sees serious work, a real rating and plain services, and rings Craig.
FIRST VIEWPORT: Full-bleed Taycan photo under a left scrim. Name lockup, trade and location line, tagline from the business's own description, claret call button, star rating line. Sticky bar with the phone number.
FORM: Category standard, user-directed. Sibling of showroomdetailing by request; identity diverges through accent, photography and copy.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review and the README.
-->`;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: identity.name,
  telephone: "+447555721585",
  email: contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: contact.addressParts.street,
    addressLocality: contact.addressParts.town,
    postalCode: contact.addressParts.postcode,
    addressRegion: contact.addressParts.region,
    addressCountry: contact.addressParts.country,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:30",
      closes: "17:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:30",
      closes: "14:00",
    },
  ],
  sameAs: [contact.instagramUrl, contact.facebookUrl],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={archivo.variable}>
      <body>
        <span hidden dangerouslySetInnerHTML={{ __html: contract }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
