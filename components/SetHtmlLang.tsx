"use client";

import { useEffect } from "react";

const RTL_LOCALES = new Set(["ar", "arc", "he", "ur"]);

export function SetHtmlLang({ locale }: { locale: string }) {
	useEffect(() => {
		document.documentElement.lang = locale;
		document.documentElement.dir = RTL_LOCALES.has(locale) ? "rtl" : "ltr";
	}, [locale]);

	return null;
}
