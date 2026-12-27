import type { Metadata } from "next";
import "@fontsource/nunito/700.css";
import "@fontsource/nunito/800.css";
import "@fontsource/nunito/900.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  title: "CHEN Guang — Multimodal AI & Human-Centered Systems",
  description:
    "Hi, I'm CHEN Guang (陈光) — a PhD student at SCUT's School of Future Technology (Human-Centered AI Lab) in Guangzhou, building efficient multimodal AI and human-centered interactive systems.",
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "CHEN Guang — Multimodal AI & Human-Centered Systems",
    description:
      "PhD student at SCUT School of Future Technology. Efficient multimodal AI, agentic systems, and human-centered HCI.",
    type: "website",
    url: "https://chenah.github.io/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="font-sans antialiased">
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
