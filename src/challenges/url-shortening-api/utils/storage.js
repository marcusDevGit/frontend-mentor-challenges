const STORAGE_KEY = "usa_links";

/** Valida se uma string é uma URL HTTP ou HTTPS válida, prevenindo XSS via javascript:. */
export function isSafeHttpUrl(value) {
  if (typeof value !== "string" || !value.trim()) return false;
  try {
    const parsed = new URL(value.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export function saveLinks(links) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(links));
}

export function loadLinks() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    const parsed = JSON.parse(data);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter(
        (item) =>
          item &&
          typeof item.original === "string" &&
          typeof item.shortened === "string" &&
          isSafeHttpUrl(item.shortened),
      )
      .map((item) => ({
        original: item.original,
        shortened: item.shortened,
        copied: false,
      }));
  } catch {
    return [];
  }
}
