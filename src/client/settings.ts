import { DEFAULT_CONTEXT, DEFAULT_SESSION_SECONDS, type Context } from "../shared/constants";

export interface Settings {
  sessionSeconds: number;
  /** Last-used practice context, so the picker reopens where Steve left off (D4). */
  context: Context;
}

const KEY = "pocket.settings";

const DEFAULTS: Settings = {
  sessionSeconds: DEFAULT_SESSION_SECONDS,
  context: DEFAULT_CONTEXT,
};

export function loadSettings(): Settings {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULTS };
    const stored: Partial<Settings> = JSON.parse(raw);
    return { ...DEFAULTS, ...stored };
  } catch {
    return { ...DEFAULTS };
  }
}

export function saveSettings(s: Settings): void {
  localStorage.setItem(KEY, JSON.stringify(s));
}
