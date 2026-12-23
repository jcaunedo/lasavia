import wordmark from "./images/wordmark.svg";

/**
 * The splash page: La Savia's wordmark centered on the brand yellow. Static and
 * visual only; the app decides when to show it and what comes next.
 * Figma origin: Untitled → splash-page.
 */
function Splash() {
	return (
		<main className='flex min-h-dvh items-center justify-center bg-brand'>
			<h1>
				{/* Bodoni Moda outlines, generated to match Figma: see DESIGN.md → "La Savia wordmark". */}
				<img src={wordmark} alt='La Savia' className='h-auto max-w-full' />
			</h1>
		</main>
	);
}

export { Splash };
