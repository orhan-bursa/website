import About from '@/components/sections/About'
import Hero from '@/components/sections/Hero'
import Projects from '@/components/sections/Projects'
import TechStack from '@/components/sections/TechStack'

const jsonLd = {
	'@context': 'https://schema.org',
	'@type': 'ProfilePage',
	mainEntity: {
		'@type': 'Person',
		name: 'Orhan Bursa',
		jobTitle: 'Fullstack Developer',
		description:
			'Fullstack software developer based in Ankara, Turkey, experienced in modern web and desktop application development.',
		url: 'https://orhanbursa.com',
		image: 'https://orhanbursa.com/logofull.png',
		email: 'mailto:bursaorhann@gmail.com',
		address: {
			'@type': 'PostalAddress',
			addressLocality: 'Ankara',
			addressCountry: 'TR'
		},
		worksFor: {
			'@type': 'Organization',
			name: 'Recruspace',
			url: 'https://recruspace.com'
		},
		knowsAbout: [
			'JavaScript',
			'TypeScript',
			'Next.js',
			'React',
			'Vite',
			'Tailwind CSS',
			'Node.js',
			'NestJS',
			'Python',
			'Django',
			'C#',
			'.NET',
			'PostgreSQL',
			'MongoDB',
			'Supabase',
			'Electron',
			'Docker',
			'AWS',
			'Cloudflare'
		],
		sameAs: [
			'https://github.com/orhan-bursa/',
			'https://www.linkedin.com/in/orhanbursa/',
			'https://x.com/orhanbursadev',
			'https://bsky.app/profile/orhanbursadev.bsky.social',
			'https://www.youtube.com/@orhanbursadev'
		]
	}
}

export default function Home() {
	return (
		<div className="bg-background flex h-full min-h-screen w-full flex-col items-center pt-20 text-center">
			<script
				type="application/ld+json"
				dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
			/>
			<div className="mx-auto max-w-3xl">
				<Hero />
				<About />
				<TechStack />
				<Projects />
			</div>
		</div>
	)
}
