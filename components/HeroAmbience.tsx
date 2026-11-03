// Quiet atmosphere for the hero: a soft teal glow anchoring the code
// card. Decorative only; the slow glow drift stops under
// prefers-reduced-motion.
export function HeroAmbience() {
	return (
		<div
			className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
			aria-hidden="true"
		>
			<div className="hero-glow" />
			<div className="hero-horizon" />
		</div>
	);
}
