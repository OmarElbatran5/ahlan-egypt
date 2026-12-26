export type LangCode =
  | "en"
  | "es"
  | "fr"
  | "it"
  | "de"
  | "pt"
  | "ru"
  | "zh-CN"
  | "tr"
  | "ar";

export type LocalizedDict = Partial<Record<LangCode, string>> & { en: string };

export function resolveLangCode(langId?: string): LangCode {
  if (!langId) return "en";
  const raw = langId.trim();
  const lower = raw.toLowerCase();

  if (lower === "zh-cn" || lower === "zh" || lower.startsWith("zh-")) {
    return "zh-CN";
  }
  if (lower.startsWith("ar")) return "ar";
  if (lower.startsWith("es")) return "es";
  if (lower.startsWith("fr")) return "fr";
  if (lower.startsWith("it")) return "it";
  if (lower.startsWith("de")) return "de";
  if (lower.startsWith("pt")) return "pt";
  if (lower.startsWith("ru")) return "ru";
  if (lower.startsWith("tr")) return "tr";
  if (lower.startsWith("en")) return "en";

  return "en";
}

export function pickText(dict: LocalizedDict, langId?: string): string {
  const code = resolveLangCode(langId);
  return dict[code] || dict.en;
}