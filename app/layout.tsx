import type { Metadata, Viewport } from "next";

const title = "Yashwant Bhyri — AI Engineer · Agents, Post-training & LLM Serving";
const description =
  "Yashwant Bhyri, Year 4 Computer Science at CUHK-Shenzhen and AI Agent Development intern at Wondershare Filmora, builds AI systems end to end: multi-agent products, evaluation, post-training and LLM serving.";

export const viewport: Viewport = {
  themeColor: "#07080a",
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://yashwant-bhyri.github.io/ai-systems-portfolio";
const metadataBase = new URL(siteUrl);
const socialImage = new URL(`${basePath}/og.png`, metadataBase).toString();

export const metadata: Metadata = {
  metadataBase,
  title,
  description,
  icons: {
    icon: `${basePath}/favicon.svg`,
    shortcut: `${basePath}/favicon.svg`,
  },
  openGraph: {
    type: "website",
    title,
    description,
    images: [{ url: socialImage, width: 1672, height: 941, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [socialImage],
  },
};

/** Applies the saved language before first paint, so Chinese readers never see an English flash. */
const LANG_BOOT = `try{var l=localStorage.getItem("portfolio-lang");if(l==="zh"||l==="en")document.documentElement.lang=l;}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: LANG_BOOT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
