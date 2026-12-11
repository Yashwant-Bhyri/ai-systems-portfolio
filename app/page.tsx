import QRCode from "qrcode";
import { LegacyShell } from "./legacy-shell";
import { PortfolioV2 } from "./portfolio-v2";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://yashwant-bhyri.github.io/ai-systems-portfolio").replace(/\/$/, "");

/** The QR code is drawn at build time so a visitor at a booth can open the site on a phone. */
export default async function Home() {
  const qr = await QRCode.toString(`${SITE_URL}/`, { type: "svg", margin: 0, color: { dark: "#050608", light: "#00000000" }, errorCorrectionLevel: "M" });
  return <LegacyShell><PortfolioV2 qr={qr} siteUrl={SITE_URL} /></LegacyShell>;
}
