"use client";

import type { ReactNode } from "react";
import { LanguageProvider } from "./i18n";
import { Localizer } from "./i18n/localizer";
import "./globals.css";
import "./portfolio-v2.css";

/**
 * The deep-dive routes (labs, films, the original guided tour) keep their own language context,
 * the text localizer and the large stylesheets. The home page loads none of this.
 */
export function LegacyShell({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <Localizer />
      {children}
    </LanguageProvider>
  );
}
