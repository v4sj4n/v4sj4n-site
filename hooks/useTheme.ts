"use client";

import { useCallback, useEffect, useState } from "react";

export type Theme = "light" | "dark";

export interface ToggleCoords {
	x: number;
	y: number;
}

let sharedTransition: ViewTransition | null = null;
let keydownConsumerCount = 0;

function performToggleTheme(coords?: ToggleCoords) {
	if (sharedTransition) return;

	const isDark = document.documentElement.classList.contains("dark");
	const nextTheme: Theme = isDark ? "light" : "dark";
	const prefersReducedMotion = window.matchMedia(
		"(prefers-reduced-motion: reduce)",
	).matches;

	const applyDomTheme = () => {
		document.documentElement.classList.toggle("dark", nextTheme === "dark");
		try {
			localStorage.setItem("theme", nextTheme);
		} catch {
			// Ignore storage errors in private/restricted contexts.
		}
	};

	if (!document.startViewTransition || prefersReducedMotion) {
		applyDomTheme();
		return;
	}

	const x = coords?.x ?? window.innerWidth / 2;
	const y = coords?.y ?? window.innerHeight / 2;
	const endRadius = Math.hypot(
		Math.max(x, window.innerWidth - x),
		Math.max(y, window.innerHeight - y),
	);

	document.documentElement.classList.add("theme-switching");

	let transition: ViewTransition;
	try {
		transition = document.startViewTransition(() => {
			applyDomTheme();
		});
	} catch {
		document.documentElement.classList.remove("theme-switching");
		applyDomTheme();
		return;
	}
	sharedTransition = transition;

	const cleanup = () => {
		if (sharedTransition === transition) {
			sharedTransition = null;
		}
		document.documentElement.classList.remove("theme-switching");
	};

	transition.ready
		.then(() => {
			if (sharedTransition !== transition) return;
			document.documentElement.animate(
				{
					clipPath: [
						`circle(0px at ${x}px ${y}px)`,
						`circle(${endRadius}px at ${x}px ${y}px)`,
					],
				},
				{
					duration: 750,
					easing: "cubic-bezier(0.22, 1, 0.36, 1)",
					pseudoElement: "::view-transition-new(root)",
				},
			);
		})
		.catch(() => {
			// Transition aborted or skipped — cleanup below still runs.
		});

	transition.finished.then(cleanup, cleanup);
}

function handleGlobalKeyDown(e: KeyboardEvent) {
	if (e.repeat) return;
	const key = typeof e.key === "string" ? e.key.toLowerCase() : "";
	if (key !== "d" || e.metaKey || e.ctrlKey || e.altKey) {
		return;
	}

	const target = e.target;
	if (
		target instanceof HTMLElement &&
		(target.tagName === "INPUT" ||
			target.tagName === "TEXTAREA" ||
			target.tagName === "SELECT" ||
			target.isContentEditable ||
			target.getAttribute("role") === "textbox")
	) {
		return;
	}

	e.preventDefault();
	performToggleTheme();
}

export function useTheme() {
	const [theme, setThemeState] = useState<Theme>("dark");
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
		const syncFromDom = () => {
			setThemeState(
				document.documentElement.classList.contains("dark") ? "dark" : "light",
			);
		};
		syncFromDom();

		const observer = new MutationObserver(syncFromDom);
		observer.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ["class"],
		});

		if (keydownConsumerCount === 0) {
			window.addEventListener("keydown", handleGlobalKeyDown);
		}
		keydownConsumerCount += 1;

		return () => {
			observer.disconnect();
			keydownConsumerCount = Math.max(0, keydownConsumerCount - 1);
			if (keydownConsumerCount === 0) {
				window.removeEventListener("keydown", handleGlobalKeyDown);
			}
		};
	}, []);

	const toggleTheme = useCallback((coords?: ToggleCoords) => {
		performToggleTheme(coords);
	}, []);

	const setTheme = useCallback((newTheme: Theme) => {
		setThemeState(newTheme);
		document.documentElement.classList.toggle("dark", newTheme === "dark");
		try {
			localStorage.setItem("theme", newTheme);
		} catch {
			// Ignore storage errors.
		}
	}, []);

	return { theme, setTheme, toggleTheme, mounted };
}
