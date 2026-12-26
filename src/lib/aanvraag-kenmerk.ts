/** Willekeurig kenmerk voor één aanvraag, zonder persoonsgegevens. Google Ads telt elk kenmerk hoogstens één keer (transaction_id). */
export const nieuwKenmerk = (): string =>
  globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
