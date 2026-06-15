import type { Metadata } from "next";
import { Space_Grotesk, DM_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/primitives/SmoothScrollProvider";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Klassroom Patio & Lounge | Kyanja Nightlife",
  description:
    "Bar, lounge, restaurant & car wash in Kyanja, Kampala. BBQ, drinks, 24hr weekend parties. Book your table today!",
  openGraph: {
    title: "The Klassroom Patio & Lounge",
    description:
      "Bar, lounge, restaurant & car wash in Kyanja. Award-winning BBQ. Open 24hrs weekends.",
    type: "website",
    locale: "en_UG",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${dmSans.variable} h-full`}
    >
      <body className="min-h-full flex flex-col antialiased noise-overlay">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
