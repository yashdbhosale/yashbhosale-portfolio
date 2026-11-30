import type { Metadata } from "next";
import "./globals.css";
import { SiteNav } from "@/components/layout/site-nav";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: "Yash Bhosale | Computer Engineering Student",
  description:
    "Personal portfolio of Yash Bhosale — computer engineering student, developer and technology enthusiast.",
  applicationName: "Yash Bhosale Portfolio"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteNav />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
