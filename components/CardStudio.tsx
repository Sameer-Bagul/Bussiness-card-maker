"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  Copy,
  Download,
  RotateCcw,
  Upload,
} from "lucide-react";
import { toast } from "sonner";
import { CardPreview } from "./CardPreview";
import { CardLogo } from "./CardLogos";
import { ThemeToggle } from "./ThemeToggle";
import {
  ACCENT_PRESETS,
  DEFAULT_CARD_STYLE,
  EMPTY_CARD_DATA,
  LOGO_OPTIONS,
  RADIUS_OPTIONS,
  SAMPLE_CARD_DATA,
  TEMPLATE_OPTIONS,
  slugifyFilename,
  type AccentId,
  type CardData,
  type CardStyle,
  type LogoId,
  type RadiusId,
  type TemplateId,
  type ViewMode,
} from "@/lib/card";

type EditorTab = "style" | "front" | "back";
type ExportScale = 2 | 4 | 7;

const EXPORT_PRESETS: Array<{ scale: ExportScale; label: string; hint: string }> = [
  { scale: 2, label: "2x", hint: "Web · 1040×600" },
  { scale: 4, label: "4x", hint: "HD · 2080×1200" },
  { scale: 7, label: "7x", hint: "A4 Print · 3640×2100" },
];

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.download = filename;
  anchor.href = url;
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

function canvasToBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Failed to encode PNG blob"));
    }, "image/png");
  });
}

export function CardStudio() {
  const [formData, setFormData] = useState<CardData>(SAMPLE_CARD_DATA);
  const [template, setTemplate] = useState<TemplateId>("cyber-neon");
  const [styleConfig, setStyleConfig] = useState<CardStyle>(DEFAULT_CARD_STYLE);
  const [viewMode, setViewMode] = useState<ViewMode>("both");
  const [editorTab, setEditorTab] = useState<EditorTab>("style");
  const [exportScale, setExportScale] = useState<ExportScale>(7);
  const [printSquareCorners, setPrintSquareCorners] = useState(true);
  const [exporting, setExporting] = useState<"front" | "back" | "both" | null>(
    null
  );
  const [copiedJson, setCopiedJson] = useState(false);

  const frontRef = useRef<HTMLDivElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const bothRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const updateField = <K extends keyof CardData>(field: K, value: CardData[K]) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      toast.error("Please choose an image under 2 MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setFormData((prev) => ({
          ...prev,
          logo: "custom",
          customLogoUrl: reader.result as string,
        }));
        toast.success("Custom logo loaded");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(
        JSON.stringify({ template, ...formData, customLogoUrl: undefined }, null, 2)
      );
      setCopiedJson(true);
      toast.success("Card JSON copied");
      setTimeout(() => setCopiedJson(false), 1800);
    } catch {
      toast.error("Could not copy to clipboard");
    }
  };

  const captureCard = async (
    target: HTMLDivElement,
    scale: ExportScale
  ): Promise<HTMLCanvasElement> => {
    const html2canvas = (await import("html2canvas-pro")).default;
    // Wait for web fonts so text renders razor-sharp
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }

    return html2canvas(target, {
      backgroundColor: null,
      scale,
      logging: false,
      useCORS: true,
      onclone: (_doc, clonedEl) => {
        // Ensure zero ancestor CSS transform scaling inside the clone
        let node: HTMLElement | null = clonedEl;
        while (node) {
          node.style.transform = "none";
          node.style.transition = "none";
          node = node.parentElement;
        }
        // Full-bleed 90° square corners for straight-cut print shops
        if (printSquareCorners) {
          clonedEl.style.borderRadius = "0px";
          const inner = clonedEl.firstElementChild as HTMLElement | null;
          if (inner && clonedEl.style.backgroundImage) {
            inner.style.borderRadius = "0px";
          }
        }
      },
    });
  };

  const exportNode = async (
    mode: "front" | "back" | "both"
  ) => {
    setExporting(mode);
    try {
      const preset = EXPORT_PRESETS.find((p) => p.scale === exportScale)!;

      if (mode === "front" || mode === "back") {
        const target = mode === "front" ? frontRef.current : backRef.current;
        if (!target) {
          toast.error(`Switch view to show the ${mode} card first`);
          return;
        }
        const canvas = await captureCard(target, exportScale);
        const blob = await canvasToBlob(canvas);
        downloadBlob(
          blob,
          slugifyFilename(formData.name, `${template}-${mode}-${exportScale}x`)
        );
        toast.success(
          `Exported ${mode} PNG (${canvas.width}×${canvas.height} px)`
        );
        return;
      }

      // Stitch Front + Back cleanly at full native resolution onto one print sheet
      if (!frontRef.current || !backRef.current) {
        toast.error("Switch to Front & Back view to export both sides");
        return;
      }

      const [frontCanvas, backCanvas] = await Promise.all([
        captureCard(frontRef.current, exportScale),
        captureCard(backRef.current, exportScale),
      ]);

      const pad = 40 * exportScale;
      const gap = 36 * exportScale;
      const sheet = document.createElement("canvas");
      sheet.width = Math.max(frontCanvas.width, backCanvas.width) + pad * 2;
      sheet.height = frontCanvas.height + backCanvas.height + pad * 2 + gap;

      const ctx = sheet.getContext("2d");
      if (!ctx) throw new Error("Canvas context unavailable");

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.fillStyle = document.documentElement.classList.contains("light")
        ? "#f4f4f2"
        : "#0f0f11";
      ctx.fillRect(0, 0, sheet.width, sheet.height);

      ctx.drawImage(frontCanvas, pad, pad);
      ctx.drawImage(backCanvas, pad, pad + frontCanvas.height + gap);

      const blob = await canvasToBlob(sheet);
      downloadBlob(
        blob,
        slugifyFilename(formData.name, `${template}-front-back-${exportScale}x`)
      );
      toast.success(
        `Exported ${preset.label} print sheet (${sheet.width}×${sheet.height} px)`
      );
    } catch (error) {
      console.error(error);
      toast.error("Failed to export PNG");
    } finally {
      setExporting(null);
    }
  };

  const inputClass =
    "w-full h-9 px-3 rounded-md bg-surface border border-white/10 text-sm text-fg placeholder:text-fg-muted focus:outline-none focus:border-white/30 transition-colors";

  return (
    <div className="min-h-screen flex flex-col bg-bg text-fg">
      {/* Studio header */}
      <header className="border-b border-white/8 bg-bg/95 backdrop-blur sticky top-0 z-20">
        <div className="max-w-[1440px] mx-auto px-5 h-14 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-fg-secondary hover:text-fg transition-colors shrink-0"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
              <span>Home</span>
            </Link>
            <span className="text-white/15">/</span>
            <span className="text-sm font-medium text-fg truncate">Studio</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <ThemeToggle />
            <button
              type="button"
              onClick={handleCopyJson}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md border border-white/10 text-xs font-medium text-fg-secondary hover:text-fg hover:border-white/20 transition-colors cursor-pointer"
            >
              {copiedJson ? (
                <Check className="h-3.5 w-3.5 text-emerald-400" strokeWidth={1.5} />
              ) : (
                <Copy className="h-3.5 w-3.5" strokeWidth={1.5} />
              )}
              <span className="hidden md:inline">Copy JSON</span>
            </button>

            <div className="hidden lg:flex items-center rounded-md border border-border bg-surface p-0.5">
              {EXPORT_PRESETS.map((preset) => (
                <button
                  key={preset.scale}
                  type="button"
                  title={preset.hint}
                  onClick={() => setExportScale(preset.scale)}
                  className={`h-7 px-2 rounded text-[11px] font-mono font-medium transition-colors cursor-pointer ${
                    exportScale === preset.scale
                      ? "bg-zinc-100 text-zinc-950"
                      : "text-fg-secondary hover:text-fg"
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => exportNode("front")}
              disabled={exporting !== null}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md border border-white/10 text-xs font-medium text-fg-secondary hover:text-fg hover:border-white/20 transition-colors disabled:opacity-50 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span className="hidden sm:inline">
                {exporting === "front" ? "..." : "Front"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => exportNode("back")}
              disabled={exporting !== null}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md border border-white/10 text-xs font-medium text-fg-secondary hover:text-fg hover:border-white/20 transition-colors disabled:opacity-50 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span className="hidden sm:inline">
                {exporting === "back" ? "..." : "Back"}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                viewMode === "front"
                  ? exportNode("front")
                  : viewMode === "back"
                    ? exportNode("back")
                    : exportNode("both")
              }
              disabled={exporting !== null}
              className="inline-flex items-center gap-1.5 h-8 px-3.5 rounded-md bg-zinc-100 text-zinc-950 text-xs font-medium hover:bg-white transition-colors disabled:opacity-50 cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>
                {exporting === "both"
                  ? "Exporting..."
                  : viewMode === "both"
                    ? "Export both"
                    : `Export ${viewMode}`}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main workspace */}
      <main className="flex-1 max-w-[1440px] w-full mx-auto px-5 py-6 grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar: Editor */}
        <aside className="xl:col-span-4 rounded-2xl border border-white/8 bg-surface/60 overflow-hidden">
          {/* Tabs */}
          <div className="grid grid-cols-3 border-b border-white/8 bg-bg/40 p-1 gap-1">
            {(
              [
                { id: "style", label: "Theme & Logo" },
                { id: "front", label: "Front" },
                { id: "back", label: "Back & QR" },
              ] as Array<{ id: EditorTab; label: string }>
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setEditorTab(tab.id)}
                className={`h-8 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  editorTab === tab.id
                    ? "bg-surface-raised text-fg border border-white/10"
                    : "text-fg-secondary hover:text-fg"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-5 space-y-6">
            {editorTab === "style" && (
              <>
                {/* Theme grid */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xs font-medium text-fg-secondary">
                      Card theme
                    </h2>
                    <span className="font-mono text-[11px] text-fg-muted">
                      7 layouts
                    </span>
                  </div>

                  <div className="grid grid-cols-1 gap-2">
                    {TEMPLATE_OPTIONS.map((option) => {
                      const active = template === option.id;
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => setTemplate(option.id)}
                          className={`p-3 rounded-lg text-left border transition-colors cursor-pointer flex items-center gap-3 ${
                            active
                              ? "bg-surface-raised border-white/25 text-fg"
                              : "bg-bg/40 border-white/8 text-fg-secondary hover:border-white/15 hover:text-fg"
                          }`}
                        >
                          <span
                            className={`h-7 w-7 rounded-md bg-gradient-to-br ${option.swatch} shrink-0 border border-white/10`}
                          />
                          <div className="min-w-0">
                            <div className="text-xs font-medium leading-tight">
                              {option.name}
                            </div>
                            <div className="text-[11px] text-fg-muted mt-0.5 truncate">
                              {option.description}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Visual customization: Accent & Radius */}
                <div className="space-y-4 border-t border-white/8 pt-5">
                  <div className="space-y-2.5">
                    <h2 className="text-xs font-medium text-fg-secondary">
                      Accent palette
                    </h2>
                    <div className="grid grid-cols-5 gap-1.5">
                      {ACCENT_PRESETS.map((preset) => {
                        const active = styleConfig.accent === preset.id;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            title={preset.name}
                            onClick={() =>
                              setStyleConfig((prev) => ({
                                ...prev,
                                accent: preset.id as AccentId,
                              }))
                            }
                            className={`h-8 rounded-md border flex items-center justify-center transition-colors cursor-pointer ${
                              active
                                ? "border-fg bg-surface-raised"
                                : "border-border bg-bg/40 hover:border-border-strong"
                            }`}
                          >
                            <span
                              className={`h-4 w-4 rounded-full bg-gradient-to-br ${preset.swatch}`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <h2 className="text-xs font-medium text-fg-secondary">
                      Corner radius
                    </h2>
                    <div className="grid grid-cols-4 gap-1.5">
                      {RADIUS_OPTIONS.map((opt) => {
                        const active = styleConfig.radius === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() =>
                              setStyleConfig((prev) => ({
                                ...prev,
                                radius: opt.id as RadiusId,
                              }))
                            }
                            className={`h-8 rounded-md border text-xs font-medium transition-colors cursor-pointer ${
                              active
                                ? "bg-surface-raised border-border-strong text-fg"
                                : "bg-bg/40 border-border text-fg-secondary hover:text-fg hover:border-border-strong"
                            }`}
                          >
                            {opt.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <label className="flex items-center justify-between gap-2 pt-1 cursor-pointer select-none">
                    <span className="text-[11px] text-fg-secondary">
                      Square 90° corners on export{" "}
                      <span className="text-fg-muted">(print-safe)</span>
                    </span>
                    <input
                      type="checkbox"
                      checked={printSquareCorners}
                      onChange={(e) => setPrintSquareCorners(e.target.checked)}
                      className="h-3.5 w-3.5 accent-zinc-100 rounded cursor-pointer"
                    />
                  </label>
                </div>

                {/* Logo picker */}
                <div className="space-y-3 border-t border-white/8 pt-5">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xs font-medium text-fg-secondary">
                      Logo mark
                    </h2>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1 text-[11px] text-fg-secondary hover:text-fg transition-colors cursor-pointer"
                    >
                      <Upload className="h-3 w-3" strokeWidth={1.5} />
                      <span>Upload</span>
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/png,image/svg+xml,image/jpeg,image/webp"
                      className="hidden"
                      onChange={handleLogoUpload}
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    {LOGO_OPTIONS.map((item) => {
                      const active = formData.logo === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => updateField("logo", item.id as LogoId)}
                          className={`p-2.5 rounded-lg border flex flex-col items-center gap-1.5 transition-colors cursor-pointer ${
                            active
                              ? "bg-surface-raised border-white/25 text-fg"
                              : "bg-bg/40 border-white/8 text-fg-muted hover:text-fg hover:border-white/15"
                          }`}
                        >
                          <div className="h-7 w-7 flex items-center justify-center">
                            {item.id === "none" ? (
                              <span className="text-[11px] font-mono">—</span>
                            ) : (
                              <CardLogo
                                logo={item.id}
                                variant={active ? "cyan" : "mono"}
                                className="h-7 w-7"
                              />
                            )}
                          </div>
                          <span className="text-[10.5px] font-medium">
                            {item.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {formData.customLogoUrl && (
                    <button
                      type="button"
                      onClick={() => updateField("logo", "custom")}
                      className={`w-full h-9 rounded-md border text-xs font-medium flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                        formData.logo === "custom"
                          ? "bg-surface-raised border-white/25 text-fg"
                          : "bg-bg/40 border-white/8 text-fg-secondary hover:text-fg"
                      }`}
                    >
                      <CardLogo
                        logo="custom"
                        customUrl={formData.customLogoUrl}
                        className="h-4 w-4"
                      />
                      <span>Use uploaded logo</span>
                    </button>
                  )}
                </div>
              </>
            )}

            {editorTab === "front" && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-medium text-fg-secondary">
                    Front side details
                  </h2>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setFormData(SAMPLE_CARD_DATA);
                        toast.success("Loaded sample data");
                      }}
                      className="text-[11px] text-fg-muted hover:text-fg transition-colors cursor-pointer"
                    >
                      Sample
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setFormData(EMPTY_CARD_DATA);
                        toast.success("Fields cleared");
                      }}
                      className="inline-flex items-center gap-1 text-[11px] text-fg-muted hover:text-fg transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" strokeWidth={1.5} />
                      <span>Clear</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="name" className="block text-xs text-fg-secondary">
                    Full name
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="SAMEER BAGUL"
                    value={formData.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="title" className="block text-xs text-fg-secondary">
                    Role / title
                  </label>
                  <input
                    id="title"
                    type="text"
                    placeholder="AI & FULL-STACK ENGINEER"
                    value={formData.title}
                    onChange={(e) => updateField("title", e.target.value)}
                    className={inputClass}
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="tagline" className="block text-xs text-fg-secondary">
                    Specialties / tagline
                  </label>
                  <input
                    id="tagline"
                    type="text"
                    placeholder="Production AI Agents · RAG · Custom SaaS"
                    value={formData.tagline}
                    onChange={(e) => updateField("tagline", e.target.value)}
                    className={`${inputClass} font-mono text-xs`}
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="badge" className="block text-xs text-fg-secondary">
                    Top-right badge
                  </label>
                  <input
                    id="badge"
                    type="text"
                    placeholder="PUNE / IND · [18.52° N]"
                    value={formData.badge}
                    onChange={(e) => updateField("badge", e.target.value)}
                    className={`${inputClass} font-mono text-xs`}
                  />
                </div>

                <div className="space-y-1.5 border-t border-white/8 pt-4">
                  <label htmlFor="email" className="block text-xs text-fg-secondary">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    placeholder="you@domain.com"
                    value={formData.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className={`${inputClass} font-mono text-xs`}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label htmlFor="phone" className="block text-xs text-fg-secondary">
                      Phone
                    </label>
                    <input
                      id="phone"
                      type="text"
                      placeholder="+91 7841941033"
                      value={formData.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      className={`${inputClass} font-mono text-xs`}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="location"
                      className="block text-xs text-fg-secondary"
                    >
                      Location
                    </label>
                    <input
                      id="location"
                      type="text"
                      placeholder="Pune, India"
                      value={formData.location}
                      onChange={(e) => updateField("location", e.target.value)}
                      className={inputClass}
                    />
                  </div>
                </div>
              </div>
            )}

            {editorTab === "back" && (
              <div className="space-y-4">
                <h2 className="text-xs font-medium text-fg-secondary">
                  Back side &amp; QR code
                </h2>

                <div className="space-y-1.5">
                  <label
                    htmlFor="website"
                    className="block text-xs text-fg-secondary"
                  >
                    Display website
                  </label>
                  <input
                    id="website"
                    type="text"
                    placeholder="sameerbagul.com"
                    value={formData.website}
                    onChange={(e) => updateField("website", e.target.value)}
                    className={`${inputClass} font-mono text-xs`}
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="qrUrl" className="block text-xs text-fg-secondary">
                    QR destination URL
                  </label>
                  <input
                    id="qrUrl"
                    type="text"
                    placeholder="https://sameerbagul.com"
                    value={formData.qrUrl}
                    onChange={(e) => updateField("qrUrl", e.target.value)}
                    className={`${inputClass} font-mono text-xs`}
                  />
                  <p className="text-[11px] text-fg-muted">
                    Leave blank to encode your display website automatically.
                  </p>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="backTagline"
                    className="block text-xs text-fg-secondary"
                  >
                    Back tagline
                  </label>
                  <input
                    id="backTagline"
                    type="text"
                    placeholder="BUILD WITH ME · PRODUCTION AI & FULL-STACK"
                    value={formData.backTagline}
                    onChange={(e) => updateField("backTagline", e.target.value)}
                    className={`${inputClass} font-mono text-xs`}
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 border-t border-white/8 pt-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="github"
                      className="block text-xs text-fg-secondary"
                    >
                      GitHub handle
                    </label>
                    <input
                      id="github"
                      type="text"
                      placeholder="Sameer-Bagul"
                      value={formData.github}
                      onChange={(e) => updateField("github", e.target.value)}
                      className={`${inputClass} font-mono text-xs`}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="linkedin"
                      className="block text-xs text-fg-secondary"
                    >
                      LinkedIn handle
                    </label>
                    <input
                      id="linkedin"
                      type="text"
                      placeholder="in/sameer-bagul"
                      value={formData.linkedin}
                      onChange={(e) => updateField("linkedin", e.target.value)}
                      className={`${inputClass} font-mono text-xs`}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="instagram"
                    className="block text-xs text-fg-secondary"
                  >
                    Instagram handle
                  </label>
                  <input
                    id="instagram"
                    type="text"
                    placeholder="sameerbagul.builds"
                    value={formData.instagram}
                    onChange={(e) => updateField("instagram", e.target.value)}
                    className={`${inputClass} font-mono text-xs`}
                  />
                </div>
              </div>
            )}
          </div>
        </aside>

        {/* Right: Proof Stage */}
        <section className="xl:col-span-8 flex flex-col gap-4 xl:sticky xl:top-20">
          {/* Stage toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 rounded-md border border-white/10 bg-surface p-0.5">
              {(["both", "front", "back"] as ViewMode[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setViewMode(mode)}
                  className={`px-3 py-1 rounded text-xs font-medium capitalize transition-colors cursor-pointer ${
                    viewMode === mode
                      ? "bg-zinc-100 text-zinc-950"
                      : "text-fg-secondary hover:text-fg"
                  }`}
                >
                  {mode === "both" ? "Front & Back" : mode}
                </button>
              ))}
            </div>

            <span className="font-mono text-[11px] text-fg-muted">
              520 × 300 px · {exportScale}x export ({520 * exportScale}×
              {300 * exportScale})
            </span>
          </div>

          {/* Proof canvas */}
          <div className="min-h-[460px] rounded-2xl border border-white/8 bg-surface proof-grid p-6 sm:p-8 flex flex-col items-center justify-center overflow-x-auto">
            {viewMode === "both" ? (
              <div
                ref={bothRef}
                className="flex flex-col items-center gap-7 p-4 rounded-xl"
              >
                <div className="flex flex-col items-center gap-2.5">
                  <div className="scale-[0.65] sm:scale-[0.88] lg:scale-100 origin-center -my-10 sm:-my-4 lg:my-0">
                    <CardPreview
                      ref={frontRef}
                      template={template}
                      data={formData}
                      side="front"
                      styleConfig={styleConfig}
                    />
                  </div>
                  <span className="font-mono text-[10.5px] tracking-[0.18em] text-fg-muted uppercase">
                    Front
                  </span>
                </div>

                <div className="flex flex-col items-center gap-2.5">
                  <div className="scale-[0.65] sm:scale-[0.88] lg:scale-100 origin-center -my-10 sm:-my-4 lg:my-0">
                    <CardPreview
                      ref={backRef}
                      template={template}
                      data={formData}
                      side="back"
                      styleConfig={styleConfig}
                    />
                  </div>
                  <span className="font-mono text-[10.5px] tracking-[0.18em] text-fg-muted uppercase">
                    Back
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <div className="scale-[0.65] sm:scale-[0.9] lg:scale-105 origin-center">
                  <CardPreview
                    ref={viewMode === "front" ? frontRef : backRef}
                    template={template}
                    data={formData}
                    side={viewMode}
                    styleConfig={styleConfig}
                  />
                </div>
                <span className="font-mono text-[10.5px] tracking-[0.18em] text-fg-muted uppercase mt-2">
                  {viewMode}
                </span>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
