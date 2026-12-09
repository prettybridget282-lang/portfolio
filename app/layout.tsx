import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { Babylonica, Caveat, DM_Sans, Inter, JetBrains_Mono, Raleway } from "next/font/google";
import { SiteFooter } from "@/app/components/site-footer";
import { SiteHeader } from "@/app/components/site-header";
import { ToolTrail } from "@/app/components/tool-trail";
import { SiteMusic } from "@/app/components/site-music";
import { nav, site } from "@/lib/content";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

// Raleway: only in the Medi-Guard case study, where her style guide shows the app's typefaces.
const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  preload: false,
});

// v2 type, from her Figma: DM Sans for everything in the header and hero,
// Babylonica for the "Bree" logo.
const dmSans = DM_Sans({
  variable: "--font-dm",
  subsets: ["latin"],
});

// The code typing itself out in the hero's code window (her frame uses JetBrains Mono Bold).
const code = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: "700",
});

const logo = Babylonica({
  variable: "--font-logo",
  subsets: ["latin"],
  weight: "400",
});

// Light or dark before the first paint: her saved choice if she made one,
// otherwise whatever the visitor's device is set to.
const themeScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t);document.documentElement.style.colorScheme=t}catch(e){}try{if(sessionStorage.getItem("entered"))document.documentElement.setAttribute("data-entered","")}catch(e){}})()`;

// The handwritten asides, like the note beside the work heading — after the
// scribbled notes on sanikasuryawanshi.vercel.app.
const hand = Caveat({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: "600",
});

// Every heading on the site. Satoshi isn't a Google font — it's from Fontshare
// (Indian Type Foundry) under the ITF Free Font License, which permits
// self-hosting; the licence text sits beside the file. The licence forbids
// altering or converting the font, so this is the official variable woff2,
// unmodified. One variable file covers every weight.
const hero = localFont({
  src: "./fonts/Satoshi-Variable.woff2",
  variable: "--font-hero",
  weight: "300 900",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${site.name} — ${site.role}`,
  description: site.tagline,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      data-theme="light"
      suppressHydrationWarning
      className={`${inter.variable} ${raleway.variable} ${dmSans.variable} ${logo.variable} ${code.variable} ${hand.variable} ${hero.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      {/* Header and footer live here so every route shares them. */}
      <body className="min-h-full flex flex-col">
        {/*
          The page itself, on its own panel with big rounded bottom corners.
          The body behind it is black, so the corners curve into the contact
          footer, as on rachelatwork.com. The hairline along the bottom edge
          keeps the curve visible, since the page is already dark.
          8 Dec: panel follows the modes (her --work: white / neutrals-900) and
          clips its sections (overflow-clip keeps the header sticky). Square bottom: she removed the curve (8 Dec).
        */}
        <div className="relative z-10 flex flex-1 flex-col overflow-clip border-b border-header-rule bg-work">
          <SiteHeader nav={nav} />

          {children}
        </div>

        <SiteFooter />

        <ToolTrail />

        {/* Her African lofi track on loop, played and paused from her Sound switches. */}
        <SiteMusic />

        {/* Vercel Web Analytics: visit counts, pages, sources, countries and
            devices, readable only in her Vercel dashboard. Nothing renders. */}
        <Analytics />
      </body>
    </html>
  );
}
