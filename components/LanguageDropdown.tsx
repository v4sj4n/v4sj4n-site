"use client";

import { AnimatePresence, motion } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { LOCALES } from "@/lib/locales";
import { appleSpringSnappy } from "@/lib/motion";

interface Props {
	currentLocale?: string;
}

export function LanguageDropdown({ currentLocale }: Props) {
	const defaultLocale = useLocale();
	const activeLocale = currentLocale || defaultLocale;
	const [isOpen, setIsOpen] = useState(false);
	const [query, setQuery] = useState("");
	const [searchOpen, setSearchOpen] = useState(false);
	const dropdownRef = useRef<HTMLDivElement>(null);
	const listRef = useRef<HTMLDivElement>(null);
	const selectedItemRef = useRef<HTMLButtonElement>(null);
	const pathname = usePathname();
	const router = useRouter();

	const current = LOCALES.find((l) => l.code === activeLocale) || LOCALES[0];
	const q = query.trim().toLowerCase();
	const visibleLocales = q
		? LOCALES.filter(
				(l) =>
					l.nativeName.toLowerCase().includes(q) ||
					l.name.toLowerCase().includes(q) ||
					l.code.toLowerCase().includes(q),
			)
		: LOCALES;

	// Close on click outside or Escape
	useEffect(() => {
		if (!isOpen) return;
		function handleClickOutside(event: MouseEvent) {
			if (
				dropdownRef.current &&
				!dropdownRef.current.contains(event.target as Node)
			) {
				setIsOpen(false);
				setSearchOpen(false);
				setQuery("");
			}
		}
		function handleKeyDown(event: KeyboardEvent) {
			if (event.key === "Escape") {
				setIsOpen(false);
				setSearchOpen(false);
				setQuery("");
			}
		}
		document.addEventListener("mousedown", handleClickOutside);
		document.addEventListener("keydown", handleKeyDown);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
			document.removeEventListener("keydown", handleKeyDown);
		};
	}, [isOpen]);

	// Scroll the selected language into view once on open. Instant,
	// container-only scroll: smooth scrollIntoView re-fires under StrictMode
	// and can tug the whole page, which reads as the popover blinking.
	useEffect(() => {
		if (!isOpen || query.trim()) return;
		const list = listRef.current;
		const selected = selectedItemRef.current;
		if (!list || !selected) return;
		const listRect = list.getBoundingClientRect();
		const selectedRect = selected.getBoundingClientRect();
		if (selectedRect.top < listRect.top) {
			list.scrollTop += selectedRect.top - listRect.top;
		} else if (selectedRect.bottom > listRect.bottom) {
			list.scrollTop += selectedRect.bottom - listRect.bottom;
		}
	}, [isOpen, query]);

	const handleSelect = (code: string) => {
		setIsOpen(false);
		setSearchOpen(false);
		setQuery("");
		if (code === activeLocale) return;

		const hash = typeof window !== "undefined" ? window.location.hash : "";
		const segments = (pathname || "").split("/").filter(Boolean);

		if (segments.length > 0 && LOCALES.some((l) => l.code === segments[0])) {
			segments[0] = code;
			router.push(`/${segments.join("/")}/${hash}`);
		} else {
			router.push(`/${code}/${hash}`);
		}
	};

	return (
		<div className="relative" ref={dropdownRef}>
			{/* Trigger Button */}
			<motion.button
				type="button"
				onClick={() => setIsOpen((prev) => !prev)}
				whileTap={{ scale: 0.96 }}
				aria-expanded={isOpen}
				aria-haspopup="listbox"
				aria-label={`Change language, current is ${current.name}`}
				className="nav-button flex h-10 items-center justify-center gap-2 px-4 text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--c-accent)]"
			>
				<span className="symbol" style={{ fontSize: 20 }} aria-hidden="true">
					language
				</span>
				<span className="hidden max-w-28 truncate text-sm font-medium normal-case tracking-normal sm:inline">
					{current.nativeName}
				</span>
				<span className="text-xs font-medium uppercase tracking-[0.08em] sm:hidden">
					{current.code}
				</span>
				<span
					className={`symbol dropdown-icon ${isOpen ? "dropdown-open" : ""}`}
					style={{ fontSize: 18 }}
					aria-hidden="true"
				>
					keyboard_arrow_down
				</span>
			</motion.button>

			{/* Scrollable Popover */}
			<AnimatePresence>
				{isOpen && (
					<motion.div
						initial={{ opacity: 0, scale: 0.95, y: -4 }}
						animate={{ opacity: 1, scale: 1, y: 0 }}
						exit={{ opacity: 0, scale: 0.95, y: -4 }}
						transition={appleSpringSnappy}
						className="absolute right-0 top-full z-50 mt-2 w-60 overflow-hidden rounded-2xl border border-[var(--c-line)] bg-[var(--c-main)] p-1.5 shadow-[0_1px_3px_rgba(22,56,44,0.18)] backdrop-blur-xl dark:border-white/10 dark:bg-[var(--c-card)]"
						role="listbox"
						aria-label="Select language"
					>
						<div className="mb-1 flex items-center justify-between border-b border-[var(--c-line)] py-1 pr-1 pl-3 dark:border-white/10">
							<span className="py-1 text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--c-muted)] dark:text-[var(--c-muted)]">
								Languages ({LOCALES.length})
							</span>
							<button
								type="button"
								onClick={() => {
									setSearchOpen((prev) => !prev);
									setQuery("");
								}}
								aria-expanded={searchOpen}
								aria-label={searchOpen ? "Close search" : "Search languages"}
								className="flex size-8 items-center justify-center rounded-full text-[var(--c-muted)] transition-all duration-150 hover:bg-[var(--c-card-high)] hover:text-[var(--c-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--c-accent)] dark:text-[var(--c-muted)] dark:hover:bg-white/10 dark:hover:text-[var(--c-ink)]"
							>
								<span
									className="symbol"
									style={{ fontSize: 18 }}
									aria-hidden="true"
								>
									{searchOpen ? "close" : "search"}
								</span>
							</button>
						</div>

						<AnimatePresence initial={false}>
							{searchOpen && (
								<motion.div
									initial={{ height: 0, opacity: 0 }}
									animate={{ height: "auto", opacity: 1 }}
									exit={{ height: 0, opacity: 0 }}
									transition={{ duration: 0.2, ease: "easeOut" }}
									className="overflow-hidden"
								>
									<div className="p-1.5 pb-0.5">
										<label className="flex items-center gap-2 rounded-lg border border-[var(--c-line-strong)] bg-[var(--c-card)] px-3 py-2 transition-all duration-150 focus-within:border-[var(--c-accent)] focus-within:shadow-[0_0_0_2px_var(--c-accent)] dark:border-white/20 dark:bg-[var(--c-card-high)]">
											<span className="sr-only">Search languages</span>
											<input
												value={query}
												onChange={(e) => setQuery(e.target.value)}
												placeholder="Search languages"
												className="w-full bg-transparent text-sm text-[var(--c-ink)] placeholder:text-[var(--c-muted)] focus:outline-none dark:text-[var(--c-ink)] dark:placeholder:text-[var(--c-muted)]"
											/>
											{query ? (
												<button
													type="button"
													onClick={() => setQuery("")}
													aria-label="Clear search"
													className="flex shrink-0 items-center justify-center rounded-full p-0.5 text-[var(--c-muted)] transition-colors duration-150 hover:text-[var(--c-ink)] dark:text-[var(--c-muted)] dark:hover:text-[var(--c-ink)]"
												>
													<span
														className="symbol"
														style={{ fontSize: 16 }}
														aria-hidden="true"
													>
														close
													</span>
												</button>
											) : null}
										</label>
									</div>
								</motion.div>
							)}
						</AnimatePresence>

						<div
							ref={listRef}
							className="scrollbar-thin max-h-60 space-y-0.5 overflow-y-auto p-1.5"
						>
							{visibleLocales.length === 0 ? (
								<p className="px-3 py-6 text-center text-sm text-[var(--c-muted)] dark:text-[var(--c-muted)]">
									No languages found
								</p>
							) : (
								visibleLocales.map((l) => {
									const isSelected = l.code === activeLocale;
									return (
										<button
											key={l.code}
											ref={isSelected ? selectedItemRef : undefined}
											type="button"
											role="option"
											aria-selected={isSelected}
											onClick={() => handleSelect(l.code)}
											className={`flex w-full items-center justify-between gap-2 rounded-full px-3 py-2 text-left text-[14px] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--c-accent)] ${
												isSelected
													? "bg-[var(--c-accent-wash)] font-medium text-[var(--c-accent)] dark:bg-[var(--c-accent)]/20 dark:text-[var(--c-accent-glow)]"
													: "font-normal text-[var(--c-body)] hover:bg-[var(--c-card-high)] hover:text-[var(--c-ink)] dark:text-[var(--c-ink)] dark:hover:bg-white/10 dark:hover:text-[var(--c-ink)]"
											}`}
										>
											<span className="flex min-w-0 items-baseline gap-2">
												<span className="truncate font-medium">
													{l.nativeName}
												</span>
												<span className="shrink-0 text-[12px] text-[var(--c-muted)] dark:text-[var(--c-muted)]">
													{l.name}
												</span>
											</span>
											{isSelected && (
												<span
													className="symbol shrink-0 text-[var(--c-accent)] dark:text-[var(--c-accent-glow)]"
													style={{ fontSize: 18 }}
													aria-hidden="true"
												>
													check
												</span>
											)}
										</button>
									);
								})
							)}
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
}
