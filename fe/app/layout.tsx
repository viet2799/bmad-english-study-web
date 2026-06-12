import type { Metadata } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import { AppShell } from "@/components/app-shell";
import { ProgressProvider } from "@/components/progress-provider";
import "./globals.css";

const baloo = Baloo_2({
  variable: "--font-display",
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700", "800"],
});

const nunito = Nunito({
  variable: "--font-body",
  subsets: ["latin", "vietnamese"],
  weight: ["500", "700", "800"],
});

export const metadata: Metadata = {
  title: "Vocab Quest Clone",
  description: "A playful vocabulary learning web inspired by VocabQuest.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${baloo.variable} ${nunito.variable}`}>
      <body>
        <ProgressProvider>
          <AppShell>{children}</AppShell>
        </ProgressProvider>
      </body>
    </html>
  );
}
