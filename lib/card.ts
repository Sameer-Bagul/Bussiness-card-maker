export type TemplateId =
  | "cyber-neon"
  | "code-editor"
  | "obsidian"
  | "terminal"
  | "git"
  | "minimal"
  | "vscode";

export type AccentId = "cyber" | "emerald" | "amber" | "violet" | "mono";
export type RadiusId = "square" | "sharp" | "rounded" | "soft";

export interface CardStyle {
  accent: AccentId;
  radius: RadiusId;
}

export const DEFAULT_CARD_STYLE: CardStyle = {
  accent: "cyber",
  radius: "rounded",
};

export interface AccentPreset {
  id: AccentId;
  name: string;
  primary: string;
  secondary: string;
  tertiary: string;
  swatch: string;
}

export const ACCENT_PRESETS: AccentPreset[] = [
  {
    id: "cyber",
    name: "Cyan / Pink",
    primary: "#22d3ee",
    secondary: "#ec4899",
    tertiary: "#4ade80",
    swatch: "from-cyan-400 to-pink-500",
  },
  {
    id: "emerald",
    name: "Emerald",
    primary: "#34d399",
    secondary: "#2dd4bf",
    tertiary: "#a3e635",
    swatch: "from-emerald-400 to-teal-400",
  },
  {
    id: "amber",
    name: "Amber",
    primary: "#fbbf24",
    secondary: "#f97316",
    tertiary: "#fde047",
    swatch: "from-amber-400 to-orange-500",
  },
  {
    id: "violet",
    name: "Violet",
    primary: "#a78bfa",
    secondary: "#38bdf8",
    tertiary: "#f472b6",
    swatch: "from-violet-400 to-sky-400",
  },
  {
    id: "mono",
    name: "Mono",
    primary: "#f4f4f5",
    secondary: "#a1a1aa",
    tertiary: "#d4d4d8",
    swatch: "from-zinc-100 to-zinc-500",
  },
];

export const RADIUS_OPTIONS: Array<{
  id: RadiusId;
  name: string;
  className: string;
}> = [
  { id: "square", name: "Square", className: "rounded-none" },
  { id: "sharp", name: "Sharp", className: "rounded-[4px]" },
  { id: "rounded", name: "Rounded", className: "rounded-[14px]" },
  { id: "soft", name: "Soft", className: "rounded-[24px]" },
];

export function getAccentPreset(id: AccentId): AccentPreset {
  return ACCENT_PRESETS.find((a) => a.id === id) ?? ACCENT_PRESETS[0];
}

export function getRadiusClass(id: RadiusId): string {
  return RADIUS_OPTIONS.find((r) => r.id === id)?.className ?? "rounded-[14px]";
}

export type LogoId =
  | "hex-cube"
  | "ribbon-s"
  | "block-s"
  | "code-s"
  | "mesh-s"
  | "none"
  | "custom";

export type CardSide = "front" | "back";
export type ViewMode = "both" | "front" | "back";

export interface CardData {
  name: string;
  title: string;
  tagline: string;
  badge: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  backTagline: string;
  github: string;
  linkedin: string;
  instagram: string;
  qrUrl: string;
  logo: LogoId;
  customLogoUrl?: string;
}

export const SAMPLE_CARD_DATA: CardData = {
  name: "SAMEER BAGUL",
  title: "AI & FULL-STACK DEVELOPER",
  tagline: "Web & Mobile Apps · Websites · AI Agents · SaaS",
  badge: "PUNE / IND · [18.52° N]",
  email: "sameerbagul2004@gmail.com",
  phone: "+91 7841941033",
  location: "Pune, India",
  website: "sameerbagul.com",
  backTagline: "OPEN TO FREELANCE & FULL-TIME ROLES · APPS, WEBSITES & AI",
  github: "Sameer-Bagul",
  linkedin: "in/sameer-bagul",
  instagram: "sameerbagul.builds",
  qrUrl: "https://sameerbagul.com",
  logo: "hex-cube",
};

export const EMPTY_CARD_DATA: CardData = {
  name: "",
  title: "",
  tagline: "",
  badge: "",
  email: "",
  phone: "",
  location: "",
  website: "",
  backTagline: "",
  github: "",
  linkedin: "",
  instagram: "",
  qrUrl: "",
  logo: "hex-cube",
};

export interface TemplateOption {
  id: TemplateId;
  name: string;
  description: string;
  supportsBack: boolean;
  swatch: string;
}

export const TEMPLATE_OPTIONS: TemplateOption[] = [
  {
    id: "cyber-neon",
    name: "Cyber Neon",
    description: "Gradient brackets & glow grid",
    supportsBack: true,
    swatch: "from-cyan-400 via-purple-500 to-pink-500",
  },
  {
    id: "code-editor",
    name: "Code Editor",
    description: "Line-numbered IDE window",
    supportsBack: true,
    swatch: "from-sky-400 via-emerald-400 to-amber-300",
  },
  {
    id: "obsidian",
    name: "Obsidian Matte",
    description: "Monochrome dark slate",
    supportsBack: true,
    swatch: "from-zinc-300 to-zinc-600",
  },
  {
    id: "terminal",
    name: "Terminal CLI",
    description: "Shell prompt & whoami card",
    supportsBack: true,
    swatch: "from-emerald-400 to-green-600",
  },
  {
    id: "git",
    name: "Git Commit",
    description: "Diff lines & PR badge",
    supportsBack: true,
    swatch: "from-emerald-500 via-sky-500 to-purple-500",
  },
  {
    id: "minimal",
    name: "Minimal Light",
    description: "Warm paper letterpress",
    supportsBack: true,
    swatch: "from-stone-100 to-stone-300",
  },
  {
    id: "vscode",
    name: "VS Code",
    description: "Activity bar & JSON tab",
    supportsBack: true,
    swatch: "from-blue-500 to-cyan-400",
  },
];

export const LOGO_OPTIONS: Array<{ id: LogoId; name: string }> = [
  { id: "hex-cube", name: "Hex Cube" },
  { id: "ribbon-s", name: "Ribbon S" },
  { id: "block-s", name: "Block S" },
  { id: "code-s", name: "Code S" },
  { id: "mesh-s", name: "Mesh S" },
  { id: "none", name: "None" },
];

export function resolveQrValue(data: CardData): string {
  const raw = (data.qrUrl || data.website || "").trim();
  if (!raw) return "https://example.com";
  if (/^https?:\/\//i.test(raw)) return raw;
  return `https://${raw}`;
}

export function splitTitleForAccent(title: string): [string, string] {
  const parts = title.trim().split(/\s+/);
  if (parts.length <= 1) return [title.trim(), ""];
  const last = parts.pop() || "";
  return [parts.join(" "), last];
}

export function slugifyFilename(name: string, suffix?: string): string {
  const base =
    (name || "business-card")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "business-card";
  return suffix ? `${base}-${suffix}.png` : `${base}.png`;
}

export function getCardFileName(name: string): string {
  const first = (name.trim().split(/\s+/)[0] || "card")
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, "");
  return `${first || "card"}.json`;
}
