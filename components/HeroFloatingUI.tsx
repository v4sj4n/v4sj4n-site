"use client";

import {
	CalendarCheck,
	Code2,
	type LucideIcon,
	MessagesSquare,
} from "lucide-react";

import { ClipReveal } from "@/components/ClipReveal";

function UiCard({
	children,
	className = "",
}: {
	children: React.ReactNode;
	className?: string;
}) {
	return (
		<div
			className={`overflow-hidden rounded-3xl border bg-card text-card-foreground backdrop-blur-md ${className}`}
			style={{ borderColor: "var(--c-line)" }}
		>
			{children}
		</div>
	);
}

type Token = [text: string, tone?: "kw" | "dim"];

const CARDS: {
	file: string;
	lines: { indent?: boolean; tokens: Token[] }[];
}[] = [
	{
		file: "optimolms/summarize.ts",
		lines: [
			{
				tokens: [
					["summarizeDocs"],
					["(", "dim"],
					["docs"],
					[": ", "dim"],
					["CourseDoc[]"],
					[") {", "dim"],
				],
			},
			{
				indent: true,
				tokens: [
					["const ", "kw"],
					["summary"],
					[" = ", "dim"],
					["await ", "kw"],
					["ai.summarize"],
					["(docs)", "dim"],
				],
			},
			{ indent: true, tokens: [["return ", "kw"], ["summary.keyConcepts"]] },
			{ tokens: [["}", "dim"]] },
		],
	},
];

function CodeCard({ file, lines }: (typeof CARDS)[number]) {
	return (
		<UiCard className="h-full w-full min-w-0">
			<CardBar icon={Code2} label={file} />
			<div className="space-y-0.5 p-3.5 font-mono text-[10.5px] leading-[1.65]">
				{lines.map((line, i) => (
					// biome-ignore lint/suspicious/noArrayIndexKey: static code lines
					<div key={i} className={line.indent ? "pl-3" : undefined}>
						{line.tokens.map(([text, tone], j) => (
							<span
								// biome-ignore lint/suspicious/noArrayIndexKey: static tokens
								key={j}
								className={
									tone === "kw"
										? "text-[var(--c-accent-ink)]"
										: tone === "dim"
											? "text-muted-foreground"
											: "text-foreground"
								}
							>
								{text}
							</span>
						))}
					</div>
				))}
			</div>
		</UiCard>
	);
}

// macOS-style title bar: traffic lights left, centred title
function CardBar({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
	return (
		<div
			className="relative flex h-8 items-center border-b px-3"
			style={{
				borderColor: "var(--c-line)",
				background: "var(--c-card)",
			}}
		>
			<div className="flex gap-1.5" aria-hidden>
				<span className="size-2.5 rounded-full bg-[#ff5f57] ring-1 ring-black/10" />
				<span className="size-2.5 rounded-full bg-[#febc2e] ring-1 ring-black/10" />
				<span className="size-2.5 rounded-full bg-[#28c840] ring-1 ring-black/10" />
			</div>
			<div className="absolute inset-x-16 flex items-center justify-center gap-1.5 text-muted-foreground">
				<Icon className="size-3.5 shrink-0" strokeWidth={1.75} aria-hidden />
				<span className="truncate text-[11px] font-medium">{label}</span>
			</div>
		</div>
	);
}

// HR Software — a leave request awaiting approval
function LeaveCard() {
	return (
		<UiCard className="h-full w-full min-w-0">
			<CardBar icon={CalendarCheck} label="hr / leave requests" />
			<div className="flex items-center gap-3 p-3.5">
				<span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--c-secondary)] text-[11px] font-medium text-[var(--c-on-secondary)]">
					AK
				</span>
				<div className="min-w-0 flex-1">
					<div className="truncate text-[12px] font-medium text-foreground">
						Annual leave · 5 days
					</div>
					<div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--c-card-high)]">
						<div className="h-full w-[65%] rounded-full bg-[var(--c-accent)]" />
					</div>
					<div className="mt-1 text-[10px] text-muted-foreground">
						13 of 20 days left
					</div>
				</div>
				<span className="shrink-0 rounded-full bg-[var(--c-accent)] px-2.5 py-1 text-[10px] font-semibold text-[var(--c-accent-contrast)]">
					Approve
				</span>
			</div>
		</UiCard>
	);
}

// VasChat — a short live conversation
function ChatCard() {
	return (
		<UiCard className="h-full w-full min-w-0">
			<CardBar icon={MessagesSquare} label="vaschat / #general" />
			<div className="space-y-2 p-3.5 text-[11.5px] leading-snug">
				<div className="max-w-[75%] rounded-2xl rounded-bl-sm bg-[var(--c-card-high)] px-3 py-2 text-foreground">
					Is the new build live?
				</div>
				<div className="ml-auto max-w-[75%] rounded-2xl rounded-br-sm bg-[var(--c-secondary)] px-3 py-2 text-[var(--c-on-secondary)]">
					Yes, deployed a minute ago.
				</div>
				<div
					className="flex items-center gap-1 pl-1 text-muted-foreground"
					aria-hidden
				>
					<span className="size-1.5 rounded-full bg-current" />
					<span className="size-1.5 rounded-full bg-current opacity-70" />
					<span className="size-1.5 rounded-full bg-current opacity-40" />
				</div>
			</div>
		</UiCard>
	);
}

type HeroFloatingUIProps = {
	shouldEnter: boolean;
	shouldAnimateAmbient: boolean;
	onEnterComplete: () => void;
};

export function HeroFloatingUI({ onEnterComplete }: HeroFloatingUIProps) {
	return (
		<div className="relative w-full max-w-[720px] lg:max-w-none" aria-hidden>
			<div className="relative w-full">
				<div className="relative">
					<div className="hero-cards">
						{[
							<CodeCard key="code" {...CARDS[0]} />,
							<LeaveCard key="leave" />,
							<ChatCard key="chat" />,
						].map((card, i) => (
							<ClipReveal
								key={card.key}
								clip={false}
								fade
								delay={0.55 + i * 0.15}
								onComplete={i === 2 ? onEnterComplete : undefined}
								className={`hero-card hero-card-${i}`}
							>
								{card}
							</ClipReveal>
						))}
					</div>
				</div>
			</div>
		</div>
	);
}
