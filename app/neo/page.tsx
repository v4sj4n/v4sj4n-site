"use client";

import { useEffect } from "react";
import { resolveBrowserLocale } from "@/lib/resolve-browser-locale";

export default function NeoRedirectPage() {
	useEffect(() => {
		const locale = resolveBrowserLocale();
		window.location.replace(`/${locale}/neo/`);
	}, []);

	return (
		<main className="flex flex-1 items-center justify-center">
			<p className="text-sm text-foreground/60">Redirecting…</p>
		</main>
	);
}
