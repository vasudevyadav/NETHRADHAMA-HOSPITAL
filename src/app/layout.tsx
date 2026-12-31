import Script from "next/script";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { MobileAutoSlider } from "@/components/shared/mobile-auto-slider";
import "./globals.css";

const asap = localFont({
  src: [
    { path: "../../public/fonts/asap-regular.ttf", weight: "400", style: "normal" },
    { path: "../../public/fonts/asap-bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-asap",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nethradhama | Your vision. Our mission.",
  description: "Advanced eye care that puts you first.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${asap.variable} h-full antialiased scroll-smooth motion-reduce:scroll-auto`}
    >
      <body className="min-h-full flex flex-col">
        <Script src="/reference/attribution.js" strategy="beforeInteractive" />
        <MobileAutoSlider />
        {children}
      </body>
    </html>
  );
}
