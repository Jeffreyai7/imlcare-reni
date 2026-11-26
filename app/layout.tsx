import type { Metadata } from "next";
import { Allura, Inter, Roboto } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
});

const allura = Allura({
  variable: "--font-allura",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://imlcare.com";
const siteDescription =
  "Professional home healthcare in Lagos and Ogun State: nurse home visits, caregivers, physiotherapy, hospital escorts, lab sample collection and live-in care.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Impact Lives Care | Home Healthcare in Lagos & Ogun State",
  description: siteDescription,
  openGraph: {
    type: "website",
    siteName: "Impact Lives Care",
    locale: "en_NG",
    title: "Impact Lives Care | Home Healthcare in Lagos & Ogun State",
    description: siteDescription,
    images: [{ url: "/imlcare.jpeg", alt: "Impact Lives Care" }],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${roboto.variable} ${allura.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
