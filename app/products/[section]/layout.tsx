export function generateStaticParams() {
    return [
        { section: '3d-printing' },
        { section: 'pet-care' },
    ];
}

export default function SectionLayout({ children }: { children: React.ReactNode }) {
    return <>{children}</>;
}
