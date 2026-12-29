import Link from 'next/link'
import PageSection from '../shared/PageSection'
import SectionTitle from '../shared/SectionTitle'

export default function About() {
	return (
		<PageSection id="about">
			<SectionTitle title="about" />
			<div className="text-foreground-secondary space-y-4 text-start">
				<p>
					I am a fullstack developer based in Ankara, Turkey, experienced in modern web development.
					At{' '}
					<Link
						href="https://recruspace.com"
						target="_blank"
						rel="noopener noreferrer"
						className="hover:text-foreground underline"
					>
						Recruspace
					</Link>
					, I primarily work on frontend development using Next.js. In my free time, I build web &
					desktop applications or explore other areas of technology.
				</p>
				<p>
					I am currently working on contract-based side projects. If you have a project in mind,{' '}
					<Link href="mailto:bursaorhann@gmail.com" className="hover:text-foreground underline">
						email
					</Link>{' '}
					me.
				</p>
				<p>
					I also like sudoku,{' '}
					<Link
						href="https://sudoku.orhanbursa.com"
						target="_blank"
						rel="noopener noreferrer"
						className="hover:text-foreground underline"
					>
						click
					</Link>{' '}
					here if you want to play.
				</p>
			</div>
		</PageSection>
	)
}
