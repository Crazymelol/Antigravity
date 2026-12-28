import type { MetadataRoute } from 'next';
import { PRODUCTS } from '@/lib/products';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://3daxis.gr';
    const now = new Date();

    const staticRoutes: MetadataRoute.Sitemap = [
        { url: `${baseUrl}/`, lastModified: now, changeFrequency: 'daily', priority: 1.0 },
        { url: `${baseUrl}/products`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
        { url: `${baseUrl}/products/3d-printing`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
        { url: `${baseUrl}/products/pet-care`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
        { url: `${baseUrl}/calculator`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
        { url: `${baseUrl}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    ];

    const productRoutes: MetadataRoute.Sitemap = PRODUCTS.map((product) => ({
        url: `${baseUrl}/product/${product.id}`,
        lastModified: now,
        changeFrequency: 'weekly',
        priority: product.isBestSeller || product.isNew ? 0.9 : 0.8,
    }));

    return [...staticRoutes, ...productRoutes];
}
