import type { Metadata } from "next";
import { SiteFooter } from "./components/site-footer";
import { SiteHeader } from "./components/site-header";
import { ScrollAnimations } from "./components/scroll-animations";
import "./layout.css";

export const metadata: Metadata = {
  title: "Crafter Radhu | Little things, made with love",
  description:
    "Explore handmade home decor, Laddu Gopal outfits, paper crafts, clay art, paintings and wearable creations by Crafter Radhu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <ScrollAnimations />
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
