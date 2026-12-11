import { LegacyShell } from "../legacy-shell";
import { PortfolioV2 } from "../portfolio-v2";

export const metadata = { title: "The guided tour · Yashwant Bhyri" };

/** The original cinematic home page, kept whole for visitors who want the guided walk. */
export default function Page() {
  return <LegacyShell><PortfolioV2 /></LegacyShell>;
}
