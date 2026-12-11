import { LegacyShell } from "../legacy-shell";
import { FlagshipDepthPage } from "../portfolio-v2";

export const metadata = { title: "Medical AI assistant — in depth · Yashwant Bhyri" };

export default function Page() {
  return <LegacyShell><FlagshipDepthPage project="mindscape" /></LegacyShell>;
}
