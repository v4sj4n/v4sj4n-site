"use client";

import {
	ArrowUp,
	BookOpen,
	Briefcase,
	Calendar,
	CheckCircle2,
	KeyRound,
	MessageSquare,
	Sparkles,
	Users,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useTranslations } from "next-intl";
import { useState } from "react";

// GSAP Power4 / Expo out curve
const gsapExpoOut = [0.19, 1, 0.22, 1] as const;

const panelContainerVariants = {
	enter: { opacity: 1 },
	center: {
		opacity: 1,
		transition: {
			staggerChildren: 0.055,
		},
	},
	exit: {
		opacity: 0,
		y: -8,
		transition: { duration: 0.16, ease: "easeOut" as const },
	},
};

const copyItemVariants = {
	enter: (dir: number) => ({ opacity: 0, y: 18, x: dir * 14 }),
	center: {
		opacity: 1,
		y: 0,
		x: 0,
		transition: { duration: 0.52, ease: gsapExpoOut },
	},
	exit: { opacity: 0 },
};

const visualCurtainVariants = {
	enter: (dir: number) => ({
		opacity: 0,
		x: dir * 24,
		scale: 1.025,
		clipPath: "inset(0% 0% 10% 0%)",
	}),
	center: {
		opacity: 1,
		x: 0,
		scale: 1,
		clipPath: "inset(0% 0% 0% 0%)",
		transition: { duration: 0.58, ease: gsapExpoOut },
	},
	exit: { opacity: 0 },
};

export type WorkItem = {
	key: "optimolms" | "hrSoftware" | "moments" | "vaschat";
	title: string;
	description: string;
	outcome: string;
	tech: string;
};

function OptimoLmsView() {
	const t = useTranslations("projects.mockups.optimolms");
	const courses = [t("courses.0"), t("courses.1"), t("courses.2")];
	const [activeCourse, setActiveCourse] = useState(0);

	return (
		<div className="mockup-shell">
			<div className="mockup-topbar">
				<span className="mockup-dot" />
				<span className="mockup-topbar-title">optimolms.app / courses</span>
			</div>
			<div className="mockup-body mockup-split">
				<aside className="mockup-sidebar">
					<p className="mockup-side-label">Courses</p>
					{courses.map((course, idx) => (
						<button
							key={course}
							type="button"
							onClick={() => setActiveCourse(idx)}
							className={`mockup-side-item ${idx === activeCourse ? "is-selected" : ""}`}
						>
							<BookOpen className="size-3.5 shrink-0" />
							<span className="truncate">{course}</span>
						</button>
					))}
				</aside>

				<div className="mockup-main">
					<div className="mockup-card-head">
						<span className="mockup-title-sm">{courses[activeCourse]}</span>
						<span className="mockup-meta-sm">Ch. 4</span>
					</div>

					<div className="mockup-highlight-box">
						<div className="mockup-highlight-head">
							<Sparkles className="size-3.5 shrink-0" />
							<span>{t("aiSummary")}</span>
						</div>
						<ul className="mockup-bullets">
							<li>
								Cellular respiration converts glucose into usable ATP across
								three stages.
							</li>
							<li>
								Glycolysis occurs in the cytosol without requiring oxygen.
							</li>
						</ul>
					</div>

					<div className="mockup-input-bar">
						<span className="mockup-input-placeholder">
							{t("askPlaceholder")}
						</span>
						<span className="mockup-send-btn" aria-hidden>
							<ArrowUp className="size-3.5" />
						</span>
					</div>
				</div>
			</div>
		</div>
	);
}

function HrSoftwareView() {
	const t = useTranslations("projects.mockups.hrSoftware");

	return (
		<div className="mockup-shell">
			<div className="mockup-topbar">
				<span className="mockup-dot" />
				<span className="mockup-topbar-title">hr.internal / overview</span>
			</div>
			<div className="mockup-body mockup-stack">
				<div className="mockup-kpi-row">
					<div className="mockup-kpi">
						<span className="mockup-meta-sm">{t("employees")}</span>
						<strong className="mockup-kpi-val">142</strong>
					</div>
					<div className="mockup-kpi">
						<span className="mockup-meta-sm">{t("openRoles")}</span>
						<strong className="mockup-kpi-val is-accent">6</strong>
					</div>
					<div className="mockup-kpi">
						<span className="mockup-meta-sm">{t("attendance")}</span>
						<strong className="mockup-kpi-val">98.4%</strong>
					</div>
				</div>

				<div className="mockup-kanban">
					<div className="mockup-col">
						<span className="mockup-col-head">{t("applied")}</span>
						<div className="mockup-card-mini">
							<strong>Elena R.</strong>
							<span>Frontend Eng.</span>
						</div>
						<div className="mockup-card-mini">
							<strong>Marco T.</strong>
							<span>Product Design</span>
						</div>
					</div>
					<div className="mockup-col">
						<span className="mockup-col-head">{t("interview")}</span>
						<div className="mockup-card-mini is-accent">
							<strong>Sarah M.</strong>
							<span>Backend Eng.</span>
						</div>
					</div>
					<div className="mockup-col">
						<span className="mockup-col-head">{t("offer")}</span>
						<div className="mockup-card-mini">
							<strong>David K.</strong>
							<span>QA Lead</span>
						</div>
					</div>
				</div>

				<div className="mockup-feed-row">
					<CheckCircle2 className="size-3.5 shrink-0 text-[var(--s-accent)]" />
					<span>{t("notifications.0")}</span>
					<span className="mockup-feed-sep">·</span>
					<span>{t("notifications.1")}</span>
				</div>
			</div>
		</div>
	);
}

function MomentsView() {
	const t = useTranslations("projects.mockups.moments");
	const groups = [t("groups.0"), t("groups.1"), t("groups.2")];
	const [activeGroup, setActiveGroup] = useState(0);

	return (
		<div className="mockup-shell">
			<div className="mockup-topbar">
				<span className="mockup-dot" />
				<span className="mockup-topbar-title">moments.social / timeline</span>
			</div>
			<div className="mockup-body mockup-split">
				<aside className="mockup-sidebar">
					<p className="mockup-side-label">Groups</p>
					{groups.map((group, idx) => (
						<button
							key={group}
							type="button"
							onClick={() => setActiveGroup(idx)}
							className={`mockup-side-item ${idx === activeGroup ? "is-selected" : ""}`}
						>
							<Users className="size-3.5 shrink-0" />
							<span className="truncate">{group}</span>
						</button>
					))}
				</aside>

				<div className="mockup-main">
					<div className="mockup-card-head">
						<span className="mockup-title-sm">{groups[activeGroup]}</span>
						<span className="mockup-meta-sm">
							{t("memoryCount", { count: 24 + activeGroup * 8 })}
						</span>
					</div>

					<div className="mockup-timeline">
						<div className="mockup-moment-card">
							<div className="mockup-moment-photo" aria-hidden>
								<Calendar className="size-5 opacity-70" />
							</div>
							<div className="mockup-moment-text">
								<strong>Golden hour at the coast</strong>
								<span>Added by Alex · 2h ago</span>
							</div>
						</div>
						<div className="mockup-moment-note">
							<span>“Saved the full shared album here for everyone.”</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

function VasChatView() {
	const t = useTranslations("projects.mockups.vaschat");
	const chats = [t("chats.0"), t("chats.1"), t("chats.2")];
	const models = ["Gemini Neon", "Gemini Carbon", "Gemini Hydrogen"];
	const [activeModel, setActiveModel] = useState(0);

	return (
		<div className="mockup-shell">
			<div className="mockup-topbar">
				<span className="mockup-dot" />
				<span className="mockup-topbar-title">vaschat.dev / workspace</span>
				<span className="mockup-key-indicator">
					<KeyRound className="size-3" />
					<span>{t("api")}</span>
				</span>
			</div>
			<div className="mockup-body mockup-split">
				<aside className="mockup-sidebar">
					<p className="mockup-side-label">Threads</p>
					{chats.map((chat, idx) => (
						<div
							key={chat}
							className={`mockup-side-item ${idx === 0 ? "is-selected" : ""}`}
						>
							<MessageSquare className="size-3.5 shrink-0" />
							<span className="truncate">{chat}</span>
						</div>
					))}
				</aside>

				<div className="mockup-main">
					<div className="mockup-model-bar">
						{models.map((model, idx) => (
							<button
								key={model}
								type="button"
								onClick={() => setActiveModel(idx)}
								className={`mockup-model-btn ${idx === activeModel ? "is-selected" : ""}`}
							>
								{model}
							</button>
						))}
					</div>

					<div className="mockup-chat-stream">
						<div className="mockup-bubble-user">
							Split the auth middleware into a pure helper and add tests.
						</div>
						<div className="mockup-bubble-ai">
							Extracted <code>verifySession()</code> using {models[activeModel]}
							. Latency stays under 12ms with zero extra dependencies.
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

function WorkMockup({ itemKey }: { itemKey: WorkItem["key"] }) {
	switch (itemKey) {
		case "optimolms":
			return <OptimoLmsView />;
		case "hrSoftware":
			return <HrSoftwareView />;
		case "moments":
			return <MomentsView />;
		case "vaschat":
			return <VasChatView />;
	}
}

export function SelectedWorkStage({ items }: { items: WorkItem[] }) {
	const [activeIndex, setActiveIndex] = useState(0);
	const [direction, setDirection] = useState(1);
	const prefersReduced = useReducedMotion() ?? false;
	const active = items[activeIndex] ?? items[0];

	const handleSelect = (index: number) => {
		if (index === activeIndex) return;
		setDirection(index > activeIndex ? 1 : -1);
		setActiveIndex(index);
	};

	return (
		<div className="work-stage">
			<div className="work-tabs" role="tablist" aria-label="Selected projects">
				{items.map((item, index) => {
					const isSelected = index === activeIndex;
					return (
						<button
							key={item.key}
							type="button"
							role="tab"
							id={`tab-${item.key}`}
							aria-selected={isSelected}
							aria-controls={`panel-${item.key}`}
							onClick={() => handleSelect(index)}
							className={`work-tab ${isSelected ? "is-active" : ""}`}
						>
							{isSelected && (
								<motion.span
									layoutId="work-tab-pill"
									className="work-tab-pill"
									transition={
										prefersReduced
											? { duration: 0 }
											: { type: "spring", stiffness: 440, damping: 36 }
									}
								/>
							)}
							<span className="work-tab-label">{item.title}</span>
						</button>
					);
				})}
			</div>

			<div className="work-panel-viewport">
				<AnimatePresence mode="popLayout" initial={false} custom={direction}>
					<motion.div
						key={active.key}
						custom={direction}
						variants={panelContainerVariants}
						id={`panel-${active.key}`}
						role="tabpanel"
						aria-labelledby={`tab-${active.key}`}
						className="work-panel"
						initial={prefersReduced ? false : "enter"}
						animate="center"
						exit={prefersReduced ? undefined : "exit"}
					>
						<div className="work-panel-copy">
							<motion.h3
								custom={direction}
								variants={copyItemVariants}
								className="work-panel-title"
							>
								{active.title}
							</motion.h3>
							<motion.p
								custom={direction}
								variants={copyItemVariants}
								className="work-panel-outcome"
							>
								{active.outcome}
							</motion.p>
							<motion.p
								custom={direction}
								variants={copyItemVariants}
								className="work-panel-desc"
							>
								{active.description}
							</motion.p>
							<motion.p
								custom={direction}
								variants={copyItemVariants}
								className="work-panel-tech"
							>
								<Briefcase
									className="size-3.5 shrink-0 opacity-65"
									aria-hidden
								/>
								<span>{active.tech}</span>
							</motion.p>
						</div>
						<motion.div
							custom={direction}
							variants={visualCurtainVariants}
							className="work-panel-visual"
						>
							<WorkMockup itemKey={active.key} />
						</motion.div>
					</motion.div>
				</AnimatePresence>
			</div>
		</div>
	);
}
