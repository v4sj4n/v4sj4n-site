"use client";

import {
	motion,
	useMotionValueEvent,
	useReducedMotion,
	useScroll,
} from "motion/react";
import { useEffect, useState } from "react";

const morphEase = [0.19, 1, 0.22, 1] as const;
const trackedSections = ["work", "contact"] as const;

export function FloatingHeader({
	children,
	className,
	innerClassName,
	variant = "studio",
}: {
	children: React.ReactNode;
	className?: string;
	innerClassName?: string;
	variant?: "studio" | "brutal";
}) {
	const prefersReduced = useReducedMotion() ?? false;
	const { scrollY } = useScroll();
	const [hidden, setHidden] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const [activeSection, setActiveSection] = useState<
		"top" | "work" | "contact"
	>("top");

	useMotionValueEvent(scrollY, "change", (latest) => {
		const prev = scrollY.getPrevious() ?? 0;
		setScrolled(latest > 36);

		if (prefersReduced) {
			setHidden(false);
			return;
		}

		if (latest > prev && latest > 120) {
			setHidden(true);
		} else if (latest < prev || latest <= 48) {
			setHidden(false);
		}
	});

	useEffect(() => {
		const sections = trackedSections
			.map((id) => document.getElementById(id))
			.filter((el): el is HTMLElement => el !== null);
		if (sections.length === 0) return;

		const observer = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (!entry.isIntersecting) continue;
					const id = entry.target.id as "work" | "contact";
					setActiveSection(id);
					if (window.location.hash !== `#${id}`) {
						history.replaceState(null, "", `#${id}`);
					}
				}
			},
			{ rootMargin: "-35% 0px -55% 0px", threshold: 0 },
		);

		for (const section of sections) observer.observe(section);

		const clearHashInHero = () => {
			const first = sections[0];
			if (!first) return;
			const firstTop = first.getBoundingClientRect().top + window.scrollY;
			if (window.scrollY < firstTop - window.innerHeight * 0.45) {
				setActiveSection("top");
				if (window.location.hash !== "") {
					history.replaceState(
						null,
						"",
						window.location.pathname + window.location.search,
					);
				}
			}
		};

		clearHashInHero();
		window.addEventListener("scroll", clearHashInHero, { passive: true });

		return () => {
			observer.disconnect();
			window.removeEventListener("scroll", clearHashInHero);
		};
	}, []);

	const isBrutal = variant === "brutal";

	return (
		<motion.header
			initial={false}
			animate={{
				y: hidden ? -104 : scrolled ? 14 : 0,
				opacity: hidden ? 0 : 1,
				scale: hidden ? 0.96 : 1,
			}}
			transition={{ duration: 0.42, ease: morphEase }}
			data-scrolled={scrolled ? "true" : "false"}
			data-active-section={activeSection}
			className={className}
		>
			<motion.div
				initial={false}
				animate={
					prefersReduced
						? undefined
						: {
								maxWidth: scrolled ? "46rem" : isBrutal ? "78rem" : "72rem",
								borderRadius: isBrutal ? "2px" : scrolled ? "9999px" : "0px",
								paddingLeft: scrolled ? "1.35rem" : "clamp(1.25rem, 4vw, 3rem)",
								paddingRight: scrolled
									? "1.15rem"
									: "clamp(1.25rem, 4vw, 3rem)",
								height: scrolled ? "3.5rem" : "4.5rem",
							}
				}
				transition={{ duration: 0.46, ease: morphEase }}
				className={innerClassName}
			>
				{children}
			</motion.div>
		</motion.header>
	);
}
