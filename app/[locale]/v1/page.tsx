import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { ProjectsSection } from "@/components/ProjectsSection";

type Props = {
	params: Promise<{ locale: string }>;
};

export const metadata: Metadata = {
	title: "Vasjan Çupri (v1)",
	robots: { index: false, follow: false },
};

export default async function HomePage({ params }: Props) {
	const { locale } = await params;
	setRequestLocale(locale);

	return (
		<>
			<Navbar />
			<main id="main">
				<HeroSection />
				<ProjectsSection />
				<ContactSection />
			</main>
			<Footer />
		</>
	);
}
