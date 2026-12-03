import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import {
	AppleReveal,
	GsapStaggerItem,
	GsapStaggerList,
	HeroStage,
} from "@/components/AppleMotion";
import { ContactForm } from "@/components/ContactForm";
import { FloatingHeader } from "@/components/FloatingHeader";
import {
	SelectedWorkStage,
	type WorkItem,
} from "@/components/SelectedWorkStage";
import { ThemeToggle } from "@/components/ThemeToggle";
import { routing } from "@/i18n/routing";
import "./paper.css";

type Props = { params: Promise<{ locale: string }> };

const SITE_URL = "https://vasjan.com";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
	const { locale } = await params;
	const t = await getTranslations({ locale, namespace: "metadata" });
	const title = t("title");
	const description = t("description");
	const ogImage = `/output/${locale}/opengraph-image.png`;

	return {
		metadataBase: new URL(SITE_URL),
		title,
		description,
		openGraph: {
			title,
			description,
			url: `/${locale}/`,
			siteName: "Vasjan Çupri",
			locale,
			alternateLocale: routing.locales.filter((l) => l !== locale),
			type: "website",
			images: [
				{
					url: ogImage,
					width: 1200,
					height: 630,
					alt: title,
				},
			],
		},
		twitter: {
			card: "summary_large_image",
			title,
			description,
			images: [ogImage],
		},
		alternates: {
			canonical: `/${locale}/`,
			languages: {
				...Object.fromEntries(routing.locales.map((l) => [l, `/${l}/`])),
				"x-default": "/en/",
			},
		},
	};
}

const projectDefs = [
	{ key: "optimolms", tech: "Next.js · PostgreSQL · OpenAI" },
	{ key: "hrSoftware", tech: "React · PostgreSQL · Analytics" },
	{ key: "moments", tech: "Next.js · Supabase · PostgreSQL" },
	{ key: "vaschat", tech: "Next.js · TypeScript · OpenAI" },
] as const;

const channels = [
	{ key: "email", href: "mailto:hello@v4sj4n.com" },
	{ key: "github", href: "https://github.com/v4sj4n" },
	{ key: "linkedin", href: "https://linkedin.com/in/v4sj4n" },
	{ key: "twitter", href: "https://x.com/v4sj4n" },
] as const;

function ChannelIcon({
	channel,
}: {
	channel: (typeof channels)[number]["key"];
}) {
	switch (channel) {
		case "email":
			return (
				// biome-ignore lint/a11y/noSvgWithoutTitle: decorative icon; link has text label
				<svg
					viewBox="0 0 24 24"
					className="studio-channel-icon"
					fill="none"
					stroke="currentColor"
					strokeWidth="1.8"
					aria-hidden
				>
					<rect x="3" y="5" width="18" height="14" rx="2.5" />
					<path d="m3 7 9 6 9-6" />
				</svg>
			);
		case "github":
			return (
				// biome-ignore lint/a11y/noSvgWithoutTitle: decorative icon; link has text label
				<svg
					viewBox="0 0 24 24"
					className="studio-channel-icon"
					fill="currentColor"
					aria-hidden
				>
					<path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
				</svg>
			);
		case "linkedin":
			return (
				// biome-ignore lint/a11y/noSvgWithoutTitle: decorative icon; link has text label
				<svg
					viewBox="0 0 24 24"
					className="studio-channel-icon"
					fill="currentColor"
					aria-hidden
				>
					<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.114 20.452H3.559V9h3.555v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
				</svg>
			);
		case "twitter":
			return (
				// biome-ignore lint/a11y/noSvgWithoutTitle: decorative icon; link has text label
				<svg
					viewBox="0 0 24 24"
					className="studio-channel-icon"
					fill="currentColor"
					aria-hidden
				>
					<path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
				</svg>
			);
	}
}

export default async function HomePage({ params }: Props) {
	const { locale } = await params;
	setRequestLocale(locale);
	const nav = await getTranslations("nav");
	const hero = await getTranslations("hero");
	const p = await getTranslations("projects");
	const c = await getTranslations("contact");
	const f = await getTranslations("footer");

	const workItems: WorkItem[] = projectDefs.map(({ key, tech }) => ({
		key,
		title: p(`items.${key}.title`),
		description: p(`items.${key}.description`),
		outcome: p(`items.${key}.outcome`),
		tech,
	}));

	return (
		<div className="studio">
			<FloatingHeader
				className="studio-header"
				innerClassName="studio-wrap studio-header-inner"
				variant="studio"
			>
				<a href="#top" className="studio-brand">
					Vasjan Çupri
				</a>
				<nav aria-label="Primary" className="studio-nav">
					<a href="#work">{nav("projects")}</a>
					<a href="#contact">{nav("contact")}</a>
					<ThemeToggle />
				</nav>
			</FloatingHeader>

			<main id="main">
				<HeroStage
					title={hero("title")}
					titleAccent={hero("titleAccent")}
					description={hero("description")}
					resumeLabel={hero("resume")}
					contactLabel={c("label")}
				/>

				<section
					id="work"
					className="studio-section"
					aria-labelledby="work-heading"
				>
					<div className="studio-wrap">
						<AppleReveal>
							<h2 id="work-heading" className="studio-section-title">
								{p("title")} <span>{p("titleAccent")}</span>
							</h2>
						</AppleReveal>
						<AppleReveal delay={0.08}>
							<SelectedWorkStage items={workItems} />
						</AppleReveal>
					</div>
				</section>

				<section
					id="contact"
					className="studio-section"
					aria-labelledby="contact-heading"
				>
					<div className="studio-wrap">
						<AppleReveal>
							<h2 id="contact-heading" className="studio-section-title">
								{c("title")} <span>{c("titleAccent")}</span>
							</h2>
							<p className="studio-contact-copy">{c("description")}</p>
						</AppleReveal>
						<AppleReveal delay={0.06}>
							<ContactForm />
						</AppleReveal>
						<GsapStaggerList className="studio-channels">
							{channels.map(({ key, href }) => (
								<GsapStaggerItem key={key}>
									<a
										href={href}
										target={key === "email" ? undefined : "_blank"}
										rel={key === "email" ? undefined : "noopener noreferrer"}
										className="studio-channel-link"
									>
										<div className="studio-channel-top">
											<ChannelIcon channel={key} />
											<span className="studio-channel-arrow" aria-hidden>
												↗
											</span>
										</div>
										<span className="studio-channel-label">
											{c(`channels.${key}.label`)}
										</span>
										<span className="studio-channel-desc">
											{c(`channels.${key}.description`)}
										</span>
									</a>
								</GsapStaggerItem>
							))}
						</GsapStaggerList>
					</div>
				</section>
			</main>

			<footer className="studio-footer">
				<div className="studio-wrap studio-footer-inner">
					<p>{f("copyright", { year: new Date().getFullYear() })}</p>
					<a href="#top">{f("backToTop")}</a>
				</div>
			</footer>
		</div>
	);
}
