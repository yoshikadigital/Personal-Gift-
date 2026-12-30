import { AnimatePresence, motion } from 'motion/react';
import { Check, Copy, Download, RotateCcw, Upload, X } from 'lucide-react';
import { type ChangeEvent, useEffect, useRef, useState } from 'react';
import {
  type BirthdayBook,
  type ScratchVoucherItem,
  THEME_OPTIONS,
  type ThemeAccent,
} from '../types';
import { MODAL_BACKDROP_TRANSITION, STORYBOOK_SPRING } from '../utils/motionTokens';
import type { PeanutsWorldData } from '../utils/peanutsWorldStore';

export interface FullTemplateBundle {
  book: BirthdayBook;
  themeAccent: ThemeAccent;
  worldData: PeanutsWorldData;
  vouchers: ScratchVoucherItem[];
}

export const DEFAULT_VOUCHERS: ScratchVoucherItem[] = [
  {
    id: 'movie_veto',
    number: 'NO. 01',
    title: 'Movie Night Pick',
    perk: 'Full remote control for one cozy evening. You pick the film, the blankets, and the snacks—no debates allowed.',
    finePrint: 'Popcorn strongly encouraged',
    accent: '#C53127',
  },
  {
    id: 'cocoa_run',
    number: 'NO. 02',
    title: 'Hot Cocoa & Treat Run',
    perk: 'One spontaneous coffee, hot chocolate, or bakery detour whenever the afternoon needs a little boost.',
    finePrint: 'Redeemable on any chilly day',
    accent: '#2F6B3B',
  },
  {
    id: 'kitchen_dance',
    number: 'NO. 03',
    title: 'DJ for the Evening',
    perk: 'You control the entire speaker queue—holiday classics, acoustic favorites, or full sing-along throwbacks.',
    finePrint: 'Zero skips on your top picks',
    accent: '#B68018',
  },
  {
    id: 'warm_hug',
    number: 'NO. 04',
    title: 'No-Chores Holiday Pass',
    perk: 'Swap out one everyday errand or chore for a slow afternoon with a book, a nap, or something warm to eat.',
    finePrint: 'No expiry · cash in whenever',
    accent: '#233B52',
  },
];

function encodeBase64Url(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let bin = '';
  for (let i = 0; i < bytes.length; i += 1) bin += String.fromCharCode(bytes[i]);
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export function buildTemplateShareUrl(bundle: FullTemplateBundle): string {
  const compact = {
    h: bundle.book.honoreeName,
    hl: bundle.book.headline,
    d: bundle.book.birthdayDate,
    t: bundle.themeAccent,
    s: bundle.worldData.settings,
    v: bundle.vouchers,
  };
  return `${window.location.origin}${window.location.pathname}#gift=${encodeBase64Url(
    JSON.stringify(compact)
  )}`;
}

export function parseTemplateShareHash(): Partial<{
  honoreeName: string;
  headline: string;
  birthdayDate: string;
  themeAccent: ThemeAccent;
  settings: PeanutsWorldData['settings'];
  vouchers: ScratchVoucherItem[];
}> | null {
  try {
    const hash = window.location.hash || '';
    const m = hash.match(/^#gift=([A-Za-z0-9\-_]+)$/);
    if (!m) return null;
    const norm = m[1].replace(/-/g, '+').replace(/_/g, '/');
    const pad = norm.padEnd(norm.length + ((4 - (norm.length % 4)) % 4), '=');
    const bin = atob(pad);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
    const raw = JSON.parse(new TextDecoder().decode(bytes)) as {
      h?: string;
      hl?: string;
      d?: string;
      t?: ThemeAccent;
      s?: PeanutsWorldData['settings'];
      v?: ScratchVoucherItem[];
    };
    return {
      honoreeName: typeof raw.h === 'string' ? raw.h : undefined,
      headline: typeof raw.hl === 'string' ? raw.hl : undefined,
      birthdayDate: typeof raw.d === 'string' ? raw.d : undefined,
      themeAccent: raw.t,
      settings: raw.s,
      vouchers: Array.isArray(raw.v) && raw.v.length > 0 ? raw.v : undefined,
    };
  } catch {
    return null;
  }
}

interface TemplateStudioModalProps {
  open: boolean;
  bundle: FullTemplateBundle;
  onChange: (next: FullTemplateBundle) => void;
  onReset: () => void;
  onClose: () => void;
}

type StudioTab = 'basics' | 'letter' | 'vouchers' | 'music' | 'share';

export function TemplateStudioModal({
  open,
  bundle,
  onChange,
  onReset,
  onClose,
}: TemplateStudioModalProps) {
  const [tab, setTab] = useState<StudioTab>('basics');
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const shareUrl = typeof window !== 'undefined' ? buildTemplateShareUrl(bundle) : '';

  const updateSettings = (partial: Partial<PeanutsWorldData['settings']>) => {
    onChange({
      ...bundle,
      worldData: {
        ...bundle.worldData,
        settings: { ...bundle.worldData.settings, ...partial },
      },
    });
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatus('Select and copy the URL field manually.');
    }
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(bundle, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'christmas-special-template.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleImport = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<FullTemplateBundle>;
        onChange({
          book: parsed.book ? { ...bundle.book, ...parsed.book } : bundle.book,
          themeAccent: parsed.themeAccent || bundle.themeAccent,
          worldData: parsed.worldData
            ? {
                ...bundle.worldData,
                ...parsed.worldData,
                settings: {
                  ...bundle.worldData.settings,
                  ...(parsed.worldData.settings || {}),
                },
              }
            : bundle.worldData,
          vouchers: Array.isArray(parsed.vouchers) && parsed.vouchers.length > 0
            ? parsed.vouchers
            : bundle.vouchers,
        });
        setStatus('Template JSON loaded!');
      } catch {
        setStatus('Invalid JSON file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const tabs: Array<{ id: StudioTab; label: string }> = [
    { id: 'basics', label: 'Basics' },
    { id: 'letter', label: 'Eve Letter' },
    { id: 'vouchers', label: 'Scratch Cards' },
    { id: 'music', label: 'Music' },
    { id: 'share', label: 'Share & JSON' },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Template Studio"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={MODAL_BACKDROP_TRANSITION}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#1A1917]/55 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={STORYBOOK_SPRING}
            onClick={(e) => e.stopPropagation()}
            className="comic-panel bg-[#FFFDF7] rounded-2xl max-w-2xl w-full max-h-[92dvh] flex flex-col overflow-hidden"
          >
            <div className="flex items-start justify-between gap-3 px-4 py-3.5 sm:px-6 sm:py-4 border-b border-[#1A1917]/15 bg-[#FAF7F0]">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#1A1917]">
                  Template Studio
                </h2>
                <p className="text-xs text-[#5C5852] mt-0.5">
                  Personalize names, colors, vouchers, music, and the sealed letter—all edits save locally.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Template Studio"
                className="w-9 h-9 rounded-lg border-2 border-[#1A1917] bg-white flex items-center justify-center hover:bg-[#F2ECE1] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="px-4 py-2.5 sm:px-6 sm:py-3 border-b border-[#1A1917]/15 flex items-center gap-1 overflow-x-auto">
              {tabs.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setTab(t.id);
                    setStatus(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
                    tab === t.id
                      ? 'bg-[#1A1917] text-white'
                      : 'text-[#5C5852] hover:bg-[#F2ECE1]'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="p-4 sm:p-6 overflow-y-auto flex-1 flex flex-col gap-4">
              {tab === 'basics' && (
                <>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-1.5">
                      <span className="text-xs font-semibold">Recipient Name</span>
                      <input
                        type="text"
                        value={bundle.book.honoreeName}
                        onChange={(e) =>
                          onChange({
                            ...bundle,
                            book: { ...bundle.book, honoreeName: e.target.value },
                          })
                        }
                        placeholder="Leave blank for generic greeting"
                        className="px-3 py-2 rounded-lg border-2 border-[#1A1917] bg-white text-sm"
                      />
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="text-xs font-semibold">Date Label</span>
                      <input
                        type="text"
                        value={bundle.book.birthdayDate}
                        onChange={(e) =>
                          onChange({
                            ...bundle,
                            book: { ...bundle.book, birthdayDate: e.target.value },
                          })
                        }
                        placeholder="December 25"
                        className="px-3 py-2 rounded-lg border-2 border-[#1A1917] bg-white text-sm"
                      />
                    </label>
                  </div>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold">Opening Greeting</span>
                    <input
                      type="text"
                      value={bundle.worldData.settings.openingGreeting}
                      onChange={(e) => updateSettings({ openingGreeting: e.target.value })}
                      className="px-3 py-2 rounded-lg border-2 border-[#1A1917] bg-white text-sm"
                    />
                  </label>
                  <div>
                    <span className="block text-xs font-semibold mb-2">Accent Color</span>
                    <div className="flex flex-wrap gap-2">
                      {THEME_OPTIONS.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => onChange({ ...bundle, themeAccent: opt.id })}
                          className={`px-3.5 py-2 rounded-lg border-2 text-xs font-medium inline-flex items-center gap-2 cursor-pointer ${
                            bundle.themeAccent === opt.id
                              ? 'border-[#1A1917] bg-[#F2ECE1]'
                              : 'border-[#1A1917]/25 bg-white'
                          }`}
                        >
                          <span
                            className="w-3 h-3 rounded-full border border-[#1A1917]"
                            style={{ backgroundColor: opt.swatch }}
                          />
                          <span>{opt.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {tab === 'letter' && (
                <div className="flex flex-col gap-3">
                  <label className="flex flex-col gap-1">
                    <span className="text-xs font-semibold">Greeting</span>
                    <input
                      type="text"
                      value={bundle.worldData.settings.finalLetterGreeting}
                      onChange={(e) => updateSettings({ finalLetterGreeting: e.target.value })}
                      className="px-3 py-2 rounded-lg border-2 border-[#1A1917] bg-white text-sm"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="text-xs font-semibold">Body</span>
                    <textarea
                      rows={8}
                      value={bundle.worldData.settings.finalLetterBody}
                      onChange={(e) => updateSettings({ finalLetterBody: e.target.value })}
                      className="px-3 py-2 rounded-lg border-2 border-[#1A1917] bg-white text-sm leading-relaxed"
                    />
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold">Closing</span>
                      <input
                        type="text"
                        value={bundle.worldData.settings.finalLetterClosing}
                        onChange={(e) => updateSettings({ finalLetterClosing: e.target.value })}
                        className="px-3 py-2 rounded-lg border-2 border-[#1A1917] bg-white text-sm"
                      />
                    </label>
                    <label className="flex flex-col gap-1">
                      <span className="text-xs font-semibold">Signature</span>
                      <input
                        type="text"
                        value={bundle.worldData.settings.finalLetterSignature}
                        onChange={(e) => updateSettings({ finalLetterSignature: e.target.value })}
                        className="px-3 py-2 rounded-lg border-2 border-[#1A1917] bg-white text-sm"
                      />
                    </label>
                  </div>
                </div>
              )}

              {tab === 'vouchers' && (
                <div className="flex flex-col gap-3">
                  {bundle.vouchers.map((v, idx) => (
                    <div key={v.id} className="p-4 rounded-xl bg-[#FAF7F0] border border-[#1A1917]/20 flex flex-col gap-2">
                      <span className="font-mono text-[11px] text-[#5C5852]">{v.number}</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={v.title}
                          onChange={(e) => {
                            const next = [...bundle.vouchers];
                            next[idx] = { ...v, title: e.target.value };
                            onChange({ ...bundle, vouchers: next });
                          }}
                          className="px-3 py-2 rounded-lg border-2 border-[#1A1917] bg-white text-sm"
                        />
                        <input
                          type="text"
                          value={v.finePrint}
                          onChange={(e) => {
                            const next = [...bundle.vouchers];
                            next[idx] = { ...v, finePrint: e.target.value };
                            onChange({ ...bundle, vouchers: next });
                          }}
                          className="px-3 py-2 rounded-lg border-2 border-[#1A1917] bg-white text-sm"
                        />
                      </div>
                      <textarea
                        rows={2}
                        value={v.perk}
                        onChange={(e) => {
                          const next = [...bundle.vouchers];
                          next[idx] = { ...v, perk: e.target.value };
                          onChange({ ...bundle, vouchers: next });
                        }}
                        className="px-3 py-2 rounded-lg border-2 border-[#1A1917] bg-white text-sm"
                      />
                    </div>
                  ))}
                </div>
              )}

              {tab === 'music' && (
                <div className="flex flex-col gap-3">
                  <label className="flex flex-col gap-1">
                    <span className="text-xs font-semibold">Song Title</span>
                    <input
                      type="text"
                      value={bundle.worldData.settings.musicTitle}
                      onChange={(e) => updateSettings({ musicTitle: e.target.value })}
                      className="px-3 py-2 rounded-lg border-2 border-[#1A1917] bg-white text-sm"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="text-xs font-semibold">Artist</span>
                    <input
                      type="text"
                      value={bundle.worldData.settings.musicArtist}
                      onChange={(e) => updateSettings({ musicArtist: e.target.value })}
                      className="px-3 py-2 rounded-lg border-2 border-[#1A1917] bg-white text-sm"
                    />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="text-xs font-semibold">Song URL (optional)</span>
                    <input
                      type="url"
                      value={bundle.worldData.settings.musicUrl}
                      onChange={(e) => updateSettings({ musicUrl: e.target.value })}
                      placeholder="https://open.spotify.com/..."
                      className="px-3 py-2 rounded-lg border-2 border-[#1A1917] bg-white text-sm"
                    />
                  </label>
                </div>
              )}

              {tab === 'share' && (
                <div className="flex flex-col gap-4">
                  <div className="p-4 rounded-xl bg-[#FAF7F0] border border-[#1A1917]/20">
                    <h3 className="font-display text-lg font-bold">Shareable Link</h3>
                    <p className="text-xs text-[#5C5852] mt-1 mb-3">
                      Send this link so a recipient sees your personalized greeting, colors, vouchers, music, and letter immediately.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        readOnly
                        value={shareUrl}
                        className="flex-1 px-3 py-2 rounded-lg border-2 border-[#1A1917] bg-white text-xs font-mono"
                      />
                      <button
                        type="button"
                        onClick={() => void handleCopy()}
                        className="comic-btn-primary px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                      >
                        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copied ? 'Copied' : 'Copy Link'}</span>
                      </button>
                    </div>
                  </div>
                  <div className="p-4 rounded-xl bg-[#FAF7F0] border border-[#1A1917]/20 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={handleExport}
                      className="comic-btn-secondary px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Export JSON</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      className="comic-btn-secondary px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Import JSON</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onReset();
                        setStatus('Reset to impersonal default template.');
                      }}
                      className="comic-btn-secondary px-4 py-2 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Reset Default</span>
                    </button>
                    <input ref={fileRef} type="file" accept="application/json,.json" onChange={handleImport} className="hidden" />
                    {status && <p className="w-full text-xs text-[#2F6B3B]">{status}</p>}
                  </div>
                </div>
              )}
            </div>

            <div className="px-6 py-3 border-t border-[#1A1917]/15 bg-[#FAF7F0] flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="comic-btn-primary px-5 py-2 rounded-lg text-sm font-semibold cursor-pointer"
              >
                Done
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
