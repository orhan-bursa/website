import type { Metadata } from 'next'
import { Geist, Oswald } from 'next/font/google'
import './globals.css'
import Footer from '@/components/sections/Footer'

const fontAlt = Oswald({
	variable: '--font-alt',
	subsets: ['latin']
})

const fontMain = Geist({
	variable: '--font-main',
	weight: ['400', '500', '600', '700'],
	style: ['normal'],
	subsets: ['latin'],
	display: 'swap'
})

export const metadata: Metadata = {
	metadataBase: new URL('https://orhanbursa.com'),
	title: 'Orhan Bursa | Fullstack Developer & App Builder',
	description:
		'Orhan Bursa is a fullstack software developer based in Ankara, Turkey, specializing in Next.js, TypeScript, React, and modern web & desktop applications.',
	keywords: [
		'Orhan Bursa',
		'Fullstack Developer',
		'Software Engineer',
		'Next.js Developer',
		'React Developer',
		'TypeScript',
		'Frontend Developer',
		'Web Developer',
		'Ankara'
	],
	authors: [{ name: 'Orhan Bursa', url: 'https://orhanbursa.com' }],
	creator: 'Orhan Bursa',
	alternates: {
		canonical: '/'
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-video-preview': -1,
			'max-image-preview': 'large',
			'max-snippet': -1
		}
	},
	openGraph: {
		type: 'website',
		locale: 'en_US',
		url: 'https://orhanbursa.com',
		siteName: 'Orhan Bursa',
		title: 'Orhan Bursa | Fullstack Developer & App Builder',
		description:
			'Orhan Bursa is a fullstack software developer based in Ankara, Turkey, specializing in Next.js, TypeScript, React, and modern web & desktop applications.',
		images: [
			{
				url: '/logofull.png',
				alt: 'Orhan Bursa | Fullstack Developer & App Builder'
			}
		]
	},
	twitter: {
		card: 'summary_large_image',
		title: 'Orhan Bursa | Fullstack Developer & App Builder',
		description:
			'Orhan Bursa is a fullstack software developer based in Ankara, Turkey, specializing in Next.js, TypeScript, React, and modern web & desktop applications.',
		creator: '@orhanbursadev',
		images: ['/logofull.png']
	},
	icons: {
		icon: [
			{ url: '/favicon.ico' },
			{ url: '/logo32x32.ico', sizes: '32x32', type: 'image/x-icon' },
			{ url: '/logo64x64.ico', sizes: '64x64', type: 'image/x-icon' },
			{ url: '/logo128x128.ico', sizes: '128x128', type: 'image/x-icon' },
			{ url: '/logo256x256.ico', sizes: '256x256', type: 'image/x-icon' }
		],
		apple: [{ url: '/logo.png' }]
	}
}

export default function RootLayout({
	children
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html lang="en">
			<body className={`${fontMain.variable} ${fontAlt.variable} font-main px-4 antialiased`}>
				<main>{children}</main>
				<Footer />
			</body>
		</html>
	)
}
