import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono, Inter } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Humair Ali — Software Engineer & Security Tooling Developer",
  description:
    "Portfolio of Humair Ali — CS student building production-ready developer and security tools, from cross-platform business apps to network security platforms.",
  keywords: [
    "software engineer",
    "security tools",
    "full-stack developer",
    "React Native",
    "Next.js",
    "TypeScript",
    "portfolio",
  ],
  authors: [{ name: "Humair Ali" }],
};

// Runs before paint to avoid a light/dark flash on load.
const themeInitScript = `
  (function () {
    try {
      var stored = window.localStorage.getItem('pf-theme');
      var theme = stored === 'light' || stored === 'dark' ? stored : 'dark';
      document.documentElement.setAttribute('data-theme', theme);
    } catch (e) {}
  })();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="pf-root" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
