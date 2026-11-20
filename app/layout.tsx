import type { Metadata, Viewport } from "next";
import {
	Alexandria,
	Bricolage_Grotesque,
	IBM_Plex_Mono,
	Instrument_Sans,
} from "next/font/google";
import { AuraBackground } from "@/components/AuraBackground";
import "./globals.css";

export const metadata: Metadata = {
	icons: {
		icon: "/favicon.png",
		shortcut: "/favicon.png",
		apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
	},
};

export const viewport: Viewport = {
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: "#f8f9fc" },
		{ media: "(prefers-color-scheme: dark)", color: "#121317" },
	],
};

// Bricolage Grotesque (display) — characterful headings; Instrument Sans
// (UI/body) — clean, slightly narrow; IBM Plex Mono for code.
// Alexandria covers Arabic script.
const bricolage = Bricolage_Grotesque({
	subsets: ["latin", "latin-ext", "vietnamese"],
	display: "swap",
	variable: "--font-display-face",
});

const instrumentSans = Instrument_Sans({
	subsets: ["latin", "latin-ext"],
	display: "swap",
	variable: "--font-body-face",
});

const plexMono = IBM_Plex_Mono({
	weight: ["400", "500"],
	subsets: ["latin", "latin-ext", "vietnamese"],
	display: "swap",
	variable: "--font-mono-face",
});

const alexandria = Alexandria({
	subsets: ["arabic"],
	display: "swap",
	variable: "--font-alexandria",
});

const themeInitScript = `
(function () {
  try {
    var saved = localStorage.getItem("theme");
    if (saved === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
      if (!saved) localStorage.setItem("theme", "light");
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html
			lang="en"
			className={`h-full antialiased ${alexandria.variable} ${bricolage.variable} ${instrumentSans.variable} ${plexMono.variable}`}
			suppressHydrationWarning
		>
			<head>
				<meta name="apple-mobile-web-app-title" content="Vasjan" />
				{/* biome-ignore lint/security/noDangerouslySetInnerHtml: static theme bootstrap to prevent flash */}
				<script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
			</head>
			<body className="flex min-h-full flex-col transition-colors duration-300">
				<AuraBackground>{children}</AuraBackground>
			</body>
		</html>
	);
}
