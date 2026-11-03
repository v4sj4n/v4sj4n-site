"use client";

import { useTranslations } from "next-intl";
import type { ReactNode } from "react";

type MockupProps = {
	accent: string;
	title: string;
};

/* Shared surface vocabulary — hairlines over boxes, flat text bars,
   accent reserved for one or two signals per screen. */
const hairline = "border-[var(--c-line)]";
const pane = `rounded-[3px] border ${hairline} bg-[var(--c-main)]`;
const activeRow =
	"bg-[var(--c-card-high)] text-[var(--c-ink)] shadow-[inset_2px_0_0_var(--c-accent)]";
const idleRow = "text-[var(--c-muted)]";
const label =
	"text-[7px] font-semibold uppercase tracking-[0.14em] text-[var(--c-faint)] sm:text-[9px]";

function BrowserFrame({
	title,
	children,
}: MockupProps & { children: ReactNode }) {
	return (
		<div
			className="feature-media relative aspect-[3/2] w-full overflow-hidden bg-[var(--c-card)] sm:aspect-[16/9] lg:aspect-[21/9]"
			aria-hidden="true"
		>
			<div className="absolute inset-0 flex flex-col overflow-hidden leading-normal">
				<div
					className={`flex h-6 shrink-0 items-center gap-2 border-b ${hairline} px-2.5 sm:h-8 sm:px-3.5`}
				>
					<span className="size-1.5 rotate-45 bg-[var(--c-accent)] sm:size-2" />
					<span className="text-[8px] font-semibold tracking-wide text-[var(--c-ink)] sm:text-[11px]">
						{title}
					</span>
					<span className="hidden h-1.5 w-16 rounded-[1px] bg-[var(--c-ink)]/[0.07] sm:block" />
					<span className="ml-auto flex items-center gap-1.5 text-[7px] text-[var(--c-faint)] sm:text-[9px]">
						<span className="size-1 rounded-full bg-[var(--c-accent)] sm:size-1.5" />
						<span className="font-mono">v2.4</span>
					</span>
				</div>
				<div className="min-h-0 flex-1">{children}</div>
			</div>
		</div>
	);
}

function Line({ className = "" }: { className?: string }) {
	return (
		<div
			className={`h-1 rounded-[1px] bg-[var(--c-ink)]/[0.08] sm:h-1.5 ${className}`}
		/>
	);
}

export function OptimoLmsMockup({ accent, title }: MockupProps) {
	const t = useTranslations("projects.mockups.optimolms");
	const courses = t.raw("courses") as string[];

	return (
		<BrowserFrame accent={accent} title={title}>
			<div className="flex h-full">
				<aside
					className={`flex w-[26%] shrink-0 flex-col border-r ${hairline} py-2 sm:w-[24%] sm:py-3`}
				>
					<p className={`${label} mb-1.5 px-2.5 sm:mb-2 sm:px-3.5`}>Courses</p>
					{courses.map((course, i) => (
						<div
							key={course}
							className={`flex items-center gap-1.5 px-2.5 py-1 sm:gap-2 sm:px-3.5 sm:py-1.5 ${
								i === 0 ? activeRow : idleRow
							}`}
						>
							<span className="font-mono text-[7px] text-[var(--c-faint)] sm:text-[9px]">
								0{i + 1}
							</span>
							<span className="truncate text-[8px] font-medium sm:text-[11px]">
								{course}
							</span>
						</div>
					))}
				</aside>

				<main className="flex min-w-0 flex-1 flex-col gap-2 p-2.5 sm:gap-3 sm:p-3.5">
					<div className="flex items-center justify-between">
						<div className="space-y-1">
							<p className="text-[9px] font-semibold text-[var(--c-ink)] sm:text-[13px]">
								{courses[0]}
							</p>
							<Line className="w-20 sm:w-28" />
						</div>
						<span
							className={`rounded-[2px] border px-1.5 py-0.5 text-[7px] font-semibold uppercase tracking-wider text-[var(--c-accent-ink)] sm:text-[9px] ${hairline}`}
						>
							{t("aiSummary")}
						</span>
					</div>

					<div className={`${pane} flex-1 space-y-1.5 p-2 sm:space-y-2 sm:p-3`}>
						<Line className="w-full" />
						<Line className="w-[94%]" />
						<Line className="w-[81%]" />
						<div className="!mt-2.5 border-l-2 border-[var(--c-accent)] pl-2 sm:!mt-3.5 sm:pl-3">
							<p className={`${label} mb-1`}>Key concepts</p>
							<Line className="w-[88%]" />
							<Line className="mt-1 w-[64%]" />
						</div>
					</div>

					<div
						className={`${pane} flex items-center gap-2 px-2 py-1.5 sm:px-3 sm:py-2`}
					>
						<span className="truncate text-[8px] text-[var(--c-faint)] sm:text-[10px]">
							{t("askPlaceholder")}
						</span>
						<span className="ml-auto font-mono text-[7px] text-[var(--c-faint)] sm:text-[9px]">
							↵
						</span>
					</div>
				</main>
			</div>
		</BrowserFrame>
	);
}

export function HrSoftwareMockup({ accent, title }: MockupProps) {
	const t = useTranslations("projects.mockups.hrSoftware");
	const notifications = t.raw("notifications") as string[];

	const stats = [
		{ label: t("employees"), value: "248", delta: "+4" },
		{ label: t("openRoles"), value: "12", delta: "+2" },
		{ label: t("attendance"), value: "96%", delta: "+1.2" },
	];

	const columns = [
		{ label: t("applied"), count: 2 },
		{ label: t("interview"), count: 2 },
		{ label: t("offer"), count: 1 },
	];

	return (
		<BrowserFrame accent={accent} title={title}>
			<div className="flex h-full flex-col gap-2 p-2.5 sm:gap-3 sm:p-3.5">
				<div
					className={`grid grid-cols-3 divide-x ${hairline} divide-[var(--c-line)] rounded-[3px] border bg-[var(--c-main)]`}
				>
					{stats.map((stat) => (
						<div key={stat.label} className="px-2 py-1.5 sm:px-3 sm:py-2">
							<p className={`${label} truncate`}>{stat.label}</p>
							<p className="mt-0.5 flex items-baseline gap-1.5">
								<span className="text-[11px] font-semibold tabular-nums text-[var(--c-ink)] sm:text-[15px]">
									{stat.value}
								</span>
								<span className="font-mono text-[7px] text-[var(--c-accent-ink)] sm:text-[9px]">
									{stat.delta}
								</span>
							</p>
						</div>
					))}
				</div>

				<div className="flex min-h-0 flex-1 gap-2 sm:gap-3">
					<div className="grid min-w-0 flex-1 grid-cols-3 gap-1.5 sm:gap-2">
						{columns.map((col) => (
							<div
								key={col.label}
								className={`flex flex-col border-t-2 ${hairline} pt-1.5 sm:pt-2`}
							>
								<p className="mb-1.5 flex items-center justify-between">
									<span className={`${label} truncate`}>{col.label}</span>
									<span className="font-mono text-[7px] text-[var(--c-faint)] sm:text-[9px]">
										{col.count}
									</span>
								</p>
								{Array.from(
									{ length: col.count },
									(_, cardIndex) => `${col.label}-card-${cardIndex + 1}`,
								).map((cardKey, cardIndex) => (
									<div
										key={cardKey}
										className={`${pane} mb-1 space-y-1 p-1.5 sm:mb-1.5 sm:p-2 ${
											cardIndex === 0 && col.count === 1
												? "shadow-[inset_2px_0_0_var(--c-accent)]"
												: ""
										}`}
									>
										<Line className="w-3/4 bg-[var(--c-ink)]/[0.14]" />
										<Line className="w-1/2" />
									</div>
								))}
							</div>
						))}
					</div>

					<aside
						className={`hidden w-[30%] shrink-0 border-l ${hairline} pl-2.5 sm:block sm:pl-3.5`}
					>
						<p className={`${label} mb-2`}>Activity</p>
						<ol className="space-y-2">
							{notifications.map((item) => (
								<li key={item} className="flex items-start gap-2">
									<span className="mt-[3px] size-1 shrink-0 rotate-45 bg-[var(--c-faint)] sm:size-1.5" />
									<span className="text-[8px] leading-snug text-[var(--c-muted)] sm:text-[10px]">
										{item}
									</span>
								</li>
							))}
						</ol>
					</aside>
				</div>
			</div>
		</BrowserFrame>
	);
}

export function MomentsMockup({ accent, title }: MockupProps) {
	const t = useTranslations("projects.mockups.moments");
	const groups = t.raw("groups") as string[];

	return (
		<BrowserFrame accent={accent} title={title}>
			<div className="flex h-full">
				<aside
					className={`flex w-[24%] shrink-0 flex-col border-r ${hairline} py-2 sm:py-3`}
				>
					<p className={`${label} mb-1.5 px-2.5 sm:mb-2 sm:px-3.5`}>Groups</p>
					{groups.map((group, i) => (
						<div
							key={group}
							className={`flex items-center gap-1.5 px-2.5 py-1 sm:gap-2 sm:px-3.5 sm:py-1.5 ${
								i === 0 ? activeRow : idleRow
							}`}
						>
							<span
								className={`flex size-3.5 shrink-0 items-center justify-center rounded-[2px] border ${hairline} text-[7px] font-semibold sm:size-4 sm:text-[8px]`}
							>
								{group[0]}
							</span>
							<span className="truncate text-[8px] font-medium sm:text-[11px]">
								{group}
							</span>
						</div>
					))}
				</aside>

				<main className="flex min-w-0 flex-1 flex-col gap-2 p-2.5 sm:gap-3 sm:p-3.5">
					<div className="flex items-center justify-between">
						<p className="text-[9px] font-semibold text-[var(--c-ink)] sm:text-[13px]">
							{groups[0]}
						</p>
						<span className="font-mono text-[7px] text-[var(--c-faint)] sm:text-[9px]">
							{t("memoryCount", { count: 12 })}
						</span>
					</div>

					<div className="grid min-h-0 flex-1 grid-cols-4 grid-rows-2 gap-1 sm:gap-1.5">
						{[0, 1, 2, 3].map((i) => (
							<div
								key={i}
								className={`relative overflow-hidden rounded-[2px] border ${hairline} ${
									i === 0 ? "col-span-2 row-span-2" : ""
								}`}
								style={{
									background: `linear-gradient(${135 + i * 25}deg, color-mix(in srgb, var(--c-accent) ${6 + i * 3}%, var(--c-card-high)), var(--c-card-high))`,
								}}
							>
								{i === 0 && (
									<div className="absolute inset-x-0 bottom-0 space-y-1 bg-gradient-to-t from-[var(--c-ink)]/25 to-transparent p-1.5 sm:p-2.5">
										<Line className="w-14 bg-[var(--c-main)]/70 sm:w-20" />
										<Line className="w-20 bg-[var(--c-main)]/45 sm:w-28" />
									</div>
								)}
							</div>
						))}
						<div
							className={`flex items-center justify-center rounded-[2px] border border-dashed ${hairline} font-mono text-[8px] text-[var(--c-faint)] sm:text-[10px]`}
						>
							+7
						</div>
					</div>
				</main>
			</div>
		</BrowserFrame>
	);
}

export function VasChatMockup({ accent, title }: MockupProps) {
	const t = useTranslations("projects.mockups.vaschat");
	const chats = t.raw("chats") as string[];

	return (
		<BrowserFrame accent={accent} title={title}>
			<div className="flex h-full">
				<aside
					className={`flex w-[28%] shrink-0 flex-col border-r ${hairline} py-2 sm:py-3`}
				>
					<p
						className={`${label} mb-1.5 flex items-center justify-between px-2.5 sm:mb-2 sm:px-3.5`}
					>
						<span>Threads</span>
						<span className="font-mono normal-case tracking-normal">
							{t("api")}
						</span>
					</p>
					{chats.map((chat, i) => (
						<div
							key={chat}
							className={`px-2.5 py-1 sm:px-3.5 sm:py-1.5 ${
								i === 0 ? activeRow : idleRow
							}`}
						>
							<p className="truncate text-[8px] font-medium sm:text-[11px]">
								{chat}
							</p>
							<p className="truncate font-mono text-[7px] text-[var(--c-faint)] sm:text-[9px]">
								{i === 0 ? t("claudeModel") : t("gptModel")}
							</p>
						</div>
					))}
				</aside>

				<main className="flex min-w-0 flex-1 flex-col gap-2 p-2.5 sm:gap-3 sm:p-3.5">
					<div className="flex items-center gap-2">
						<span
							className={`rounded-[2px] border ${hairline} px-1.5 py-0.5 font-mono text-[7px] text-[var(--c-ink)] sm:text-[9px]`}
						>
							{t("claudeModel")} ▾
						</span>
						<span className="ml-auto font-mono text-[7px] text-[var(--c-faint)] sm:text-[9px]">
							1.2k tok · $0.004
						</span>
					</div>

					<div className="flex min-h-0 flex-1 flex-col justify-end gap-1.5 sm:gap-2.5">
						<div
							className={`max-w-[70%] self-end space-y-1 rounded-[3px] border ${hairline} bg-[var(--c-card-high)] px-2 py-1.5 sm:px-3 sm:py-2`}
						>
							<Line className="w-24 sm:w-32" />
							<Line className="w-16 sm:w-24" />
						</div>
						<div className="max-w-[82%] space-y-1 border-l-2 border-[var(--c-accent)] py-0.5 pl-2 sm:pl-3">
							<Line className="w-full" />
							<Line className="w-[92%]" />
							<Line className="w-[70%]" />
						</div>
					</div>

					<div
						className={`${pane} flex items-center gap-2 px-2 py-1.5 sm:px-3 sm:py-2`}
					>
						<Line className="flex-1 bg-[var(--c-ink)]/[0.05]" />
						<span className="font-mono text-[7px] text-[var(--c-faint)] sm:text-[9px]">
							↵
						</span>
					</div>
				</main>
			</div>
		</BrowserFrame>
	);
}
