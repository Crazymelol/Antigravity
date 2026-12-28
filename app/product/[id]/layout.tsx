import type { Metadata } from 'next';
import { PRODUCTS } from '@/lib/products';

export function generateStaticParams() {
    return PRODUCTS.map((product) => ({
        id: product.id,
    }));
}

export async function generateMetadata({
    params,
}: {
    params: Promise<{ id: string }>;
}): Promise<Metadata> {
    const { id } = await params;
    const product = PRODUCTS.find((p) => p.id === id);

    if (!product) {
        return {
            title: 'Προϊόν δεν βρέθηκε',
        };
    }

    const priceTag = product.price !== undefined ? ` — ${product.price}€` : '';
    const title = `${product.name}${priceTag}`;
    const description = `${product.description} Παράγγειλε online στο 3DAXIS.gr — 3D εκτύπωση υψηλής ακρίβειας στην Αθήνα με πανελλαδική αποστολή.`;
    const canonical = `/product/${product.id}`;

    return {
        title,
        description,
        alternates: {
            canonical,
        },
        openGraph: {
            title: `${title} | 3DAXIS.gr`,
            description,
            url: `https://3daxis.gr${canonical}`,
            siteName: '3DAXIS.gr',
            locale: 'el_GR',
            type: 'website',
            images: [
                {
                    url: product.image,
                    alt: product.name,
                },
            ],
        },
        twitter: {
            card: 'summary_large_image',
            title: `${title} | 3DAXIS.gr`,
            description,
            images: [product.image],
        },
    };
}

export default async function ProductLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const product = PRODUCTS.find((p) => p.id === id);

    const productJsonLd = product
        ? {
              '@context': 'https://schema.org',
              '@type': 'Product',
              name: product.name,
              description: product.longDescription || product.description,
              image: (product.images || [product.image]).map((img) =>
                  img.startsWith('http') ? img : `https://3daxis.gr${img}`
              ),
              sku: product.id,
              brand: {
                  '@type': 'Brand',
                  name: '3DAXIS.gr',
              },
              ...(product.price !== undefined
                  ? {
                        offers: {
                            '@type': 'Offer',
                            url: `https://3daxis.gr/product/${product.id}`,
                            priceCurrency: 'EUR',
                            price: product.price,
                            availability: 'https://schema.org/InStock',
                            itemCondition: 'https://schema.org/NewCondition',
                            seller: {
                                '@type': 'Organization',
                                name: '3DAXIS.gr',
                            },
                        },
                    }
                  : {}),
          }
        : null;

    return (
        <>
            {productJsonLd && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
                />
            )}
            {children}
        </>
    );
}
