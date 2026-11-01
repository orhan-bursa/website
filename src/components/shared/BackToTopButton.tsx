'use client'

export default function BackToTopButton() {
	return (
		<button
			className="hover:text-foreground hover:bg-foreground/20 hover:border-foreground/40 text-foreground/60 h-max w-max cursor-pointer rounded border border-transparent p-0.5 duration-300"
			onClick={() => {
				window.scrollTo({
					top: 0,
					left: 0,
					behavior: 'smooth'
				})
			}}
		>
			&#8593; back to top
		</button>
	)
}
