import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({
    subsets: ["latin", "latin-ext"],
    weight: ["300", "400", "500", "600", "700", "800", "900"],
    display: "swap",
});

export const metadata: Metadata = {
    title: {
        default: "3DAXIS.gr — 3D Εκτυπώσεις | Fidget Toys & Clickers",
        template: "%s | 3DAXIS.gr"
    },
    description: "Οι ειδικοί στην 3D εκτύπωση στην Ελλάδα. Premium Fidget Toys, Haptic Sliders, Clickers και Custom 3D εκτυπώσεις στην Αθήνα. Υψηλή ακρίβεια 0.2mm και άμεση παράδοση.",
    keywords: "3D printing, 3D εκτύπωση, fidget toys ελλαδα, clickers, haptic sliders greece, Athens, Αθήνα, PLA, PETG, TPU, custom prints, τρισδιάστατη εκτύπωση",
    openGraph: {
        title: "3DAXIS.gr — Premium 3D Printing & Fidget Toys",
        description: "Υψηλή Ακρίβεια • Άμεση Παράδοση • Κορυφαία Υλικά στην Ελλάδα.",
        url: "https://3daxis.gr",
        siteName: "3DAXIS",
        locale: "el_GR",
        type: "website",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="el" className={inter.className}>
            <body className="min-h-screen flex flex-col">
                <Navbar />
                <main className="flex-1 pt-16">
                    {children}
                </main>
                <Footer />
                <Analytics />
            </body>
        </html>
    );
}
