"use client";

import { AnimatePresence, motion } from "motion/react";
import { useTranslations } from "next-intl";
import { type ComponentType, type KeyboardEvent, useState } from "react";
import {
	HrSoftwareMockup,
	MomentsMockup,
	OptimoLmsMockup,
	VasChatMockup,
} from "@/components/ProjectMockups";
import { Reveal } from "@/components/Reveal";
import { appleSpringSnappy } from "@/lib/motion";

const projectKeys = ["optimolms", "hrSoftware", "moments", "vaschat"] as const;

type ProjectKey = (typeof projectKeys)[number];

const projectAccents: Record<ProjectKey, string> = {
	optimolms: "var(--c-accent)",
	hrSoftware: "var(--c-accent)",
	moments: "var(--c-accent)",
	vaschat: "var(--c-accent)",
};

const projectTech: Record<ProjectKey, readonly string[]> = {
	optimolms: ["Next.js", "PostgreSQL", "OpenAI"],
	hrSoftware: ["React", "PostgreSQL", "Analytics"],
	moments: ["PostgreSQL", "Supabase", "Next.js"],
	vaschat: ["Next.js", "TypeScript", "OpenAI"],
};

const projectMockups: Record<
	ProjectKey,
	ComponentType<{ accent: string; title: string }>
> = {
	optimolms: OptimoLmsMockup,
	hrSoftware: HrSoftwareMockup,
	moments: MomentsMockup,
	vaschat: VasChatMockup,
};

function ProjectScreenshot({
	projectKey,
	title,
}: {
	projectKey: ProjectKey;
	title: string;
}) {
	const accent = projectAccents[projectKey];
	const Mockup = projectMockups[projectKey];

	return <Mockup accent={accent} title={title} />;
}

function ProjectTab({
	projectKey,
	index,
	isActive,
	onSelect,
}: {
	projectKey: ProjectKey;
	index: number;
	isActive: boolean;
	onSelect: () => void;
}) {
	const t = useTranslations("projects");
	const title = t(`items.${projectKey}.title`);

	return (
		<button
			type="button"
			role="tab"
			id={`tab-${projectKey}`}
			aria-selected={isActive}
			aria-controls={`panel-${projectKey}`}
			tabIndex={isActive ? 0 : -1}
			onClick={onSelect}
			className={`relative flex h-8 shrink-0 cursor-pointer items-center gap-2 rounded-[8px] px-3 text-[0.8125rem] transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--c-focus)] ${
				isActive
					? "bg-[var(--c-active)] font-medium text-[var(--c-ink)]"
					: "text-[var(--c-muted)] hover:bg-[var(--c-hover)] hover:text-[var(--c-ink)]"
			}`}
		>
			<span
				className={`font-mono text-[10px] tabular-nums ${isActive ? "text-[var(--c-accent-ink)]" : "text-[var(--c-faint)]"}`}
				aria-hidden
			>
				{String(index + 1).padStart(2, "0")}
			</span>
			<span className="whitespace-nowrap tracking-[-0.01em]">{title}</span>
		</button>
	);
}

function ProjectPanel({ projectKey }: { projectKey: ProjectKey }) {
	const t = useTranslations("projects");
	const title = t(`items.${projectKey}.title`);
	const description = t(`items.${projectKey}.description`);
	const askAbout = t("askAbout");
	const askPrefill = t("askPrefill", { title });
	const tech = projectTech[projectKey];

	const handleAskClick = () => {
		window.dispatchEvent(
			new CustomEvent("contact-prefill", { detail: { message: askPrefill } }),
		);
		try {
			localStorage.setItem(
				"contact-draft",
				JSON.stringify({ name: "", email: "", message: askPrefill }),
			);
		} catch {
			// Storage full or blocked — the link still navigates.
		}
	};

	return (
		<motion.div
			key={projectKey}
			role="tabpanel"
			id={`panel-${projectKey}`}
			aria-labelledby={`tab-${projectKey}`}
			tabIndex={0}
			initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
			animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
			exit={{ opacity: 0, y: -6, filter: "blur(2px)" }}
			transition={appleSpringSnappy}
			className="space-y-2 sm:space-y-4"
		>
			<div className="px-3 pt-3 sm:px-6 sm:pt-6 md:px-8 md:pt-8">
				<ProjectScreenshot projectKey={projectKey} title={title} />
			</div>

			<div className="space-y-3 px-4 py-5 sm:space-y-4 sm:px-6 sm:py-6 md:px-8 md:py-8">
				<h3 className="agy-head text-xl sm:text-2xl md:text-3xl">{title}</h3>
				<p className="body-copy text-pretty text-sm leading-relaxed sm:text-[0.9375rem] md:text-base">
					{description}
				</p>


				<div className="flex flex-wrap items-center gap-2 pt-1">
					{tech.map((item) => (
						<span
							key={item}
							className="code-chip inline-flex items-center font-mono text-[11px] text-muted-foreground sm:text-xs"
						>
							{item}
						</span>
					))}
				</div>

				<div className="pt-1">
					{/* biome-ignore lint/a11y/useValidAnchor: genuine navigation to #contact; onClick only prefills the draft */}
					<a
						href="#contact"
						onClick={handleAskClick}
						className="arrow-link text-sm font-medium text-[var(--c-accent)] hover:text-[var(--c-accent-ink)]"
						aria-label={`${askAbout}: ${title}`}
					>
						{askAbout}
					</a>
				</div>
			</div>
		</motion.div>
	);
}

export function ProjectsSection() {
	const t = useTranslations("projects");
	const [activeKey, setActiveKey] = useState<ProjectKey>("optimolms");

	const handleTabListKeyDown = (e: KeyboardEvent) => {
		const currentIndex = projectKeys.indexOf(activeKey);
		let nextIndex: number | null = null;
		if (e.key === "ArrowRight")
			nextIndex = (currentIndex + 1) % projectKeys.length;
		else if (e.key === "ArrowLeft")
			nextIndex = (currentIndex - 1 + projectKeys.length) % projectKeys.length;
		else if (e.key === "Home") nextIndex = 0;
		else if (e.key === "End") nextIndex = projectKeys.length - 1;
		if (nextIndex === null) return;
		e.preventDefault();
		const nextKey = projectKeys[nextIndex];
		setActiveKey(nextKey);
		document.getElementById(`tab-${nextKey}`)?.focus();
	};

	return (
		<section id="projects" className="py-16 md:py-24">
			<div className="section-container">
				<div className="mb-12 md:mb-16">
					<Reveal delay={0.08}>
						<p className="g-eyebrow">{t("label")}</p>
						<h2 className="agy-head mt-4 max-w-2xl text-4xl md:text-5xl lg:text-6xl">
							{t("title")}{" "}
							<span className="text-muted-foreground">{t("titleAccent")}</span>
						</h2>
					</Reveal>
				</div>

				<Reveal delay={0.12}>
					<div className="feature-media overflow-hidden border border-border bg-card leading-normal">
						<div
							role="tablist"
							aria-label={t("label")}
							aria-orientation="horizontal"
							onKeyDown={handleTabListKeyDown}
							className="flex items-center border-b border-border px-2 py-2 sm:px-3"
						>
							<div className="tab-scroll flex min-w-0 flex-1 items-center gap-1 overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
								{projectKeys.map((key, index) => (
									<ProjectTab
										key={key}
										projectKey={key}
										index={index}
										isActive={activeKey === key}
										onSelect={() => setActiveKey(key)}
									/>
								))}
							</div>
						</div>

						<div>
							<AnimatePresence mode="wait" initial={false}>
								<ProjectPanel key={activeKey} projectKey={activeKey} />
							</AnimatePresence>
						</div>
					</div>
				</Reveal>
			</div>
		</section>
	);
}
