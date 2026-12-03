import Link from "next/link";
import "./[locale]/paper.css";

export default function NotFound() {
	return (
		<div className="studio flex flex-1 flex-col">
			<header className="studio-header">
				<div className="studio-wrap studio-header-inner">
					<Link href="/" className="studio-brand">
						Vasjan Çupri
					</Link>
				</div>
			</header>

			<main
				id="main"
				className="studio-wrap flex flex-1 flex-col items-center justify-center py-24 text-center"
			>
				<h1 className="studio-display flex flex-col items-center gap-2">
					<span className="text-[clamp(5.5rem,18vw,11rem)] leading-[0.88] tracking-[-0.05em] tabular-nums">
						404
					</span>
					<span className="studio-display-accent">Not found.</span>
				</h1>
				<p className="studio-lede">
					The page you are looking for moved or does not exist.
				</p>
				<div className="studio-actions">
					<Link href="/" className="studio-cta">
						<span>Back to home</span>
						<span aria-hidden>↗</span>
					</Link>
					<Link href="/neo" className="studio-cta-secondary">
						Open Neo edition
					</Link>
				</div>
			</main>
		</div>
	);
}
