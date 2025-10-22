import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const baseUrl = 'https://cozyflame.com' // Replace with actual domain
  
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin/', '/api/', '/thank-you', '/track/'],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  }
}
