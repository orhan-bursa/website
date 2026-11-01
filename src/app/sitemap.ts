import type { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
	return [
		{
			url: 'https://orhanbursa.com',
			lastModified: new Date(),
			changeFrequency: 'monthly',
			priority: 1
		}
	]
}

