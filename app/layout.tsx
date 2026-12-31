import type { Metadata } from "next";
import { Rethink_Sans } from "next/font/google";
import { Suspense } from "react";
import CursorRing from "./components/CursorRing";
import PageLoader from "./components/PageLoader";
import RouteProgress from "./components/RouteProgress";
import SmoothScroll from "./components/SmoothScroll";
import "./globals.css";

const rethinkSans = Rethink_Sans({
  variable: "--font-rethink-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tribicx",
  description:
    "Tribicx is a full-service digital agency helping brands grow through high performance web applications, intuitive design, and custom software solutions.",
  manifest: "/site.webmanifest",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${rethinkSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        <PageLoader />
        <Suspense>
          <RouteProgress />
        </Suspense>
        <SmoothScroll />
        <CursorRing />
        {children}
      </body>
    </html>
  );
}
