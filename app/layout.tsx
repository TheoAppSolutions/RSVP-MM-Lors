import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./legacy.css";

export const metadata: Metadata = {
  title: "MM AND LORS",
  description:
    "You are cordially invited to the wedding of Lemuel and Lorie Jean",
  icons: { icon: "/assets/images/favicon.webp" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="stylesheet"
          href="https://irp.cdn-website.com/fonts/css2?family=Amiko:wght@400;600;700&family=Alegreya:wght@400..900&family=Amiri:wght@400;700&family=Barlow:wght@100;200;300;400;500;600;700;800;900&family=Dancing+Script:wght@400..700&family=DM+Sans:wght@100..1000&family=Playfair+Display:wght@400..900&family=Montserrat:wght@100..900&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://static.cdn-website.com/mnlt/production/6947/_dm/s/rt/dist/css/d-css-runtime-desktop-one-package-structured-global.min.css"
        />
        <link
          rel="stylesheet"
          href="https://irp.cdn-website.com/WIDGET_CSS/51d5e21b8381fc6e38f4fcabd9640733.css"
        />
        <link rel="stylesheet" href="/assets/site.css" id="siteGlobalCss" />
      </head>
      <body
        id="dmRoot"
        data-page-alias="mmandlors"
        className="dmRoot dmDesktopBody fix-mobile-scrolling addCanvasBorder dmResellerSite dmLargeBody responsiveTablet"
        style={{ padding: 0, margin: 0 }}
      >
        {children}
      </body>
    </html>
  );
}
