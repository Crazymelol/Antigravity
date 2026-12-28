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
    metadataBase: new URL("https://3daxis.gr"),
    title: {
        default: "3DAXIS.gr — 3D Εκτυπώσεις Ελλάδα | Βάσεις PS5, PlayStation Portal & 3D Δώρα",
        template: "%s | 3DAXIS.gr",
    },
    description:
        "Εξειδικευμένες 3D εκτυπώσεις υψηλής ακρίβειας στην Αθήνα & πανελλαδική αποστολή. Βάσεις φόρτισης PS5 DualSense & PlayStation Portal, Silk Gold διακοσμητικά, Fidget Toys & custom 3D prints σε Bambu Lab P1S.",
    keywords: [
        "3D εκτυπώσεις",
        "3D εκτύπωση Αθήνα",
        "3D printing Ελλάδα",
        "βάση PS5",
        "βάση φόρτισης PlayStation Portal",
        "PS5 DualSense stand",
        "PS5 Champions League stand",
        "custom 3D prints",
        "3D δώρα",
        "fidget toys Ελλάδα",
        "PLA εκτύπωση",
        "3DAXIS",
    ],
    alternates: {
        canonical: "/",
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
    openGraph: {
        title: "3DAXIS.gr — 3D Εκτυπώσεις | Βάσεις PS5, PlayStation Portal & Custom 3D Δώρα",
        description:
            "Αυθεντικές 3D δημιουργίες υψηλής ακρίβειας στην Ελλάδα: βάσεις φόρτισης PS5 & PlayStation Portal, Silk Gold διακοσμητικά, Fidgets & custom παραγγελίες με άμεση αποστολή.",
        url: "https://3daxis.gr",
        siteName: "3DAXIS.gr",
        locale: "el_GR",
        type: "website",
        images: [
            {
                url: "/nye_2027_hero_wide.jpg",
                width: 1920,
                height: 1080,
                alt: "3DAXIS.gr — Premium 3D Εκτυπώσεις & PS5 Gaming Αξεσουάρ στην Ελλάδα",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "3DAXIS.gr — 3D Εκτυπώσεις | Βάσεις PS5, PlayStation Portal & Δώρα",
        description:
            "Βάσεις φόρτισης PS5 & PlayStation Portal, Silk Gold διακοσμητικά & custom 3D εκτυπώσεις στην Αθήνα με πανελλαδική αποστολή.",
        images: ["/nye_2027_hero_wide.jpg"],
    },
};

const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: "3DAXIS.gr",
    url: "https://3daxis.gr",
    logo: "https://3daxis.gr/logo.jpg",
    image: "https://3daxis.gr/nye_2027_hero_wide.jpg",
    description:
        "Ελληνικό εργαστήριο 3D εκτυπώσεων υψηλής ακρίβειας στην Αθήνα: βάσεις φόρτισης PS5 & PlayStation Portal, Silk Gold διακοσμητικά, fidget toys και custom 3D prints.",
    priceRange: "€5 - €45",
    address: {
        "@type": "PostalAddress",
        addressLocality: "Βριλήσσια, Αθήνα",
        addressCountry: "GR",
    },
    sameAs: ["https://www.tiktok.com/@3daxis.gr3"],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="el" className={inter.className}>
            <body className="min-h-screen flex flex-col">
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
                />
                <Navbar />
                <main className="flex-1 pt-16">{children}</main>
                <Footer />
                <Analytics />
            </body>
        </html>
    );
}
