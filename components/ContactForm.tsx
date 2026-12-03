"use client";

import { Check } from "lucide-react";
import Script from "next/script";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTheme } from "@/hooks/useTheme";
import { validateContactInput } from "@/lib/contact-validation";

type TurnstileApi = {
	render: (
		container: HTMLElement,
		options: {
			sitekey: string;
			theme?: "light" | "dark" | "auto";
			appearance?: "always" | "execute" | "interaction-only";
			size?: "normal" | "compact" | "flexible";
			action?: string;
			callback?: (token: string) => void;
			"error-callback"?: () => void;
			"expired-callback"?: () => void;
		},
	) => string;
	reset: (widgetId: string) => void;
	remove: (widgetId: string) => void;
};

const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";
const contactApiUrl = process.env.NEXT_PUBLIC_CONTACT_API_URL ?? "/api/contact";

type FormStatus = "idle" | "submitting" | "success" | "error";

type FormErrorKey =
	| "turnstileError"
	| "nameTooShort"
	| "invalidEmail"
	| "messageTooShort"
	| "error";

type SubmittedMessage = {
	name: string;
	email: string;
	message: string;
};

function mapValidationError(
	error: ReturnType<typeof validateContactInput>,
): FormErrorKey {
	switch (error) {
		case "invalid_name":
			return "nameTooShort";
		case "invalid_email":
			return "invalidEmail";
		case "message_too_short":
			return "messageTooShort";
		default:
			return "error";
	}
}

function mapServerError(error: string | undefined): FormErrorKey {
	switch (error) {
		case "turnstile_failed":
		case "turnstile_required":
			return "turnstileError";
		case "invalid_name":
			return "nameTooShort";
		case "invalid_email":
			return "invalidEmail";
		case "message_too_short":
			return "messageTooShort";
		default:
			return "error";
	}
}

export function ContactForm() {
	const t = useTranslations("contact.form");
	const { theme } = useTheme();
	const turnstileRef = useRef<HTMLDivElement>(null);
	const turnstileWidgetId = useRef<string | null>(null);
	const [token, setToken] = useState("");
	const [name, setName] = useState("");
	const [email, setEmail] = useState("");
	const [message, setMessage] = useState("");
	const [status, setStatus] = useState<FormStatus>("idle");
	const [errorKey, setErrorKey] = useState<FormErrorKey | null>(null);
	const [submittedMessage, setSubmittedMessage] =
		useState<SubmittedMessage | null>(null);
	const [draftLoaded, setDraftLoaded] = useState(false);

	const wordCount = message.trim() ? message.trim().split(/\s+/).length : 0;

	useEffect(() => {
		try {
			const raw = localStorage.getItem("contact-draft");
			if (raw) {
				const draft = JSON.parse(raw) as {
					name?: string;
					email?: string;
					message?: string;
				};
				if (typeof draft.name === "string") setName(draft.name);
				if (typeof draft.email === "string") setEmail(draft.email);
				if (typeof draft.message === "string") setMessage(draft.message);
			}
		} catch {
			// Corrupt draft — start fresh.
		} finally {
			setDraftLoaded(true);
		}
	}, []);

	useEffect(() => {
		if (!draftLoaded || status === "success") return;
		try {
			localStorage.setItem(
				"contact-draft",
				JSON.stringify({ name, email, message }),
			);
		} catch {
			// Storage full or blocked — the form still works.
		}
	}, [name, email, message, draftLoaded, status]);

	useEffect(() => {
		const onPrefill = (event: Event) => {
			const detail = (event as CustomEvent<{ message?: string }>).detail;
			const next = typeof detail?.message === "string" ? detail.message : "";
			if (!next) return;
			setSubmittedMessage(null);
			setErrorKey(null);
			setStatus("idle");
			setMessage(next);
			document
				.getElementById("message")
				?.scrollIntoView({ behavior: "smooth", block: "center" });
		};
		window.addEventListener("contact-prefill", onPrefill);
		return () => window.removeEventListener("contact-prefill", onPrefill);
	}, []);

	useEffect(() => {
		if (!turnstileSiteKey) {
			return;
		}

		let cancelled = false;
		let pollId: number | undefined;

		const mountTurnstile = () => {
			if (cancelled || !turnstileRef.current) {
				return false;
			}

			const turnstile = (window as Window & { turnstile?: TurnstileApi })
				.turnstile;
			if (!turnstile) {
				return false;
			}

			if (turnstileWidgetId.current) {
				turnstile.remove(turnstileWidgetId.current);
				turnstileWidgetId.current = null;
			}

			setToken("");

			turnstileWidgetId.current = turnstile.render(turnstileRef.current, {
				sitekey: turnstileSiteKey,
				theme,
				appearance: "interaction-only",
				size: "flexible",
				action: "contact-form",
				callback: (nextToken) => setToken(nextToken),
				"expired-callback": () => setToken(""),
				"error-callback": () => {
					setToken("");
					setErrorKey("turnstileError");
					setStatus("error");
				},
			});

			return true;
		};

		if (!mountTurnstile()) {
			pollId = window.setInterval(() => {
				if (mountTurnstile() && pollId !== undefined) {
					window.clearInterval(pollId);
				}
			}, 50);
		}

		return () => {
			cancelled = true;
			if (pollId !== undefined) {
				window.clearInterval(pollId);
			}
			const api = (window as Window & { turnstile?: TurnstileApi }).turnstile;
			if (turnstileWidgetId.current && api) {
				api.remove(turnstileWidgetId.current);
				turnstileWidgetId.current = null;
			}
		};
	}, [theme]);

	const resetTurnstile = useCallback(() => {
		setToken("");
		const turnstile = (window as Window & { turnstile?: TurnstileApi })
			.turnstile;
		if (turnstileWidgetId.current && turnstile) {
			turnstile.reset(turnstileWidgetId.current);
		}
	}, []);

	const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		setErrorKey(null);

		const form = e.currentTarget;
		const formData = new FormData(form);
		const nextName = String(formData.get("name") ?? "").trim();
		const nextEmail = String(formData.get("email") ?? "").trim();
		const nextMessage = String(formData.get("message") ?? "").trim();

		const validationError = validateContactInput({
			name: nextName,
			email: nextEmail,
			message: nextMessage,
		});
		if (validationError) {
			setErrorKey(mapValidationError(validationError));
			setStatus("error");
			return;
		}

		if (turnstileSiteKey && !token) {
			setErrorKey("turnstileError");
			setStatus("error");
			return;
		}

		setStatus("submitting");

		try {
			const response = await fetch(contactApiUrl, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({
					name: nextName,
					email: nextEmail,
					message: nextMessage,
					token,
				}),
			});

			const data = (await response.json()) as { ok?: boolean; error?: string };

			if (!response.ok || !data.ok) {
				setErrorKey(mapServerError(data.error));
				setStatus("error");
				resetTurnstile();
				return;
			}

			setStatus("success");
			setSubmittedMessage({
				name: nextName,
				email: nextEmail,
				message: nextMessage,
			});
			form.reset();
			setName("");
			setEmail("");
			setMessage("");
			try {
				localStorage.removeItem("contact-draft");
			} catch {
				// Ignore storage errors on success cleanup.
			}
			resetTurnstile();
		} catch {
			setErrorKey("error");
			setStatus("error");
			resetTurnstile();
		}
	};

	const isSubmitting = status === "submitting";
	const isFormValid = validateContactInput({ name, email, message }) === null;
	const canSubmit =
		isFormValid && (!turnstileSiteKey || !!token) && !isSubmitting;

	if (status === "success" && submittedMessage) {
		return (
			<div className="studio-form-success" role="status">
				<div className="studio-form-success-head">
					<span className="studio-form-check" aria-hidden>
						<Check className="size-4" />
					</span>
					<h3 className="studio-form-heading">{t("successTitle")}</h3>
				</div>

				<figure className="studio-form-receipt">
					<figcaption className="studio-form-receipt-label">
						{t("receivedMessageLabel")}
					</figcaption>
					<blockquote className="studio-form-receipt-body">
						{submittedMessage.message}
					</blockquote>
					<figcaption className="studio-form-receipt-meta">
						{submittedMessage.name} · {submittedMessage.email}
					</figcaption>
				</figure>

				<button
					type="button"
					onClick={() => {
						setStatus("idle");
						setErrorKey(null);
						setSubmittedMessage(null);
					}}
					className="studio-cta-secondary"
				>
					{t("sendAnother")}
				</button>
			</div>
		);
	}

	return (
		<>
			<Script
				src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
				strategy="afterInteractive"
			/>

			<form className="studio-form" onSubmit={handleSubmit}>
				<div className="studio-form-header">
					<h3 className="studio-form-heading">{t("heading")}</h3>
					<p className="studio-form-sub">{t("subheading")}</p>
				</div>

				<div className="studio-form-row">
					<div className="studio-field">
						<label htmlFor="name" className="studio-label">
							{t("name")}
						</label>
						<input
							id="name"
							name="name"
							type="text"
							required
							minLength={2}
							value={name}
							onChange={(event) => setName(event.target.value)}
							disabled={isSubmitting}
							placeholder={t("namePlaceholder")}
							className="studio-input"
						/>
					</div>

					<div className="studio-field">
						<label htmlFor="email" className="studio-label">
							{t("email")}
						</label>
						<input
							id="email"
							name="email"
							type="email"
							required
							value={email}
							onChange={(event) => setEmail(event.target.value)}
							disabled={isSubmitting}
							placeholder={t("emailPlaceholder")}
							className="studio-input"
						/>
					</div>
				</div>

				<div className="studio-field">
					<div className="studio-label-row">
						<label htmlFor="message" className="studio-label">
							{t("message")}
						</label>
						<span
							id="message-count"
							className="studio-word-count"
							aria-live="polite"
						>
							{t("wordCount", { count: wordCount })}
						</span>
					</div>
					<textarea
						id="message"
						name="message"
						required
						rows={4}
						minLength={10}
						value={message}
						onChange={(event) => setMessage(event.target.value)}
						disabled={isSubmitting}
						placeholder={t("messagePlaceholder")}
						className="studio-input studio-textarea"
						aria-describedby="message-count"
					/>
				</div>

				{turnstileSiteKey ? (
					<div
						ref={turnstileRef}
						className="w-full overflow-hidden empty:hidden"
						style={{ colorScheme: "light dark" }}
					/>
				) : null}

				{errorKey ? (
					<p role="alert" className="studio-form-error">
						{t(errorKey)}
					</p>
				) : null}

				<div className="studio-form-actions">
					<button type="submit" disabled={!canSubmit} className="studio-cta">
						{isSubmitting ? t("submitting") : t("submit")}
					</button>
				</div>
			</form>
		</>
	);
}
