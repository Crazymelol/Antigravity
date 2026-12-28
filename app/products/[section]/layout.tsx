import type { Metadata } from 'next';

export function generateStaticParams() {
    return [
        { section: '3d-printing' },
        { section: 'pet-care' },
    ];
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ section: string }>;
}): Promise<Metadata> {
    const { section } = await params;

    if (section === 'pet-care') {
        return {
            title: '3D Αξεσουάρ Κατοικιδίων & Pet Care',
            description:
                'Έξυπνα 3D-printed αξεσουάρ κατοικιδίων, μπολ, θήκες και custom λύσεις για σκύλους και γάτες από το 3DAXIS.gr με πανελλαδική αποστολή.',
            alternates: { canonical: '/products/pet-care' },
        };
    }

    return {
        title: '3D Εκτυπώσεις — Βάσεις PS5, PlayStation Portal, Δώρα & Fidget Toys',
        description:
            'Ανακάλυψε όλες τις 3D εκτυπώσεις του 3DAXIS.gr: βάσεις φόρτισης PS5 DualSense & PlayStation Portal, Silk Gold διακοσμητικά, Fidget Toys και custom 3D prints στην Ελλάδα.',
        alternates: { canonical: '/products/3d-printing' },
    };
}

export default function SectionLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
