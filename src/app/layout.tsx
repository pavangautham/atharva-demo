import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { brand, themePreview } from "@/data/site";
import { themeBootScript } from "@/lib/theme";
import { plainText } from "@/lib/text";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${brand.name} — ${plainText(brand.tagline)}`,
  description: brand.description,
  // PROTOTYPE: keep the client-approval preview out of search engines.
  // Remove (or set index: true) for the public launch.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#0B0B0A",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable} antialiased`} suppressHydrationWarning>
      <head>
        {/* Before first paint: flag JS support (hero entrance) and apply the chosen theme. */}
        <script dangerouslySetInnerHTML={{ __html: themeBootScript(themePreview.defaultTheme) }} />
      </head>
      {/* suppressHydrationWarning: browser extensions (e.g. ColorZilla) inject attributes on <body> */}
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
