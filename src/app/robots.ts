import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/admin/', '/dashboard/', '/client/', '/developer/'],
      },
    ],
    sitemap: 'https://archion.io/sitemap.xml',
  };
}
