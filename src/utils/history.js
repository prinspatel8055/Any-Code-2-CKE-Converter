const storageKey = "cke-converter-history";

export function loadHistory() {
  try {
    return JSON.parse(localStorage.getItem(storageKey) || "[]");
  } catch {
    return [];
  }
}

export function saveHistory(history) {
  localStorage.setItem(storageKey, JSON.stringify(history));
}
