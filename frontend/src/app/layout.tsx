import 'azeriand-library/dist/styles.css';
import "./globals.css";
import "./prose.css";
import type { Metadata } from "next";
import React from "react";
import Sidebar from "./components/sidebar";
import Topbar from './components/topbar';
import MobileNav from './components/mobileNav';
import ScrollRegion from './components/scrollRegion';

export const metadata: Metadata = {
  metadataBase: new URL("https://andrearc.com"),
  title: {
    default: "Andrea Romera — Frontend Developer",
    template: "%s — Andrea Romera",
  },
  description:
    "Frontend developer who designs and maintains her own component library. Projects, articles and a live design system.",
  openGraph: {
    type: "website",
    siteName: "Andrea Romera",
    title: "Andrea Romera — Frontend Developer",
    description:
      "Frontend developer who designs and maintains her own component library.",
    url: "https://andrearc.com",
    images: [{ url: "/azeriand.jpg", width: 1200, height: 630, alt: "Andrea Romera" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Andrea Romera — Frontend Developer",
    description:
      "Frontend developer who designs and maintains her own component library.",
    images: ["/azeriand.jpg"],
  },
};

export default function RootLayout({children,}: Readonly<{ children: React.ReactNode;}>) {

  return (
    <html lang="en">
      {/* App shell: the viewport is locked; the sidebar and topbar stay fixed
          in place and only the content region scrolls. */}
      <body className='h-screen overflow-hidden grid grid-cols-1 md:grid-cols-[13rem_minmax(0,1fr)] lg:grid-cols-[15rem_minmax(0,1fr)] gap-x-4 px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 lg:pt-8 pb-4'>
        <a href='#main-content' className='skip-link'>Skip to main content</a>
        {/* Identity sidebar: on the left from md (768px) up, fixed (does not scroll with content) */}
        <aside aria-label='Profile' className='hidden md:block md:h-full md:overflow-y-auto scroll-hidden min-w-0'>
          <Sidebar/>
        </aside>
        <div className='flex flex-col min-w-0 h-full min-h-0'>
          {/* Fixed header: compact drawer below lg, full horizontal topbar from lg up */}
          <header className='shrink-0 flex flex-col gap-y-2'>
            <div className='lg:hidden'>
              <MobileNav/>
            </div>
            <div className='hidden lg:block'>
              <Topbar/>
            </div>
          </header>
          {/* The only scrolling region */}
          <ScrollRegion className='flex-1 min-h-0 min-w-0 overflow-y-auto mt-4 flex flex-col gap-y-4'>
            <main id='main-content' tabIndex={-1} className='outline-none'>
              {children}
            </main>
          </ScrollRegion>
        </div>
      </body>
    </html>
  );
}
