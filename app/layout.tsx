import type { Metadata } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource/anton/latin.css";
import "./globals.css";
import { Splash } from "./splash";

export const metadata: Metadata = {
  title: "Bun Club | Table Menu",
  description: "Explore the Bun Club menu and place a demo order from your table.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <Splash />
        {children}
      </body>
    </html>
  );
}
