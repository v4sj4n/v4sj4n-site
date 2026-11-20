import type { Metadata } from "next";
import { Merriweather, Raleway } from "next/font/google";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ThemeToggle } from "@/components/ThemeToggle";
import { routing } from "@/i18n/routing";
import "./paper.css";

// v2 type: Raleway for every sans role (headings, labels, links),
// Merriweather for reading text.
const merriweather = Merriweather({
	subsets: ["latin", "latin-ext", "vietnamese"],
	display: "swap",
	variable: "--font-paper",
});

const raleway = Raleway({
	subsets: ["latin", "latin-ext", "vietnamese"],
	display: "swap",
	variable: "--font-paper-meta",
});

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


const projects = [
	{ key: "optimolms", tech: "Next.js · PostgreSQL · OpenAI" },
	{ key: "hrSoftware", tech: "React · PostgreSQL" },
	{ key: "moments", tech: "Next.js · Supabase" },
	{ key: "vaschat", tech: "Next.js · TypeScript" },
] as const;

const channels = [
	{ key: "email", href: "mailto:hello@v4sj4n.com" },
	{ key: "github", href: "https://github.com/v4sj4n" },
	{ key: "linkedin", href: "https://linkedin.com/in/v4sj4n" },
	{ key: "twitter", href: "https://x.com/v4sj4n" },
] as const;

export default async function PaperPage({ params }: Props) {
	const { locale } = await params;
	setRequestLocale(locale);
	const hero = await getTranslations("hero");
	const p = await getTranslations("projects");
	const c = await getTranslations("contact");
	const f = await getTranslations("footer");

	return (
		<div className={`paper ${merriweather.variable} ${raleway.variable}`}>
			<div className="paper-sheet">
				<header className="paper-head">
					<span className="paper-meta">Vasjan Çupri</span>
					<ThemeToggle />
				</header>

				<main id="main">
					<h1 className="paper-title">
						{hero("title")} <span>{hero("titleAccent")}</span>
					</h1>
					<p className="paper-lede">{hero("description")}</p>
					<p className="paper-links">
						<a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
							{hero("resume")}
						</a>
						<a href="#contact">{c("label")}</a>
					</p>

					<section aria-labelledby="work">
						<h2 id="work" className="paper-meta paper-section">
							{p("label")}
						</h2>
						<ol className="paper-list">
							{projects.map(({ key, tech }, i) => (
								<li key={key}>
									<span className="paper-num">
										{String(i + 1).padStart(2, "0")}
									</span>
									<div>
										<h3>{p(`items.${key}.title`)}</h3>
										<p>{p(`items.${key}.description`)}</p>
										<p className="paper-meta">{tech}</p>
									</div>
								</li>
							))}
						</ol>
					</section>

					<section id="contact" aria-labelledby="contact-h">
						<h2 id="contact-h" className="paper-meta paper-section">
							{c("label")}
						</h2>
						<p>{c("description")}</p>
						<ul className="paper-channels">
							{channels.map(({ key, href }) => (
								<li key={key}>
									<a href={href}>{c(`channels.${key}.label`)}</a>
								</li>
							))}
						</ul>
					</section>
				</main>

				<footer className="paper-foot paper-meta">
					{f("copyright", { year: new Date().getFullYear() })}
				</footer>
			</div>
		</div>
	);
}
