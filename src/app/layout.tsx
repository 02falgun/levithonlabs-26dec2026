import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import config from "@/config/config.json";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-primary",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-secondary",
  display: "swap",
});

const baseUrl = config.site.base_url.replace(/\/$/, "");

// Default light mode matches Hapto's alternating #F4F4F4 light canvas + #1B1717 dark bands + #F12602 accents.
const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem("levithon-theme");
    var theme = stored === "dark" || stored === "light" ? stored : "light";
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.style.colorScheme = theme;
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "light");
    document.documentElement.style.colorScheme = "light";
  }
})();
`;

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Levithon Labs | Software Development, AI & Creative Agency in Nepal",
    template: "%s | Levithon Labs",
  },
  description: config.metadata.meta_description,
  authors: [{ name: config.metadata.meta_author }],
  icons: {
    icon: [{ url: config.site.favicon, type: "image/svg+xml" }],
  },
  openGraph: {
    type: "website",
    siteName: config.site.title,
    title: "Levithon Labs | Software Development, AI & Creative Agency in Nepal",
    description: config.metadata.meta_description,
    url: baseUrl,
    images: [{ url: config.metadata.meta_image }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Levithon Labs | Software Development, AI & Creative Agency in Nepal",
    description: config.metadata.meta_description,
    images: [config.metadata.meta_image],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="light"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakartaSans.variable}`}
    >
      <body>
        <Script id="levithon-theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        {children}
      </body>
    </html>
  );
}
