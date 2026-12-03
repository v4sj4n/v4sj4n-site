"use client";

import {
	motion,
	useReducedMotion,
	useScroll,
	useTransform,
} from "motion/react";
import { useRef } from "react";

// GSAP Power4 / Expo out curve: fast initial launch, velvety deceleration tail.
export const gsapExpoOut = [0.19, 1, 0.22, 1] as const;

export function HeroStage({
	title,
	titleAccent,
	description,
	resumeLabel,
	contactLabel,
}: {
	title: string;
	titleAccent: string;
	description: string;
	resumeLabel: string;
	contactLabel: string;
}) {
	const prefersReduced = useReducedMotion() ?? false;
	const heroRef = useRef<HTMLElement>(null);
	const { scrollYProgress } = useScroll({
		target: heroRef,
		offset: ["start start", "end start"],
	});

	const y = useTransform(
		scrollYProgress,
		[0, 1],
		[0, prefersReduced ? 0 : -84],
	);
	const scale = useTransform(
		scrollYProgress,
		[0, 1],
		[1, prefersReduced ? 1 : 0.94],
	);
	const opacity = useTransform(
		scrollYProgress,
		[0, 0.72],
		[1, prefersReduced ? 1 : 0],
	);

	return (
		<section ref={heroRef} id="top" className="studio-hero">
			<motion.div
				style={{ y, scale, opacity }}
				className="studio-wrap studio-hero-inner"
			>
				<h1 className="studio-display">
					<span className="apple-mask">
						<motion.span
							className="apple-mask-line origin-bottom-left"
							initial={
								prefersReduced ? false : { y: "115%", rotate: 1.8, opacity: 0 }
							}
							animate={{ y: "0%", rotate: 0, opacity: 1 }}
							transition={{ duration: 0.95, ease: gsapExpoOut, delay: 0.04 }}
						>
							{title}
						</motion.span>
					</span>{" "}
					<span className="apple-mask">
						<motion.span
							className="apple-mask-line studio-display-accent origin-bottom-left"
							initial={
								prefersReduced ? false : { y: "115%", rotate: 1.8, opacity: 0 }
							}
							animate={{ y: "0%", rotate: 0, opacity: 1 }}
							transition={{ duration: 0.95, ease: gsapExpoOut, delay: 0.14 }}
						>
							{titleAccent}
						</motion.span>
					</span>
				</h1>

				<motion.p
					className="studio-lede"
					initial={prefersReduced ? false : { y: 24, opacity: 0 }}
					animate={{ y: 0, opacity: 1 }}
					transition={{ duration: 0.85, ease: gsapExpoOut, delay: 0.24 }}
				>
					{description}
				</motion.p>

				<motion.div
					className="studio-actions"
					initial={prefersReduced ? false : { y: 20, opacity: 0, scale: 0.96 }}
					animate={{ y: 0, opacity: 1, scale: 1 }}
					transition={{ duration: 0.75, ease: gsapExpoOut, delay: 0.34 }}
				>
					<a
						href="/resume.pdf"
						target="_blank"
						rel="noopener noreferrer"
						className="studio-cta"
					>
						<span>{resumeLabel}</span>
						<span aria-hidden>↗</span>
					</a>
					<a href="#contact" className="studio-cta-secondary">
						{contactLabel}
					</a>
				</motion.div>
			</motion.div>
		</section>
	);
}

export function AppleReveal({
	children,
	delay = 0,
	className,
}: {
	children: React.ReactNode;
	delay?: number;
	className?: string;
}) {
	const prefersReduced = useReducedMotion() ?? false;

	return (
		<motion.div
			className={className}
			initial={prefersReduced ? false : { y: 32, opacity: 0 }}
			whileInView={{ y: 0, opacity: 1 }}
			viewport={{ once: true, amount: 0.16 }}
			transition={{ duration: 0.85, ease: gsapExpoOut, delay }}
		>
			{children}
		</motion.div>
	);
}

const staggerContainer = {
	hidden: {},
	show: {
		transition: {
			staggerChildren: 0.065,
		},
	},
};

const staggerChild = {
	hidden: { y: 26, opacity: 0 },
	show: {
		y: 0,
		opacity: 1,
		transition: { duration: 0.72, ease: gsapExpoOut },
	},
};

export function GsapStaggerList({
	children,
	className,
}: {
	children: React.ReactNode;
	className?: string;
}) {
	const prefersReduced = useReducedMotion() ?? false;

	return (
		<motion.ul
			className={className}
			variants={staggerContainer}
			initial={prefersReduced ? "show" : "hidden"}
			whileInView="show"
			viewport={{ once: true, amount: 0.2 }}
		>
			{children}
		</motion.ul>
	);
}

export function GsapStaggerItem({ children }: { children: React.ReactNode }) {
	return <motion.li variants={staggerChild}>{children}</motion.li>;
}
