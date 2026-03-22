import React, { useState } from 'react';
import {
    ArrowRight,
    ChevronDown,
    Sparkles,
    Palette,
    Type,
    Layers,
    Square,
    Zap,
    Grid,
    Download,
    FileText,
    Check,
    X
} from 'lucide-react';

const NAV = [
    { id: 'foundations', label: 'Foundations', icon: <Layers className="w-4 h-4" /> },
    { id: 'typography', label: 'Typography', icon: <Type className="w-4 h-4" /> },
    { id: 'colors', label: 'Colors', icon: <Palette className="w-4 h-4" /> },
    { id: 'components', label: 'Components', icon: <Square className="w-4 h-4" /> },
    { id: 'grid', label: 'Grid & Space', icon: <Grid className="w-4 h-4" /> },
    { id: 'motion', label: 'Motion', icon: <Zap className="w-4 h-4" /> },
    { id: 'footer', label: 'Footer',   icon: <Download  className="w-4 h-4" /> },
    { id: 'specs',  label: 'Specs',    icon: <FileText  className="w-4 h-4" /> },
];

/* ─── reusable primitives ─────────────────────────────────────── */
const SectionHeading = ({ title, sub }) => (
    <div style={{ maxWidth: 640, marginBottom: 48 }}>
        <h2 style={{ fontFamily: "'Noto Serif JP', serif", fontSize: 'clamp(2rem,4vw,2.75rem)', fontWeight: 700, color: '#FDF9F2', letterSpacing: '-0.025em', borderBottom: '1px solid #1C202B', paddingBottom: 24, marginBottom: 16 }}>{title}</h2>
        {sub && <p style={{ fontSize: '1.125rem', color: '#89929F', lineHeight: 1.7, paddingTop: 12 }}>{sub}</p>}
    </div>
);

const Card = ({ children, style }) => (
    <div style={{ background: '#0B0D14', border: '1px solid #1C202B', borderRadius: 24, padding: 40, ...style }}>{children}</div>
);

const Tag = ({ children, gold }) => (
    <div style={{ display: 'inline-block', border: `1px solid ${gold ? 'rgba(231,193,123,0.4)' : '#2F3543'}`, borderRadius: 999, padding: '4px 14px', color: gold ? '#E7C17B' : '#C0C9D7', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>{children}</div>
);

/* ─── live preview / code toggle ──────────────────────────────── */
const TOKEN_RE = [
    [/^\/\/[^\n]*/, 'cmt'],
    [/^(import|export|from|const|let|var|function|return|default)\b/, 'kw'],
    [/^<\/?[A-Z][A-Za-z.]*/, 'tag'],
    [/^\/>|^<\/|^>/, 'pct'],
    [/^"[^"]*"|^'[^']*'/, 'str'],
    [/^[{}]/, 'pct'],
    [/^[a-z][A-Za-z]*(?=\s*=)/, 'atr'],
    [/^\s+/, 'ws'],
    [/^[^\s<>{}()"']+/, 'txt'],
    [/^./, 'txt'],
];
const TOK_CLR = { kw: '#c678dd', tag: '#61afef', pct: '#abb2bf', str: '#98c379', atr: '#e5c07b', cmt: '#5c6370', ws: null, txt: '#abb2bf' };
function tokenize(src) {
    const out = [];
    while (src.length) {
        for (const [re, t] of TOKEN_RE) {
            const m = src.match(re);
            if (m) { out.push([m[0], t]); src = src.slice(m[0].length); break; }
        }
    }
    return out;
}
const CodeBlock = ({ code }) => (
    <pre style={{ margin: 0, fontFamily: "'Courier New', Courier, monospace", fontSize: 12, lineHeight: 1.8, overflowX: 'auto', padding: '20px 24px', background: '#07080C', whiteSpace: 'pre' }}>
        {tokenize(code).map(([text, type], i) => (
            <span key={i} style={{ color: TOK_CLR[type] ?? '#abb2bf' }}>{text}</span>
        ))}
    </pre>
);
const LiveBlock = ({ preview, code, height = 140 }) => {
    const [tab, setTab] = useState('preview');
    const [cpd, setCpd] = useState(false);
    const doCopy = () => { navigator.clipboard.writeText(code); setCpd(true); setTimeout(() => setCpd(false), 1500); };
    return (
        <div style={{ border: '1px solid #1C202B', borderRadius: 10, overflow: 'hidden' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '6px 10px', background: '#11151C', borderBottom: '1px solid #1C202B' }}>
                <div style={{ display: 'flex', gap: 2 }}>
                    {[['preview', '⊙  Preview'], ['code', '</>  Code']].map(([id, lbl]) => (
                        <button key={id} onClick={() => setTab(id)} style={{ padding: '4px 12px', borderRadius: 6, fontSize: 11, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer', border: tab === id ? '1px solid #2F3543' : '1px solid transparent', background: tab === id ? '#1C202B' : 'transparent', color: tab === id ? '#FDF9F2' : '#596070', letterSpacing: '0.03em' }}>{lbl}</button>
                    ))}
                </div>
                <button onClick={doCopy} style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '4px 12px', borderRadius: 6, fontSize: 11, fontWeight: 600, fontFamily: 'inherit', cursor: 'pointer', border: '1px solid transparent', background: 'transparent', color: cpd ? '#E7C17B' : '#596070', transition: 'color 0.2s' }}>
                    {cpd && <Check style={{ width: 10, height: 10 }} />}{cpd ? '  Copied!' : 'Copy'}
                </button>
            </div>
            {tab === 'preview'
                ? <div style={{ height, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#07080C' }}>{preview}</div>
                : <CodeBlock code={code} />
            }
        </div>
    );
};

/* ─── sections ────────────────────────────────────────────────── */

const BRAND_BRIEF = `KIZUNA — DESIGN SYSTEM BRIEF
═══════════════════════════════════════════════════════

BRAND
Kizuna is a premium activation agency for community-driven game studios.
The brand operates at the intersection of editorial authority and behavioral
precision — dark, structured, and intentionally restrained. Gold is the sole
accent, used sparingly so every instance carries weight.

VOICE
Direct (not blunt) · Confident (not arrogant) · Precise (not verbose) · Sharp (not cold)

TYPOGRAPHY
Headlines:  Noto Serif JP — 900 (display), 700 (headings), 600 (sub-heads)
Interface:  Lexend — 700 (labels/CTAs), 500 (body emphasis), 400 (body)
Primary heading token: Headings/2XL · 3rem / 3.5rem line-height · weight 900

COLORS — CORE PALETTE
Shin'en (dark structure):
  900 #07080C  800 #0B0D14  700 #11151C  600 #1C202B  500 #2F3543
  400 #434A57  300 #596070  200 #707887  100 #89929F  050 #A4ADBB  000 #C0C9D7

Kincha (gold accent):
  999 #31230F  900 #615134  800 #7F6A44  700 #A48957  600 #D2B070
  500 #E7C17B  400 #ECCD95  300 #EFD5A7  200 #F4E2C2  100 #F8ECD6  050 #FDF9F2

COLORS — SEMANTIC TOKENS
--bg-base:        #07080C   Page background
--bg-surface:     #0B0D14   Card / panel surface
--bg-inset:       #11151C   Inner card / dark button fill
--bg-elevated:    #1C202B   Hover state / toggle
--border:         #1C202B   Default border
--text-primary:   #FDF9F2   Headlines / labels
--text-secondary: #C0C9D7   Body copy
--text-muted:     #89929F   Captions / sub-text
--accent:         #E7C17B   CTAs / highlights (Kincha/500)

BUTTONS
Primary CTA:  #E7C17B fill · #07080C text · 999px radius · 48px height · icon well right
              Hover → Kincha/700 #A48957 · Active → scale(0.97) · Loading → spinner in well
Secondary:    #1C202B fill · #FDF9F2 text · subtle border · icon well right
Ghost:        #E7C17B border · transparent fill · no icon well · tertiary actions only
Dark:         dark gradient fill · inset 1px top highlight · secondary on dark surfaces`;

const Foundations = () => {
    const [copied, setCopied] = useState(false);
    const doCopy = () => {
        navigator.clipboard.writeText(BRAND_BRIEF);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 80 }}>
            <SectionHeading
                title="Design Foundations"
                sub="The core principles that govern every visual decision in the Kizuna system. Calm confidence, editorial authority, and behavioral clarity."
            />

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 24 }}>
                {[
                    { label: 'Calm Confidence', desc: 'Dark, structured environments that feel intentional — never cluttered. Space is a design element.' },
                    { label: 'Editorial Authority', desc: 'Serif headlines anchor every page. The brand speaks with considered weight, not noise.' },
                    { label: 'Behavioral Clarity', desc: 'Every interactive element has a precise job. CTAs convert. Labels orient. Icons anchor.' },
                    { label: 'Premium Restraint', desc: 'Gold accent is used sparingly. Its impact comes from restraint, not saturation.' },
                ].map(p => (
                    <Card key={p.label}>
                        <h3 style={{ fontFamily: "'Noto Serif JP', serif", fontSize: '1.375rem', fontWeight: 700, color: '#FDF9F2', marginBottom: 16 }}>{p.label}</h3>
                        <p style={{ color: '#89929F', fontSize: '0.9rem', lineHeight: 1.7 }}>{p.desc}</p>
                    </Card>
                ))}
            </div>

            <Card>
                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', borderBottom: '1px solid #1C202B', paddingBottom: 16, marginBottom: 32 }}>
                    <h3 style={{ fontFamily: "'Noto Serif JP', serif", fontSize: '1.75rem', fontWeight: 700, color: '#FDF9F2' }}>Brand Voice</h3>
                    <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#89929F', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Tone Principles</span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 32 }}>
                    {[
                        { is: 'Direct', not: 'Blunt' },
                        { is: 'Confident', not: 'Arrogant' },
                        { is: 'Precise', not: 'Verbose' },
                        { is: 'Sharp', not: 'Cold' },
                    ].map(v => (
                        <div key={v.is}>
                            <div style={{ fontSize: '1.5rem', fontFamily: "'Noto Serif JP', serif", fontWeight: 700, color: '#E7C17B', marginBottom: 8 }}>{v.is}</div>
                            <div style={{ fontSize: '0.8rem', color: '#596070', textTransform: 'uppercase', letterSpacing: '0.1em' }}>not {v.not}</div>
                        </div>
                    ))}
                </div>
            </Card>

            {/* Design Brief — copyable LLM context */}
            <Card>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', borderBottom: '1px solid #1C202B', paddingBottom: 20, marginBottom: 32 }}>
                    <div>
                        <div style={{ display: 'inline-block', padding: '2px 10px', borderRadius: 6, background: 'rgba(231,193,123,0.1)', border: '1px solid rgba(231,193,123,0.3)', color: '#E7C17B', fontFamily: 'monospace', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>LLM Context</div>
                        <h3 style={{ fontFamily: "'Noto Serif JP', serif", fontSize: '1.75rem', fontWeight: 700, color: '#FDF9F2', marginBottom: 8 }}>Design Brief</h3>
                        <p style={{ fontSize: 13, color: '#89929F', lineHeight: 1.6, maxWidth: 480, margin: 0 }}>A portable brand brief — paste into any LLM to give it full context on the Kizuna identity, color system, and component tokens.</p>
                    </div>
                    <button
                        onClick={doCopy}
                        style={{
                            display: 'flex', alignItems: 'center', gap: 8,
                            padding: '10px 20px', borderRadius: 999, border: 'none', cursor: 'pointer',
                            fontFamily: 'inherit', fontSize: 13, fontWeight: 700, lineHeight: 1,
                            background: copied ? 'rgba(52,211,153,0.15)' : '#E7C17B',
                            color: copied ? '#34d399' : '#07080C',
                            boxShadow: copied ? 'none' : '0 0 24px -6px rgba(231,193,123,0.5)',
                            transition: 'all 0.2s ease-out', flexShrink: 0,
                        }}
                    >
                        {copied
                            ? <><Check style={{ width: 13, height: 13 }} /> Copied to clipboard</>
                            : 'Copy Brief'
                        }
                    </button>
                </div>
                <pre style={{
                    fontFamily: "'Courier New', Courier, monospace", fontSize: 11.5, lineHeight: 1.75,
                    color: '#89929F', background: '#07080C', borderRadius: 12,
                    border: '1px solid #1C202B', padding: '24px 28px',
                    whiteSpace: 'pre', overflowX: 'auto', margin: 0,
                }}>
                    {BRAND_BRIEF.split('\n').map((line, i) => {
                        const isHeading = /^[A-Z\s—]+$/.test(line.trim()) && line.trim().length > 0;
                        const isDivider = line.startsWith('═');
                        const isToken = line.startsWith('--');
                        return (
                            <span key={i} style={{
                                display: 'block',
                                color: isDivider ? '#1C202B' : isHeading ? '#E7C17B' : isToken ? '#61afef' : '#89929F',
                                fontWeight: isHeading ? 700 : 400,
                            }}>{line || '\u00A0'}</span>
                        );
                    })}
                </pre>
            </Card>
        </div>
    );
};

const Typography = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 80 }}>
        <SectionHeading
            title="Typography Scale"
            sub="A dual-font system pairing elegant editorial serifs for hierarchy with highly legible geometric sans-serifs for interface components."
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(380px,1fr))', gap: 48 }}>
            {/* Noto Serif JP */}
            <Card>
                <Tag gold>Website Headings</Tag>
                <h3 style={{ fontFamily: "'Noto Serif JP', serif", fontSize: '3rem', fontWeight: 700, color: '#FDF9F2', marginBottom: 32 }}>Noto Serif JP</h3>
                <div style={{ fontFamily: "'Noto Serif JP', serif", color: '#89929F', fontSize: '1.125rem', lineHeight: 1.8, letterSpacing: '0.05em', marginBottom: 40 }}>
                    AaBbCcDdEeFfGg<br />
                    HhIiJjKkLlMmNn<br />
                    01234567890
                </div>
                <div style={{ background: '#07080C', padding: 24, borderRadius: 16, border: '1px solid #1C202B', marginBottom: 40, display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {[{ w: 300, l: 'Light 300' }, { w: 400, l: 'Regular 400' }, { w: 600, l: 'SemiBold 600' }, { w: 700, l: 'Bold 700' }, { w: 900, l: 'Black 900', new: true }].map(f => (
                        <div key={f.w} style={{ display: 'flex', justifyContent: 'space-between', fontFamily: "'Noto Serif JP', serif", fontWeight: f.w, fontSize: '1.125rem', color: f.w >= 600 ? '#FDF9F2' : '#89929F' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                {f.l}
                                {f.new && <span style={{ background: '#E7C17B', color: '#07080C', fontSize: 7, fontWeight: 700, borderRadius: 4, padding: '1px 5px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>New</span>}
                            </span>
                            <span style={{ opacity: 0.4, fontFamily: 'monospace', fontSize: 11, color: f.w >= 600 ? '#E7C17B' : undefined }}>Aa</span>
                        </div>
                    ))}
                </div>
                {[
                    { name: 'Headings/3XL', size: '4rem',    lh: '4.5rem',  w: 900 },
                    { name: 'Headings/2XL', size: '3rem',    lh: '3.5rem',  w: 900, primary: true },
                    { name: 'Headings/XL',  size: '2.25rem', lh: '2.75rem', w: 900 },
                    { name: 'Headings/LG',  size: '2rem',    lh: '2.5rem',  w: 900, new: true },
                    { name: 'Headings/MD',  size: '1.625rem',lh: '2.125rem',w: 900, new: true },
                    { name: 'Headings/SM',  size: '1.25rem', lh: '1.75rem', w: 700 },
                ].map(h => (
                    <div key={h.name} style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', borderBottom: '1px solid #1C202B', padding: '16px 0' }}>
                        <span style={{ fontFamily: "'Noto Serif JP', serif", fontSize: h.size, fontWeight: h.w, color: h.primary ? '#E7C17B' : '#FDF9F2', lineHeight: 1 }}>{h.name}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                            {h.new && <span style={{ background: '#E7C17B', color: '#07080C', fontSize: 7, fontWeight: 700, borderRadius: 4, padding: '1px 5px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>New</span>}
                            {h.primary && <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#E7C17B', border: '1px solid rgba(231,193,123,0.3)', padding: '2px 8px', borderRadius: 4 }}>PRIMARY</span>}
                            <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#596070' }}>{h.size} / {h.lh}</span>
                            <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#434A57' }}>{h.w}</span>
                        </div>
                    </div>
                ))}
            </Card>

            {/* Lexend */}
            <Card>
                <Tag>Interface & Body</Tag>
                <h3 style={{ fontSize: '3rem', fontWeight: 700, color: '#FDF9F2', marginBottom: 32 }}>Lexend</h3>
                <div style={{ color: '#89929F', fontSize: '1.125rem', lineHeight: 1.8, letterSpacing: '0.05em', marginBottom: 40 }}>
                    AaBbCcDdEeFfGg<br />
                    HhIiJjKkLlMmNn<br />
                    01234567890
                </div>
                <div style={{ background: '#07080C', padding: 24, borderRadius: 16, border: '1px solid #1C202B', marginBottom: 40, display: 'flex', flexDirection: 'column', gap: 14 }}>
                    {[{ w: 300, l: 'Light 300' }, { w: 400, l: 'Regular 400' }, { w: 500, l: 'Medium 500' }, { w: 700, l: 'Bold 700' }].map(f => (
                        <div key={f.w} style={{ display: 'flex', justifyContent: 'space-between', fontWeight: f.w, fontSize: '1.125rem', color: f.w >= 500 ? '#FDF9F2' : '#89929F' }}>
                            <span>{f.l}</span>
                            <span style={{ opacity: 0.4, fontFamily: 'monospace', fontSize: 11 }}>Aa</span>
                        </div>
                    ))}
                </div>
                {[
                    { name: 'Body/2XL', size: '1.5rem',    lh: '2rem' },
                    { name: 'Body/XL',  size: '1.25rem',   lh: '1.75rem', default: true },
                    { name: 'Body/LG',  size: '1.125rem',  lh: '1.75rem' },
                    { name: 'Body/MD',  size: '1rem',      lh: '1.625rem', new: true },
                    { name: 'Body/SM',  size: '0.875rem',  lh: '1.5rem' },
                    { name: 'Body/XS',  size: '0.75rem',   lh: '1.25rem' },
                ].map(h => (
                    <div key={h.name} style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', borderBottom: '1px solid #1C202B', padding: '16px 0' }}>
                        <span style={{ fontSize: h.size, color: '#FDF9F2', lineHeight: 1 }}>{h.name}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            {h.new && <span style={{ background: '#E7C17B', color: '#07080C', fontSize: 7, fontWeight: 700, borderRadius: 4, padding: '1px 5px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>New</span>}
                            {h.default && <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#E7C17B', border: '1px solid rgba(231,193,123,0.3)', padding: '2px 8px', borderRadius: 4 }}>DEFAULT</span>}
                            <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#596070' }}>{h.size} / {h.lh}</span>
                        </div>
                    </div>
                ))}
            </Card>
        </div>
    </div>
);

const Colors = () => {
    const [copied, setCopied] = useState(null);

    const copy = (hex) => {
        navigator.clipboard.writeText(hex);
        setCopied(hex);
        setTimeout(() => setCopied(null), 1500);
    };

    const SHINEN = [
        { step: '900', hex: '#07080C' },
        { step: '800', hex: '#0B0D14', active: true },
        { step: '700', hex: '#11151C' },
        { step: '600', hex: '#1C202B' },
        { step: '500', hex: '#2F3543' },
        { step: '400', hex: '#434A57' },
        { step: '300', hex: '#596070' },
        { step: '200', hex: '#707887' },
        { step: '100', hex: '#89929F' },
        { step: '050', hex: '#A4ADBB' },
        { step: '000', hex: '#C0C9D7' },
    ];

    const KINCHA = [
        { step: '999', hex: '#31230F' },
        { step: '900', hex: '#615134' },
        { step: '800', hex: '#7F6A44' },
        { step: '700', hex: '#A48957' },
        { step: '600', hex: '#D2B070' },
        { step: '500', hex: '#E7C17B', active: true },
        { step: '400', hex: '#ECCD95' },
        { step: '300', hex: '#EFD5A7' },
        { step: '200', hex: '#F4E2C2' },
        { step: '100', hex: '#F8ECD6' },
        { step: '050', hex: '#FDF9F2' },
    ];

    const SwatchHint = () => (
        <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#434A57', letterSpacing: '0.06em' }}>Click to copy hex</span>
    );

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 80 }}>
            <SectionHeading
                title="Color Architecture"
                sub="The Kizuna palette balances deeply profound, structured darkness (Shin'en) with sharp, organic warmth (Kincha) to build a premium, calm environment."
            />

            {/* Shin'en */}
            <Card>
                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', borderBottom: '1px solid #1C202B', paddingBottom: 16, marginBottom: 40 }}>
                    <h3 style={{ fontFamily: "'Noto Serif JP', serif", fontSize: '2rem', fontWeight: 700, color: '#FDF9F2' }}>Shin'en</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                        <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#89929F', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Structural Layers</span>
                        <SwatchHint />
                    </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(72px,1fr))', gap: 16 }}>
                    {SHINEN.map(c => (
                        <div key={c.step} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                            <div
                                onClick={() => copy(c.hex)}
                                title={`Copy ${c.hex}`}
                                style={{
                                    backgroundColor: c.hex, width: '100%', aspectRatio: '1', borderRadius: 10,
                                    border: c.active ? '2px solid #E7C17B' : '1px solid rgba(255,255,255,0.06)',
                                    cursor: 'pointer', transition: 'transform 0.15s, box-shadow 0.15s',
                                    boxShadow: copied === c.hex ? '0 0 0 3px #E7C17B' : 'none',
                                    transform: copied === c.hex ? 'scale(0.93)' : 'scale(1)',
                                }}
                            />
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: 12, fontWeight: 700, color: c.active ? '#E7C17B' : '#FDF9F2' }}>{c.step}</div>
                                <div style={{ fontSize: 9, fontFamily: 'monospace', color: copied === c.hex ? '#E7C17B' : '#596070', textTransform: 'uppercase', marginTop: 2, transition: 'color 0.2s' }}>
                                    {copied === c.hex ? 'Copied!' : c.hex}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>

            {/* Kincha */}
            <Card>
                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', borderBottom: '1px solid #1C202B', paddingBottom: 16, marginBottom: 40 }}>
                    <h3 style={{ fontFamily: "'Noto Serif JP', serif", fontSize: '2rem', fontWeight: 700, color: '#E7C17B' }}>Kincha</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                        <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#89929F', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Accent Tokens</span>
                        <SwatchHint />
                    </div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(72px,1fr))', gap: 16 }}>
                    {KINCHA.map(c => (
                        <div key={c.step} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                            <div
                                onClick={() => copy(c.hex)}
                                title={`Copy ${c.hex}`}
                                style={{
                                    backgroundColor: c.hex, width: '100%', aspectRatio: '1', borderRadius: 10,
                                    border: c.active ? '2px solid #FDF9F2' : '1px solid rgba(255,255,255,0.06)',
                                    cursor: 'pointer', transition: 'transform 0.15s, box-shadow 0.15s',
                                    boxShadow: copied === c.hex ? '0 0 0 3px rgba(255,255,255,0.6)' : 'none',
                                    transform: copied === c.hex ? 'scale(0.93)' : 'scale(1)',
                                }}
                            />
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontSize: 12, fontWeight: 700, color: '#FDF9F2' }}>{c.step}</div>
                                <div style={{ fontSize: 9, fontFamily: 'monospace', color: copied === c.hex ? '#E7C17B' : c.active ? '#E7C17B' : '#596070', textTransform: 'uppercase', marginTop: 2, transition: 'color 0.2s' }}>
                                    {copied === c.hex ? 'Copied!' : c.hex}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>

            {/* Semantic tokens */}
            <Card>
                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', borderBottom: '1px solid #1C202B', paddingBottom: 16, marginBottom: 40 }}>
                    <h3 style={{ fontFamily: "'Noto Serif JP', serif", fontSize: '2rem', fontWeight: 700, color: '#FDF9F2' }}>Semantic Tokens</h3>
                    <SwatchHint />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 16 }}>
                    {[
                        { token: '--bg-base',       value: '#07080C', role: 'Page background' },
                        { token: '--bg-surface',    value: '#0B0D14', role: 'Card / panel surface' },
                        { token: '--bg-inset',      value: '#11151C', role: 'Inner card / dark button fill' },
                        { token: '--bg-elevated',   value: '#1C202B', role: 'Hover state / toggle' },
                        { token: '--border',        value: '#1C202B', role: 'Default border' },
                        { token: '--text-primary',  value: '#FDF9F2', role: 'Headlines / labels' },
                        { token: '--text-secondary',value: '#C0C9D7', role: 'Body copy' },
                        { token: '--text-muted',    value: '#89929F', role: 'Captions / sub-text' },
                        { token: '--accent',        value: '#E7C17B', role: 'CTAs / highlights' },
                    ].map(t => (
                        <div
                            key={t.token}
                            onClick={() => copy(t.value)}
                            title={`Copy ${t.value}`}
                            style={{
                                display: 'flex', alignItems: 'center', gap: 16, padding: '14px 16px',
                                background: '#07080C', borderRadius: 12,
                                border: copied === t.value ? '1px solid #E7C17B' : '1px solid #1C202B',
                                cursor: 'pointer', transition: 'border-color 0.2s',
                            }}
                        >
                            <div style={{ width: 36, height: 36, borderRadius: 8, background: t.value, border: '1px solid rgba(255,255,255,0.08)', flexShrink: 0 }} />
                            <div>
                                <div style={{ fontFamily: 'monospace', fontSize: 11, color: '#E7C17B', marginBottom: 4 }}>{t.token}</div>
                                <div style={{ fontSize: 12, color: copied === t.value ? '#E7C17B' : '#89929F', transition: 'color 0.2s' }}>
                                    {copied === t.value ? `Copied ${t.value}!` : t.role}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>

            {/* Toast */}
            {copied && (
                <div style={{
                    position: 'fixed', bottom: 32, left: '50%', transform: 'translateX(-50%)',
                    background: '#E7C17B', color: '#07080C',
                    padding: '10px 24px', borderRadius: 40,
                    fontFamily: 'monospace', fontSize: 13, fontWeight: 700,
                    letterSpacing: '0.04em', zIndex: 9999,
                    boxShadow: '0 4px 32px rgba(231,193,123,0.35)',
                    pointerEvents: 'none',
                }}>
                    {copied} copied to clipboard
                </div>
            )}
        </div>
    );
};

const Components = () => {
    const Spinner = ({ size = 12, color = '#E7C17B' }) => (
        <div style={{ width: size, height: size, borderRadius: '50%', border: `2px solid ${color}33`, borderTopColor: color, animation: 'spin 0.7s linear infinite', flexShrink: 0 }} />
    );

    // Renders any variant × state for the grid
    const GridBtn = ({ variant, state }) => {
        const disabled = state === 'disabled';
        const loading  = state === 'loading';
        const hover    = state === 'hover';
        const focus    = state === 'focus';
        const active   = state === 'active';

        const base = {
            display: 'flex', alignItems: 'center', whiteSpace: 'nowrap',
            fontFamily: 'inherit', fontSize: 13, fontWeight: 700, lineHeight: 1,
            borderRadius: 999, border: 'none',
            cursor: disabled || loading ? 'not-allowed' : 'pointer',
            opacity: disabled ? 0.4 : 1,
            outline: focus ? '2px solid #E7C17B' : 'none',
            outlineOffset: focus ? 3 : 0,
            transform: active ? 'scale(0.97)' : 'scale(1)',
            transition: 'all 0.15s ease-out',
            paddingTop: 7, paddingBottom: 7, paddingLeft: 16,
        };
        const W = 30; // well size — keeps all grid buttons at 44px height

        const Well = ({ bg, border: b, children }) => (
            <div style={{ width: W, height: W, borderRadius: '50%', background: bg, border: b, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {children}
            </div>
        );

        if (variant === 'primary') {
            const bg = active ? '#8B7348' : hover ? '#A48957' : '#E7C17B';
            return (
                <button style={{ ...base, paddingRight: 7, gap: 12, background: bg, color: '#07080C', boxShadow: active ? 'none' : `0 0 ${hover ? '28px' : '20px'} -8px rgba(231,193,123,${hover ? '0.6' : '0.4'})` }}>
                    <span style={{ opacity: loading ? 0.5 : 1 }}>Apply</span>
                    <Well bg='#07080C'>{loading ? <Spinner color='#E7C17B' /> : <ArrowRight style={{ width: 12, height: 12, color: '#E7C17B' }} />}</Well>
                </button>
            );
        }
        if (variant === 'secondary') {
            const bg = hover ? '#0B0D14' : '#1C202B';
            return (
                <button style={{ ...base, paddingRight: 7, gap: 12, background: bg, color: '#FDF9F2', border: hover ? '1px solid #434A57' : '1px solid rgba(47,53,67,0.8)' }}>
                    <span style={{ opacity: loading ? 0.5 : 1 }}>Studio</span>
                    <Well bg={hover ? '#1C202B' : '#2F3543'}>{loading ? <Spinner color='#C0C9D7' /> : <ChevronDown style={{ width: 12, height: 12, color: '#C0C9D7' }} />}</Well>
                </button>
            );
        }
        if (variant === 'ghost') {
            return (
                <button style={{ ...base, paddingRight: 16, gap: 8, background: hover ? 'rgba(231,193,123,0.06)' : 'transparent', color: '#E7C17B', border: `1px solid ${hover ? 'rgba(231,193,123,0.7)' : 'rgba(231,193,123,0.4)'}` }}>
                    <span style={{ opacity: loading ? 0.5 : 1 }}>Let's Chat</span>
                    {loading && <Spinner color='#E7C17B' />}
                </button>
            );
        }
        if (variant === 'dark') {
            const bg = hover ? 'linear-gradient(101.48deg,#07080C 8.2%,#07080C 61.93%)' : 'linear-gradient(101.48deg,#11151C 8.2%,#11151C 61.93%)';
            return (
                <button style={{ ...base, paddingRight: 7, gap: 12, background: bg, color: '#C0C9D7', boxShadow: 'inset 0px 1px 0px #2F3543' }}>
                    <span style={{ opacity: loading ? 0.5 : 1 }}>Discord</span>
                    <Well bg='rgba(255,255,255,0.03)' border='1px solid #2F3543'>{loading ? <Spinner color='#C0C9D7' /> : <ArrowRight style={{ width: 12, height: 12, color: '#89929F' }} />}</Well>
                </button>
            );
        }
        return null;
    };

    const VARIANTS = [
        { id: 'primary',   label: 'Primary' },
        { id: 'secondary', label: 'Secondary' },
        { id: 'ghost',     label: 'Ghost' },
        { id: 'dark',      label: 'Dark' },
    ];
    const STATES = [
        { id: 'default',  label: 'Default',  desc: 'Resting state' },
        { id: 'hover',    label: 'Hover',    desc: 'Kincha/700 bg' },
        { id: 'focus',    label: 'Focus',    desc: '2px gold ring' },
        { id: 'active',   label: 'Active',   desc: 'scale(0.97)' },
        { id: 'disabled', label: 'Disabled', desc: 'opacity 0.4' },
        { id: 'loading',  label: 'Loading',  desc: 'Spinner in well' },
    ];

    // Shared token for MD full-size buttons (consistent across all variant previews)
    const mdBase = {
        display: 'flex', alignItems: 'center',
        fontFamily: 'inherit', fontSize: 14, fontWeight: 700, lineHeight: 1,
        borderRadius: 999, border: 'none', cursor: 'pointer',
        paddingTop: 7, paddingBottom: 7, paddingLeft: 24, paddingRight: 7, gap: 16,
    };
    const mdWell = { width: 34, height: 34, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 };

    // Fully interactive anatomy demo button
    const AnatBtn = () => {
        const [hov, setHov] = useState(false);
        const [pressed, setPressed] = useState(false);
        const [foc, setFoc] = useState(false);
        const bg = pressed ? '#8B7348' : hov ? '#A48957' : '#E7C17B';
        return (
            <div style={{ position: 'relative', display: 'inline-flex' }}>
                <div style={{ position: 'absolute', inset: -12, borderRadius: 999, border: '1px dashed rgba(231,193,123,0.2)', pointerEvents: 'none' }} />
                <button
                    onMouseEnter={() => setHov(true)}
                    onMouseLeave={() => { setHov(false); setPressed(false); }}
                    onMouseDown={() => setPressed(true)}
                    onMouseUp={() => setPressed(false)}
                    onFocus={() => setFoc(true)}
                    onBlur={() => setFoc(false)}
                    style={{
                        ...mdBase, background: bg, color: '#07080C',
                        boxShadow: pressed ? 'none' : `0 0 ${hov ? '40px' : '28px'} -10px rgba(231,193,123,${hov ? '0.6' : '0.4'})`,
                        outline: foc ? '2px solid #E7C17B' : 'none',
                        outlineOffset: foc ? 3 : 0,
                        transform: pressed ? 'scale(0.97)' : 'scale(1)',
                        transition: 'all 0.15s ease-out',
                    }}
                >
                    <span>Apply to the Network</span>
                    <div style={{ ...mdWell, background: '#07080C' }}>
                        <ArrowRight style={{ width: 16, height: 16, color: '#E7C17B' }} />
                    </div>
                </button>
            </div>
        );
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 80 }}>
            <SectionHeading
                title="Core Components"
                sub="Interactive elements designed for high contrast and precise routing. Circular nested icons act as visual anchors."
            />

            {/* ── Button ── */}
            <Card>
                {/* Header */}
                <div style={{ borderBottom: '1px solid #1C202B', paddingBottom: 20, marginBottom: 40, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
                    <div>
                        <div style={{ display: 'inline-block', padding: '2px 10px', borderRadius: 6, background: 'rgba(231,193,123,0.1)', border: '1px solid rgba(231,193,123,0.3)', color: '#E7C17B', fontFamily: 'monospace', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>Interactive</div>
                        <h3 style={{ fontFamily: "'Noto Serif JP', serif", fontSize: '1.75rem', fontWeight: 700, color: '#FDF9F2', margin: 0 }}>Button</h3>
                    </div>
                    <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#434A57', letterSpacing: '0.06em' }}>4 variants · 6 states · 3 sizes</span>
                </div>

                {/* Overview */}
                <div style={{ fontFamily: 'monospace', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#E7C17B', marginBottom: 16 }}>Overview</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 56 }}>
                    <div style={{ background: '#07080C', borderRadius: 12, padding: '16px 20px', border: '1px solid #1C202B' }}>
                        <p style={{ fontSize: 13, color: '#89929F', lineHeight: 1.7, margin: 0 }}>Triggers an action or navigates to a destination. Every button uses a pill shape (border-radius: 999px), a minimum height of 48px, Lexend 14px/700, and a right-side icon well for directional reinforcement.</p>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <div style={{ background: 'rgba(52,211,153,0.04)', border: '1px solid rgba(52,211,153,0.15)', borderRadius: 10, padding: '12px 16px' }}>
                            <div style={{ fontSize: 10, fontWeight: 700, color: '#34d399', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>Use when</div>
                            <p style={{ fontSize: 12, color: '#89929F', lineHeight: 1.6, margin: 0 }}>One primary action per section. Pair Primary with Secondary for a binary choice.</p>
                        </div>
                        <div style={{ background: 'rgba(248,113,113,0.04)', border: '1px solid rgba(248,113,113,0.12)', borderRadius: 10, padding: '12px 16px' }}>
                            <div style={{ fontSize: 10, fontWeight: 700, color: '#f87171', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>Don't use when</div>
                            <p style={{ fontSize: 12, color: '#89929F', lineHeight: 1.6, margin: 0 }}>Navigating between pages — use a Link. Never stack more than 2 buttons in one context.</p>
                        </div>
                    </div>
                </div>

                {/* Anatomy */}
                <div style={{ fontFamily: 'monospace', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#E7C17B', marginBottom: 16 }}>Anatomy</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 56 }}>
                    <LiveBlock
                        height={160}
                        preview={<AnatBtn />}
                        code={`import { Button } from '@kizuna/ui';\nimport { ArrowRight } from 'lucide-react';\n\n<Button\n  variant="primary"\n  icon={<ArrowRight />}\n  onClick={handleApply}\n>\n  Apply to the Network\n</Button>\n\n// Token reference\n// bg:     --accent         #E7C17B  Kincha/500\n// color:  --bg-base        #07080C  Shin'en/900\n// height: 48px (MD default)  border-radius: 999px\n// well:   34×34px circle · bg: #07080C`}
                    />
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                        {[
                            { dot: '#E7C17B',              label: 'Container',  desc: 'border-radius: 999px · min-height: 48px', req: true },
                            { dot: '#07080C',              label: 'Label',      desc: 'Lexend 14px · weight 700 · lineHeight 1', req: true },
                            { dot: '#596070',              label: 'Icon Well',  desc: '34px circle · bg: #07080C (Primary)', req: false },
                            { dot: '#434A57',              label: 'Icon',       desc: '16×16px · color: #E7C17B inside well', req: false },
                            { dot: 'rgba(231,193,123,0.3)',label: 'Glow',       desc: 'box-shadow: 0 0 40px -10px rgba(231,193,123,0.4)', req: false },
                        ].map(p => (
                            <div key={p.label} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, background: '#11151C', borderRadius: 10, padding: '10px 14px', border: '1px solid #1C202B', minWidth: 190 }}>
                                <div style={{ width: 9, height: 9, borderRadius: '50%', background: p.dot, border: '1px solid rgba(255,255,255,0.15)', flexShrink: 0, marginTop: 4 }} />
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 3 }}>
                                        <span style={{ fontFamily: 'monospace', fontSize: 11, fontWeight: 700, color: '#FDF9F2' }}>{p.label}</span>
                                        <span style={{ padding: '1px 5px', borderRadius: 3, background: p.req ? 'rgba(52,211,153,0.1)' : 'rgba(89,96,112,0.2)', border: `1px solid ${p.req ? 'rgba(52,211,153,0.3)' : '#2F3543'}`, fontSize: 8, fontWeight: 700, color: p.req ? '#34d399' : '#596070', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{p.req ? 'Required' : 'Optional'}</span>
                                    </div>
                                    <span style={{ fontSize: 11, color: '#596070', fontFamily: 'monospace' }}>{p.desc}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Variants */}
                <div style={{ fontFamily: 'monospace', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#E7C17B', marginBottom: 16 }}>Variants</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: 16, marginBottom: 56 }}>
                    {[
                        {
                            label: 'Primary CTA',
                            usage: 'Highest priority. One per section. Gold fill with glow.',
                            preview: <button style={{ ...mdBase, background: '#E7C17B', color: '#07080C', boxShadow: '0 0 40px -10px rgba(231,193,123,0.4)' }}>
                                <span>Apply to the Network</span>
                                <div style={{ ...mdWell, background: '#07080C' }}><ArrowRight style={{ width: 16, height: 16, color: '#E7C17B' }} /></div>
                            </button>,
                            code: `import { Button } from '@kizuna/ui';\nimport { ArrowRight } from 'lucide-react';\n\n// Highest priority — one per section\n<Button\n  variant="primary"\n  icon={<ArrowRight />}\n  onClick={handleApply}\n>\n  Apply to the Network\n</Button>`,
                        },
                        {
                            label: 'Secondary CTA',
                            usage: 'Paired with Primary for a binary choice.',
                            preview: <button style={{ ...mdBase, background: '#1C202B', color: '#FDF9F2', border: '1px solid rgba(47,53,67,0.8)' }}>
                                <span>I'm a studio</span>
                                <div style={{ ...mdWell, background: '#2F3543' }}><ChevronDown style={{ width: 16, height: 16, color: '#C0C9D7' }} /></div>
                            </button>,
                            code: `import { Button } from '@kizuna/ui';\nimport { ChevronDown } from 'lucide-react';\n\n// Paired with Primary for a binary choice\n<Button\n  variant="secondary"\n  icon={<ChevronDown />}\n  onClick={handleStudio}\n>\n  I'm a studio\n</Button>`,
                        },
                        {
                            label: 'Ghost / Outline',
                            usage: 'Tertiary. Gold border, no fill, no icon well.',
                            preview: <button style={{ ...mdBase, background: 'transparent', color: '#E7C17B', border: '1px solid rgba(231,193,123,0.4)', paddingRight: 24 }}>
                                <span>Let's Chat</span>
                            </button>,
                            code: `import { Button } from '@kizuna/ui';\n\n// Tertiary action — no fill, no icon well\n<Button\n  variant="ghost"\n  onClick={handleChat}\n>\n  Let's Chat\n</Button>`,
                        },
                        {
                            label: 'Dark Gradient',
                            usage: 'Secondary actions on dark surfaces. Inset top highlight.',
                            preview: <button style={{ ...mdBase, background: 'linear-gradient(101.48deg,#11151C 8.2%,#11151C 61.93%)', color: '#C0C9D7', boxShadow: 'inset 0px 1px 0px #2F3543' }}>
                                <span>Join our Discord</span>
                                <div style={{ ...mdWell, background: 'rgba(255,255,255,0.03)', border: '1px solid #2F3543' }}><ArrowRight style={{ width: 16, height: 16, color: '#89929F' }} /></div>
                            </button>,
                            code: `import { Button } from '@kizuna/ui';\nimport { ArrowRight } from 'lucide-react';\n\n// Secondary action on dark surfaces\n<Button\n  variant="dark"\n  icon={<ArrowRight />}\n  href="https://discord.gg/kizuna"\n>\n  Join our Discord\n</Button>`,
                        },
                    ].map(v => (
                        <div key={v.label} style={{ background: '#07080C', borderRadius: 14, padding: '16px', border: '1px solid #1C202B', display: 'flex', flexDirection: 'column', gap: 12 }}>
                            <div style={{ fontFamily: 'monospace', fontSize: 10, color: '#434A57', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{v.label}</div>
                            <LiveBlock preview={v.preview} code={v.code} height={100} />
                            <p style={{ fontSize: 12, color: '#596070', lineHeight: 1.5, margin: 0 }}>{v.usage}</p>
                        </div>
                    ))}
                </div>

                {/* States × Variants grid */}
                <div style={{ fontFamily: 'monospace', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#E7C17B', marginBottom: 16 }}>States</div>
                <div style={{ background: '#07080C', borderRadius: 16, border: '1px solid #1C202B', overflow: 'hidden', marginBottom: 56 }}>
                    {/* State column headers */}
                    <div style={{ display: 'grid', gridTemplateColumns: '88px repeat(6,1fr)', borderBottom: '1px solid #1C202B', background: '#11151C' }}>
                        <div style={{ padding: '10px 14px' }} />
                        {STATES.map(s => (
                            <div key={s.id} style={{ padding: '10px 8px', borderLeft: '1px solid #1C202B' }}>
                                <div style={{ fontFamily: 'monospace', fontSize: 10, fontWeight: 700, color: '#FDF9F2', marginBottom: 2 }}>{s.label}</div>
                                <div style={{ fontFamily: 'monospace', fontSize: 9, color: '#434A57' }}>{s.desc}</div>
                            </div>
                        ))}
                    </div>
                    {/* Variant rows */}
                    {VARIANTS.map((v, vi) => (
                        <div key={v.id} style={{ display: 'grid', gridTemplateColumns: '88px repeat(6,1fr)', borderBottom: vi < VARIANTS.length - 1 ? '1px solid #1C202B' : 'none' }}>
                            <div style={{ padding: '20px 14px', display: 'flex', alignItems: 'center', borderRight: '1px solid #1C202B' }}>
                                <span style={{ fontFamily: 'monospace', fontSize: 10, fontWeight: 700, color: '#89929F', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{v.label}</span>
                            </div>
                            {STATES.map(s => (
                                <div key={s.id} style={{ padding: '20px 8px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderLeft: '1px solid #1C202B', background: s.id === 'focus' ? 'rgba(231,193,123,0.02)' : 'transparent' }}>
                                    <GridBtn variant={v.id} state={s.id} />
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
                <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>

                {/* Sizes */}
                <div style={{ fontFamily: 'monospace', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#E7C17B', marginBottom: 16 }}>Sizes</div>
                <div style={{ background: '#07080C', borderRadius: 16, border: '1px solid #1C202B', overflow: 'hidden', marginBottom: 48 }}>
                    {[
                        { label: 'Large',  token: 'btn-lg', h: 56, pl: 32, pr: 11, pv: 9,  well: 38, fs: 16, gap: 20, iconSz: 17 },
                        { label: 'Medium', token: 'btn-md', h: 48, pl: 24, pr: 7,  pv: 7,  well: 34, fs: 14, gap: 16, iconSz: 15, default: true },
                        { label: 'Small',  token: 'btn-sm', h: 40, pl: 20, pr: 5,  pv: 6,  well: 28, fs: 13, gap: 12, iconSz: 12 },
                    ].map((sz, i) => (
                        <div key={sz.label} style={{ display: 'grid', gridTemplateColumns: '88px 1fr auto', alignItems: 'center', gap: 24, padding: '20px 24px', borderBottom: i < 2 ? '1px solid #1C202B' : 'none' }}>
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                                    <span style={{ fontFamily: 'monospace', fontSize: 11, fontWeight: 700, color: '#FDF9F2' }}>{sz.label}</span>
                                    {sz.default && <span style={{ fontFamily: 'monospace', fontSize: 9, color: '#E7C17B', border: '1px solid rgba(231,193,123,0.3)', padding: '1px 6px', borderRadius: 3 }}>DEFAULT</span>}
                                </div>
                                <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#434A57' }}>{sz.h}px height</span>
                            </div>
                            <button style={{
                                display: 'flex', alignItems: 'center', fontFamily: 'inherit',
                                fontSize: sz.fs, fontWeight: 700, lineHeight: 1,
                                borderRadius: 999, border: 'none', cursor: 'pointer',
                                paddingLeft: sz.pl, paddingRight: sz.pr, paddingTop: sz.pv, paddingBottom: sz.pv, gap: sz.gap,
                                background: '#E7C17B', color: '#07080C',
                                boxShadow: '0 0 32px -10px rgba(231,193,123,0.4)',
                                justifySelf: 'flex-start',
                            }}>
                                <span>Apply to the Network</span>
                                <div style={{ width: sz.well, height: sz.well, borderRadius: '50%', background: '#07080C', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                    <ArrowRight style={{ width: sz.iconSz, height: sz.iconSz, color: '#E7C17B' }} />
                                </div>
                            </button>
                            <div style={{ display: 'flex', gap: 16, fontFamily: 'monospace', fontSize: 10 }}>
                                <div style={{ background: '#11151C', borderRadius: 8, padding: '8px 12px', border: '1px solid #1C202B', display: 'flex', flexDirection: 'column', gap: 4 }}>
                                    <span style={{ color: '#E7C17B' }}>{sz.token}</span>
                                    <span style={{ color: '#596070' }}>font: {sz.fs}px · well: {sz.well}px · pad: {sz.pv}px {sz.pl}px</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Social Icon Buttons */}
                <div style={{ borderTop: '1px solid #1C202B', paddingTop: 40 }}>
                    <div style={{ fontFamily: 'monospace', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#596070', marginBottom: 20 }}>Social Icon Buttons</div>
                    <div style={{ background: '#07080C', borderRadius: 16, padding: '28px 24px', border: '1px solid #1C202B', display: 'flex', flexDirection: 'column', gap: 24 }}>
                        <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                            {[
                                { label: 'Default', border: '1px solid #596070', icon: <Download style={{ width: 20, height: 20, color: '#C0C9D7' }} /> },
                                { label: 'Active',  border: '1px solid #E7C17B', icon: <Zap      style={{ width: 20, height: 20, color: '#E7C17B' }} /> },
                                { label: 'Hover',   border: '1px solid #89929F', icon: <Grid     style={{ width: 20, height: 20, color: '#FDF9F2' }} />, bg: '#1C202B' },
                                { label: 'Focus',   border: '1px solid #E7C17B', icon: <Square   style={{ width: 20, height: 20, color: '#E7C17B' }} />, outline: '2px solid #E7C17B', outlineOffset: 2 },
                            ].map((s, i) => (
                                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
                                    <div style={{ width: 40, height: 40, display: 'flex', alignItems: 'center', justifyContent: 'center', background: s.bg || 'linear-gradient(180deg,#11151C 0%,#0B0D14 100%)', border: s.border, borderRadius: 8, cursor: 'pointer', outline: s.outline, outlineOffset: s.outlineOffset }}>{s.icon}</div>
                                    <span style={{ fontFamily: 'monospace', fontSize: 9, color: s.label === 'Active' ? '#E7C17B' : '#434A57', textTransform: 'uppercase', letterSpacing: '0.08em' }}>{s.label}</span>
                                </div>
                            ))}
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 10 }}>
                            {[
                                { prop: 'size',             val: '40 × 40px' },
                                { prop: 'border-radius',    val: '8px — square, not pill' },
                                { prop: 'background',       val: 'gradient(180°, #11151C → #0B0D14)' },
                                { prop: 'border · default', val: '1px solid #596070' },
                                { prop: 'border · active',  val: '1px solid #E7C17B' },
                                { prop: 'icon size',        val: '20 × 20px' },
                            ].map(s => (
                                <div key={s.prop} style={{ background: '#11151C', borderRadius: 8, padding: '10px 14px', border: '1px solid #1C202B' }}>
                                    <div style={{ fontFamily: 'monospace', fontSize: 10, color: '#E7C17B', marginBottom: 4 }}>{s.prop}</div>
                                    <div style={{ fontFamily: 'monospace', fontSize: 10, color: '#89929F' }}>{s.val}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </Card>

            {/* Labels & badges */}
            <Card>
                <div style={{ borderBottom: '1px solid #1C202B', paddingBottom: 16, marginBottom: 40 }}>
                    <h3 style={{ fontFamily: "'Noto Serif JP', serif", fontSize: '1.75rem', fontWeight: 700, color: '#FDF9F2' }}>Labels & Eyebrows</h3>
                </div>

                {/* Eyebrow Pill */}
                <div style={{ marginBottom: 40 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                        <span style={{ fontFamily: 'monospace', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#596070' }}>Eyebrow Pill</span>
                    </div>
                    <div style={{ background: '#07080C', borderRadius: 16, padding: '32px 28px', border: '1px solid #1C202B', display: 'flex', flexDirection: 'column', gap: 32 }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
                            {[
                                { icon: true,  text: 'The Problem',   label: 'Icon + Label' },
                                { icon: true,  text: 'Our Services',  label: 'Icon + Label' },
                                { icon: false, text: 'Kincha / Gold', label: 'Label only' },
                            ].map(p => (
                                <div key={p.text} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 10 }}>
                                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#0B0D14', border: '0.5px solid #E7C17B', boxShadow: '0px 0px 6.1px rgba(231,193,123,0.24)', borderRadius: 40, padding: '3px 16px', color: '#E7C17B', fontSize: 14, fontWeight: 400 }}>
                                        {p.icon && <Sparkles style={{ width: 16, height: 16, flexShrink: 0 }} />}
                                        <span>{p.text}</span>
                                    </div>
                                    <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#434A57', letterSpacing: '0.08em' }}>{p.label}</span>
                                </div>
                            ))}
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 12 }}>
                            {[
                                { prop: 'background',    val: '#0B0D14' },
                                { prop: 'border',        val: '0.5px solid #E7C17B' },
                                { prop: 'box-shadow',    val: '0 0 6.1px rgba(231,193,123,.24)' },
                                { prop: 'border-radius', val: '40px' },
                                { prop: 'padding',       val: '3px 16px' },
                                { prop: 'font-size',     val: '14px / weight 400' },
                            ].map(s => (
                                <div key={s.prop} style={{ background: '#11151C', borderRadius: 8, padding: '10px 14px', border: '1px solid #1C202B' }}>
                                    <div style={{ fontFamily: 'monospace', fontSize: 10, color: '#E7C17B', marginBottom: 4 }}>{s.prop}</div>
                                    <div style={{ fontFamily: 'monospace', fontSize: 10, color: '#89929F' }}>{s.val}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Tags & Badges */}
                <div>
                    <div style={{ fontFamily: 'monospace', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#596070', marginBottom: 20 }}>Tags & Badges</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24, alignItems: 'center' }}>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, border: '1px solid rgba(231,193,123,0.4)', borderRadius: 999, padding: '7px 20px', color: '#E7C17B', fontSize: 13, fontWeight: 500, letterSpacing: '0.05em', background: 'rgba(231,193,123,0.05)' }}>
                            <Sparkles style={{ width: 14, height: 14 }} />
                            <span>Community Intelligence for Game Studios</span>
                        </div>
                        <div style={{ display: 'inline-block', border: '1px solid #2F3543', borderRadius: 999, padding: '4px 14px', color: '#C0C9D7', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Interface & Body</div>
                        <div style={{ display: 'inline-block', border: '1px solid rgba(231,193,123,0.4)', borderRadius: 999, padding: '4px 14px', color: '#E7C17B', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Website Headings</div>
                        <div style={{ padding: '2px 10px', borderRadius: 4, background: 'rgba(231,193,123,0.1)', border: '1px solid rgba(231,193,123,0.3)', color: '#E7C17B', fontFamily: 'monospace', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>DEFAULT</div>
                        <div style={{ padding: '3px 10px', borderRadius: 6, background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.3)', color: '#34d399', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Approved</div>
                        <div style={{ padding: '3px 10px', borderRadius: 6, background: 'rgba(251,191,36,0.1)', border: '1px solid rgba(251,191,36,0.3)', color: '#fbbf24', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>In Review</div>
                        <div style={{ padding: '3px 10px', borderRadius: 6, background: '#1C202B', border: '1px solid #2F3543', color: '#89929F', fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>Draft</div>
                    </div>
                </div>
            </Card>

            {/* Cards */}
            <Card>
                <div style={{ borderBottom: '1px solid #1C202B', paddingBottom: 16, marginBottom: 40 }}>
                    <h3 style={{ fontFamily: "'Noto Serif JP', serif", fontSize: '1.75rem', fontWeight: 700, color: '#FDF9F2' }}>Card Variants</h3>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: 24 }}>
                    {['Surface Card', 'Elevated Card', 'Accent Card'].map((name, i) => (
                        <div key={name} style={{ borderRadius: 16, padding: 32, background: i === 0 ? '#0B0D14' : i === 1 ? '#1C202B' : 'rgba(231,193,123,0.07)', border: i === 2 ? '1px solid rgba(231,193,123,0.2)' : '1px solid #1C202B' }}>
                            <div style={{ width: 40, height: 40, borderRadius: 10, background: i === 2 ? 'rgba(231,193,123,0.15)' : '#07080C', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, color: '#E7C17B' }}>
                                <Zap style={{ width: 18, height: 18 }} />
                            </div>
                            <h4 style={{ fontFamily: "'Noto Serif JP', serif", fontWeight: 700, color: '#FDF9F2', fontSize: '1.125rem', marginBottom: 12 }}>{name}</h4>
                            <p style={{ color: '#89929F', fontSize: '0.85rem', lineHeight: 1.6 }}>Used for content grouping and information hierarchy within the layout system.</p>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
};

const GridSpace = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 80 }}>
        <SectionHeading
            title="Grid & Spacing"
            sub="An 8-point base unit drives all spatial decisions. Consistent rhythm creates visual predictability without rigidity."
        />

        <Card>
            <div style={{ borderBottom: '1px solid #1C202B', paddingBottom: 16, marginBottom: 40 }}>
                <h3 style={{ fontFamily: "'Noto Serif JP', serif", fontSize: '1.75rem', fontWeight: 700, color: '#FDF9F2' }}>Spacing Scale</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {[
                    { token: 'space-1', px: 4, rem: '0.25rem' },
                    { token: 'space-2', px: 8, rem: '0.5rem' },
                    { token: 'space-3', px: 12, rem: '0.75rem' },
                    { token: 'space-4', px: 16, rem: '1rem', label: 'Base' },
                    { token: 'space-6', px: 24, rem: '1.5rem' },
                    { token: 'space-8', px: 32, rem: '2rem' },
                    { token: 'space-10', px: 40, rem: '2.5rem' },
                    { token: 'space-12', px: 48, rem: '3rem' },
                    { token: 'space-16', px: 64, rem: '4rem' },
                    { token: 'space-20', px: 80, rem: '5rem' },
                    { token: 'space-24', px: 96, rem: '6rem' },
                    { token: 'space-32', px: 128, rem: '8rem' },
                ].map(s => (
                    <div key={s.token} style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                        <div style={{ width: 120, fontFamily: 'monospace', fontSize: 11, color: '#E7C17B' }}>{s.token}</div>
                        <div style={{ height: 20, background: 'rgba(231,193,123,0.2)', borderRadius: 4, width: Math.min(s.px * 2, 320), border: '1px solid rgba(231,193,123,0.3)', flexShrink: 0 }} />
                        <div style={{ display: 'flex', gap: 16, fontFamily: 'monospace', fontSize: 11 }}>
                            <span style={{ color: '#FDF9F2' }}>{s.px}px</span>
                            <span style={{ color: '#596070' }}>{s.rem}</span>
                            {s.label && <span style={{ color: '#E7C17B', border: '1px solid rgba(231,193,123,0.3)', padding: '1px 8px', borderRadius: 4 }}>{s.label}</span>}
                        </div>
                    </div>
                ))}
            </div>
        </Card>

        <Card>
            <div style={{ borderBottom: '1px solid #1C202B', paddingBottom: 16, marginBottom: 40 }}>
                <h3 style={{ fontFamily: "'Noto Serif JP', serif", fontSize: '1.75rem', fontWeight: 700, color: '#FDF9F2' }}>Border Radius Scale</h3>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 32, alignItems: 'flex-end' }}>
                {[
                    { token: 'radius-sm', px: 4, label: 'Chip / tag' },
                    { token: 'radius-md', px: 8, label: 'Input / select' },
                    { token: 'radius-lg', px: 12, label: 'Small card' },
                    { token: 'radius-xl', px: 16, label: 'Card' },
                    { token: 'radius-2xl', px: 24, label: 'Panel' },
                    { token: 'radius-3xl', px: 32, label: 'Section card' },
                    { token: 'radius-full', px: 999, label: 'Pill / button' },
                ].map(r => (
                    <div key={r.token} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
                        <div style={{ width: 72, height: 72, background: 'rgba(231,193,123,0.1)', border: '1px solid rgba(231,193,123,0.3)', borderRadius: r.px }} />
                        <div style={{ textAlign: 'center' }}>
                            <div style={{ fontFamily: 'monospace', fontSize: 10, color: '#E7C17B', marginBottom: 4 }}>{r.token}</div>
                            <div style={{ fontSize: 11, color: '#596070' }}>{r.label}</div>
                        </div>
                    </div>
                ))}
            </div>
        </Card>
    </div>
);

const Motion = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 80 }}>
        <SectionHeading
            title="Motion Principles"
            sub="Animation should feel considered and purposeful. Fast in, slow out. Motion reinforces hierarchy, never distracts from it."
        />

        <Card>
            <div style={{ borderBottom: '1px solid #1C202B', paddingBottom: 16, marginBottom: 40 }}>
                <h3 style={{ fontFamily: "'Noto Serif JP', serif", fontSize: '1.75rem', fontWeight: 700, color: '#FDF9F2' }}>Duration Scale</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {[
                    { token: 'duration-fast', ms: 100, use: 'Micro-interactions (hover, press)' },
                    { token: 'duration-base', ms: 200, use: 'State transitions, toggles' },
                    { token: 'duration-smooth', ms: 300, use: 'Page elements, modals' },
                    { token: 'duration-enter', ms: 500, use: 'Page load, section reveals' },
                    { token: 'duration-slow', ms: 800, use: 'Background / ambient effects' },
                ].map(d => (
                    <div key={d.token} style={{ display: 'flex', alignItems: 'center', gap: 24, padding: '16px 20px', background: '#07080C', borderRadius: 12, border: '1px solid #1C202B' }}>
                        <div style={{ width: 130, fontFamily: 'monospace', fontSize: 11, color: '#E7C17B', flexShrink: 0 }}>{d.token}</div>
                        <div style={{ flex: 1, height: 4, background: '#1C202B', borderRadius: 999, overflow: 'hidden' }}>
                            <div style={{ height: '100%', background: 'linear-gradient(to right,#E7C17B,rgba(231,193,123,0.3))', borderRadius: 999, width: `${Math.min((d.ms / 800) * 100, 100)}%` }} />
                        </div>
                        <div style={{ display: 'flex', gap: 16, fontFamily: 'monospace', fontSize: 11, flexShrink: 0 }}>
                            <span style={{ color: '#FDF9F2', width: 40, textAlign: 'right' }}>{d.ms}ms</span>
                            <span style={{ color: '#596070', fontSize: 11 }}>{d.use}</span>
                        </div>
                    </div>
                ))}
            </div>
        </Card>

        <Card>
            <div style={{ borderBottom: '1px solid #1C202B', paddingBottom: 16, marginBottom: 40 }}>
                <h3 style={{ fontFamily: "'Noto Serif JP', serif", fontSize: '1.75rem', fontWeight: 700, color: '#FDF9F2' }}>Easing Curves</h3>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 24 }}>
                {[
                    { name: 'ease-out-expo', curve: 'cubic-bezier(0.16, 1, 0.3, 1)', use: 'Enter / reveal — fast start, soft landing' },
                    { name: 'ease-in-out', curve: 'cubic-bezier(0.4, 0, 0.2, 1)', use: 'State transitions — balanced' },
                    { name: 'ease-in-expo', curve: 'cubic-bezier(0.7, 0, 0.84, 0)', use: 'Exit / dismiss — sharp departure' },
                    { name: 'ease-spring', curve: 'cubic-bezier(0.34, 1.56, 0.64, 1)', use: 'Playful interactions — slight overshoot' },
                ].map(e => (
                    <div key={e.name} style={{ background: '#07080C', borderRadius: 16, padding: '28px 24px', border: '1px solid #1C202B', display: 'flex', flexDirection: 'column', gap: 16 }}>
                        <h4 style={{ fontFamily: 'monospace', fontSize: 12, fontWeight: 700, color: '#E7C17B' }}>{e.name}</h4>
                        <div style={{ fontFamily: 'monospace', fontSize: 9, color: '#596070', lineHeight: 1.6, wordBreak: 'break-all' }}>{e.curve}</div>
                        <p style={{ fontSize: '0.8rem', color: '#89929F', lineHeight: 1.6 }}>{e.use}</p>
                    </div>
                ))}
            </div>
        </Card>
    </div>
);

const FooterSection = () => {
    const navCols = [
        { title: 'Services', links: ['Event Intelligence Report', 'Network Campaign', 'Community Activation', 'Services Overview'] },
        { title: 'Platform',  links: ['Smart Raffles', 'Analytics', 'Discover the Platform'] },
        { title: 'Network',   links: ['For Communities'] },
        { title: 'Resources', links: ['Blog', 'Help Center', 'About', 'Team', 'Contact'] },
    ];

    const socials = [
        { label: 'Discord',  active: false, icon: <Download style={{ width: 20, height: 20 }} /> },
        { label: 'Twitter',  active: true,  icon: <Zap      style={{ width: 20, height: 20 }} /> },
        { label: 'LinkedIn', active: false, icon: <Grid     style={{ width: 20, height: 20 }} /> },
        { label: 'YouTube',  active: false, icon: <Square   style={{ width: 20, height: 20 }} /> },
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 80 }}>
            <SectionHeading
                title="Footer"
                sub="Site-wide footer with brand identity, navigation columns, social icons, and legal links. Background uses --bg-base overlaid with a fade gradient."
            />

            {/* Live preview */}
            <Card style={{ padding: 0, overflow: 'hidden' }}>
                <div style={{ padding: '8px 16px', background: '#11151C', borderBottom: '1px solid #1C202B' }}>
                    <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#596070', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Live Preview</span>
                </div>
                <div style={{ background: 'linear-gradient(180deg, #07080C 0%, rgba(7,8,12,0.7) 100%)', padding: '64px 48px 32px' }}>
                    {/* Top row */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 48, marginBottom: 64 }}>
                        {/* Left — brand */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 32, maxWidth: 280 }}>
                            {/* Logo mark */}
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                                <div style={{ width: 44, height: 44, background: '#E7C17B', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, color: '#07080C', fontSize: 22, fontFamily: "'Noto Serif JP', serif", boxShadow: '0 0 24px rgba(231,193,123,0.3)' }}>K</div>
                                <div>
                                    <div style={{ fontWeight: 700, fontSize: 15, color: '#FDF9F2', letterSpacing: '0.05em', textTransform: 'uppercase' }}>Kizuna</div>
                                    <div style={{ fontSize: 10, color: '#E7C17B', fontWeight: 500, letterSpacing: '0.06em' }}>kizuna.gg</div>
                                </div>
                            </div>
                            <p style={{ fontSize: 16, fontWeight: 500, color: '#FFFFFF', lineHeight: 1.6, margin: 0 }}>
                                An activation agency that helps community-driven brands convert audience into action, not just reach.
                            </p>
                            {/* Social icons */}
                            <div style={{ display: 'flex', gap: 16 }}>
                                {socials.map(s => (
                                    <div key={s.label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                                        <div style={{
                                            width: 40, height: 40,
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            background: 'linear-gradient(180deg, #11151C 0%, #0B0D14 100%)',
                                            border: s.active ? '1px solid #E7C17B' : '1px solid #596070',
                                            borderRadius: 8,
                                            color: s.active ? '#E7C17B' : '#C0C9D7',
                                            cursor: 'pointer',
                                        }}>
                                            {s.icon}
                                        </div>
                                        <span style={{ fontFamily: 'monospace', fontSize: 9, color: s.active ? '#E7C17B' : '#434A57', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{s.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right — nav cols */}
                        <div style={{ display: 'flex', gap: 64, flexWrap: 'wrap' }}>
                            {navCols.map(col => (
                                <div key={col.title} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                                    <div style={{ fontSize: 20, fontWeight: 700, color: '#E7C17B', lineHeight: 1.4 }}>{col.title}</div>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                                        {col.links.map(l => (
                                            <div key={l} style={{ fontSize: 16, fontWeight: 500, color: '#C0C9D7', cursor: 'pointer', lineHeight: 1.5 }}>{l}</div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Divider */}
                    <div style={{ borderTop: '1px solid #1C202B', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
                        <span style={{ fontSize: 14, fontWeight: 500, color: '#C0C9D7' }}>© 2026 Kizuna, All rights reserved</span>
                        <div style={{ display: 'flex', gap: 16 }}>
                            {['Privacy Policy', 'Terms of Use'].map(l => (
                                <span key={l} style={{ fontSize: 14, fontWeight: 500, color: '#C0C9D7', textDecoration: 'underline', cursor: 'pointer' }}>{l}</span>
                            ))}
                        </div>
                    </div>
                </div>
            </Card>

            {/* Anatomy */}
            <Card>
                <div style={{ borderBottom: '1px solid #1C202B', paddingBottom: 16, marginBottom: 40 }}>
                    <h3 style={{ fontFamily: "'Noto Serif JP', serif", fontSize: '1.75rem', fontWeight: 700, color: '#FDF9F2' }}>Anatomy</h3>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 16 }}>
                    {[
                        { zone: 'Brand block',    desc: 'Logo mark + wordmark, tagline (16px/500), social icon row. Max-width 280px.' },
                        { zone: 'Nav columns',    desc: 'Column header: 20px/700 Lexend, Kincha/80. Links: 16px/500, Shin\'en/90. Gap between cols: 64px.' },
                        { zone: 'Social icons',   desc: '40×40px, border-radius 8px, dark gradient bg. Active = #E7C17B border + icon. Default = #596070 border.' },
                        { zone: 'Bottom bar',     desc: 'Space-between row. Copyright left (14px). Privacy + Terms right (14px, underlined). Color: Shin\'en/90.' },
                        { zone: 'Background',     desc: 'linear-gradient(180deg, #07080C 0%, rgba(7,8,12,0.7) 100%). Full-width, 440px height at desktop.' },
                        { zone: 'Padding',        desc: '64px top, 48px sides, 32px bottom. Top row margin-bottom: 64px.' },
                    ].map(a => (
                        <div key={a.zone} style={{ background: '#07080C', borderRadius: 12, padding: '20px', border: '1px solid #1C202B' }}>
                            <div style={{ fontFamily: 'monospace', fontSize: 11, color: '#E7C17B', fontWeight: 700, marginBottom: 10 }}>{a.zone}</div>
                            <p style={{ fontSize: '0.8rem', color: '#89929F', lineHeight: 1.6, margin: 0 }}>{a.desc}</p>
                        </div>
                    ))}
                </div>
            </Card>
        </div>
    );
};

/* ─── spec primitives ─────────────────────────────────────────── */
const SpecSection = ({ title }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 20, marginTop: 48, paddingBottom: 12, borderBottom: '1px solid #1C202B' }}>
        <span style={{ fontFamily: 'monospace', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.14em', color: '#E7C17B' }}>{title}</span>
    </div>
);

const PropRow = ({ name, type, def, required, desc }) => (
    <div style={{ display: 'grid', gridTemplateColumns: '160px 100px 100px 24px 1fr', gap: 12, alignItems: 'start', padding: '12px 0', borderBottom: '1px solid #1C202B', fontSize: 12 }}>
        <code style={{ fontFamily: 'monospace', color: '#E7C17B' }}>{name}</code>
        <code style={{ fontFamily: 'monospace', color: '#89929F' }}>{type}</code>
        <code style={{ fontFamily: 'monospace', color: '#596070' }}>{def || '—'}</code>
        <div style={{ display: 'flex', alignItems: 'center', paddingTop: 1 }}>
            {required
                ? <Check style={{ width: 12, height: 12, color: '#34d399' }} />
                : <X     style={{ width: 12, height: 12, color: '#596070' }} />}
        </div>
        <span style={{ color: '#89929F', lineHeight: 1.6 }}>{desc}</span>
    </div>
);

const StateChip = ({ label, color = '#596070', bg = '#11151C', border = '#1C202B', desc }) => (
    <div style={{ background: '#07080C', borderRadius: 12, padding: '16px 20px', border: '1px solid #1C202B' }}>
        <div style={{ display: 'inline-block', padding: '2px 10px', borderRadius: 6, background: bg, border: `1px solid ${border}`, color, fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>{label}</div>
        <p style={{ fontSize: 12, color: '#89929F', lineHeight: 1.6, margin: 0 }}>{desc}</p>
    </div>
);

const DoRow = ({ dos, donts }) => (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div style={{ background: 'rgba(52,211,153,0.04)', border: '1px solid rgba(52,211,153,0.2)', borderRadius: 12, padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 14 }}>
                <Check style={{ width: 13, height: 13, color: '#34d399' }} />
                <span style={{ fontFamily: 'monospace', fontSize: 10, fontWeight: 700, color: '#34d399', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Do</span>
            </div>
            <ul style={{ margin: 0, padding: '0 0 0 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {dos.map((d, i) => <li key={i} style={{ fontSize: 13, color: '#89929F', lineHeight: 1.6 }}>{d}</li>)}
            </ul>
        </div>
        <div style={{ background: 'rgba(248,113,113,0.04)', border: '1px solid rgba(248,113,113,0.15)', borderRadius: 12, padding: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 14 }}>
                <X style={{ width: 13, height: 13, color: '#f87171' }} />
                <span style={{ fontFamily: 'monospace', fontSize: 10, fontWeight: 700, color: '#f87171', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Don't</span>
            </div>
            <ul style={{ margin: 0, padding: '0 0 0 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
                {donts.map((d, i) => <li key={i} style={{ fontSize: 13, color: '#89929F', lineHeight: 1.6 }}>{d}</li>)}
            </ul>
        </div>
    </div>
);

/* ─── spec data ────────────────────────────────────────────────── */
const SPEC_DATA = {
    button: {
        name: 'Button',
        tag: 'Interactive',
        description: 'Triggers an action or navigates to a destination. Buttons are the primary call-to-action mechanism in the Kizuna system.',
        whenTo: 'Use for the most important action on a surface — form submission, primary CTA, or destructive confirmation.',
        whenNot: 'Do not use a Button for navigation between pages; use a Link instead. Do not stack more than two Buttons in a single context.',
        anatomy: [
            { part: 'Container', required: true,  desc: 'pill shape (border-radius: 999px), min-height 48px on touch targets' },
            { part: 'Label',     required: true,  desc: 'Lexend 14–16px, font-weight 500–700, no truncation allowed' },
            { part: 'Icon slot', required: false, desc: 'right-aligned circular icon well (Primary/Secondary) or leading icon (Dark)' },
            { part: 'Glow',      required: false, desc: 'Primary only — box-shadow: 0 0 40px -10px rgba(231,193,123,0.4)' },
        ],
        variants: [
            { name: 'Primary CTA',    bg: '#E7C17B',  color: '#07080C', desc: 'Gold fill. Highest visual weight. One per page section.' },
            { name: 'Secondary CTA',  bg: '#1C202B',  color: '#FDF9F2', desc: 'Dark fill, subtle border. Paired with Primary.' },
            { name: 'Ghost / Outline',bg: 'transparent', color: '#E7C17B', desc: 'Gold border, no fill. Tertiary action or inline link-like CTA.' },
            { name: 'Dark Gradient',  bg: '#11151C',  color: '#C0C9D7', desc: 'Inset top highlight. Used for secondary actions in dark surfaces.' },
        ],
        props: [
            { name: 'variant',   type: 'string',  def: 'primary',   required: true,  desc: '"primary" | "secondary" | "ghost" | "dark"' },
            { name: 'children',  type: 'ReactNode',def: null,        required: true,  desc: 'Button label text' },
            { name: 'icon',      type: 'ReactNode',def: 'null',      required: false, desc: 'Icon element rendered in the circular icon well' },
            { name: 'onClick',   type: 'function', def: 'undefined', required: false, desc: 'Click handler' },
            { name: 'disabled',  type: 'boolean',  def: 'false',     required: false, desc: 'Prevents interaction, reduces opacity to 40%' },
            { name: 'loading',   type: 'boolean',  def: 'false',     required: false, desc: 'Replaces label with spinner, disables click' },
            { name: 'type',      type: 'string',  def: '"button"',   required: false, desc: '"button" | "submit" | "reset"' },
        ],
        states: [
            { label: 'Default',  color: '#FDF9F2', bg: '#1C202B', border: '#2F3543', desc: 'Resting state. Full opacity, no shadow change.' },
            { label: 'Hover',    color: '#E7C17B', bg: '#1C202B', border: '#E7C17B', desc: 'Cursor: pointer. Primary brightens glow. Others show subtle border highlight.' },
            { label: 'Focus',    color: '#E7C17B', bg: '#11151C', border: '#E7C17B', desc: 'Visible 2px gold focus ring offset by 2px. Never suppressed.' },
            { label: 'Active',   color: '#FDF9F2', bg: '#07080C', border: '#1C202B', desc: 'Scale(0.97) transform over 100ms ease-out.' },
            { label: 'Disabled', color: '#434A57', bg: '#11151C', border: '#1C202B', desc: 'opacity: 0.4, cursor: not-allowed. No hover/active styles.' },
            { label: 'Loading',  color: '#89929F', bg: '#11151C', border: '#1C202B', desc: 'Label hidden, spinner centered, pointer-events: none.' },
        ],
        behavior: [
            'Icon well scales to match label font-size: 14px label → 36px well; 16px label → 40px well.',
            'Min touch target is 48px tall — padding adjusts to enforce this.',
            'Loading state preserves button width to prevent layout shift.',
            'On mobile (<640px), full-width buttons use width: 100%.',
            'Transition: all 0.15s ease-out on background, border, box-shadow.',
            'Never disable pointer-events on the container — use the disabled prop instead so the cursor change is visible.',
        ],
        a11y: [
            { rule: 'role',     val: 'Implicit button role via <button> element. Never use <div onClick>.' },
            { rule: 'keyboard', val: 'Enter and Space activate. Tab cycles focus. Disabled buttons are not focusable.' },
            { rule: 'aria',     val: 'aria-disabled="true" when disabled (not the HTML disabled attr) to keep it in tab order for screen readers. aria-busy="true" when loading.' },
            { rule: 'label',    val: 'Icon-only buttons must have aria-label. Labels must describe the action, not the UI ("Apply to Network" not "Click here").' },
            { rule: 'contrast', val: 'Primary (#E7C17B on #07080C): 8.1:1. Ghost (#E7C17B on #07080C): 8.1:1. Both exceed WCAG AA 4.5:1.' },
        ],
        dos:   ['Use one Primary CTA per hero/section', 'Pair Primary with Secondary for a binary choice', 'Keep labels to 1–4 words', 'Use icon wells to reinforce direction (ArrowRight for next, ChevronDown for dropdown)'],
        donts: ['Stack 3+ buttons in a row', 'Use Primary for destructive actions — use Ghost with red tint instead', 'Truncate button labels with ellipsis', 'Change button width on hover'],
    },

    pill: {
        name: 'Eyebrow Pill',
        tag: 'Label',
        description: 'A small labelled pill with an optional icon, used above section headings to signal the topic or status of the content below.',
        whenTo: 'Use once per section to orient the reader — "The Problem", "Our Services", "What\'s New".',
        whenNot: 'Do not use as a button or interactive element. Do not use for status — use a Badge instead. Never use more than one Eyebrow Pill per section heading.',
        anatomy: [
            { part: 'Container', required: true,  desc: 'border-radius: 40px, padding: 3px 16px, bg: #0B0D14' },
            { part: 'Border',    required: true,  desc: '0.5px solid #E7C17B + box-shadow: 0 0 6.1px rgba(231,193,123,0.24)' },
            { part: 'Icon',      required: false, desc: '16×16px, color: #E7C17B, positioned left of label' },
            { part: 'Label',     required: true,  desc: 'Lexend 14px / weight 400, color: #E7C17B' },
        ],
        variants: [
            { name: 'Icon + Label', bg: '#0B0D14', color: '#E7C17B', desc: 'Default form. Use when icon adds semantic value.' },
            { name: 'Label only',   bg: '#0B0D14', color: '#E7C17B', desc: 'When no relevant icon exists. Same visual weight.' },
        ],
        props: [
            { name: 'label',    type: 'string',   def: null,    required: true,  desc: 'Pill text content' },
            { name: 'icon',     type: 'ReactNode', def: 'null', required: false, desc: '16×16 icon element. Rendered left of label.' },
        ],
        states: [
            { label: 'Default',  color: '#E7C17B', bg: '#0B0D14', border: '#E7C17B', desc: 'Only state. Pill is non-interactive.' },
        ],
        behavior: [
            'Static — no hover, active, or focus states.',
            'Always positioned directly above the section\'s H2/H3 heading with gap: 8px.',
            'Label text is sentence-case, not ALL CAPS.',
            'Max label length: ~24 characters to maintain pill proportions.',
            'Pill width is content-driven — never fixed width.',
        ],
        a11y: [
            { rule: 'role',     val: 'Use <span> or <div> — never <button> or <a>. No interactive role.' },
            { rule: 'semantics', val: 'If the label duplicates the heading below, add aria-hidden="true" to avoid repetition for screen readers.' },
            { rule: 'contrast', val: '#E7C17B on #0B0D14: 8.1:1. Exceeds WCAG AA.' },
        ],
        dos:   ['Use as a section eyebrow only', 'Keep labels to 2–4 words', 'Choose icons from the Navigation icon set', 'One pill per heading'],
        donts: ['Make it clickable', 'Use ALL CAPS text', 'Use for status or count — that\'s a Badge', 'Use more than one per section'],
    },

    card: {
        name: 'Card',
        tag: 'Container',
        description: 'A contained surface for grouping related content. Cards establish visual separation within a layout without relying on whitespace alone.',
        whenTo: 'Use to group 2+ related pieces of content that belong together conceptually — a feature, a stat, a profile.',
        whenNot: 'Do not use cards for single-value displays. Do not nest cards more than one level deep.',
        anatomy: [
            { part: 'Container', required: true,  desc: 'border-radius: 24px, padding: 40px, border: 1px solid #1C202B' },
            { part: 'Background',required: true,  desc: 'Surface (#0B0D14), Elevated (#1C202B), or Accent (rgba(231,193,123,0.07))' },
            { part: 'Icon well', required: false, desc: '40×40px, border-radius: 10px, bg: #07080C (or Accent tint), color: #E7C17B' },
            { part: 'Heading',   required: false, desc: 'Noto Serif JP, 18px, weight 700' },
            { part: 'Body',      required: false, desc: 'Lexend 13–14px, color: #89929F, line-height: 1.6' },
            { part: 'Badge',     required: false, desc: 'Floating label that overlaps top edge at top: -16px, z-index: 1' },
        ],
        variants: [
            { name: 'Surface',  bg: '#0B0D14', color: '#FDF9F2', desc: 'Default. Sits on the page base (#07080C).' },
            { name: 'Elevated', bg: '#1C202B', color: '#FDF9F2', desc: 'Higher layer — use inside a Surface card or for hover emphasis.' },
            { name: 'Accent',   bg: 'rgba(231,193,123,0.07)', color: '#FDF9F2', desc: 'Gold tint with 1px rgba(231,193,123,0.2) border. Max one per section.' },
        ],
        props: [
            { name: 'variant',  type: 'string',   def: '"surface"', required: false, desc: '"surface" | "elevated" | "accent"' },
            { name: 'children', type: 'ReactNode', def: null,        required: true,  desc: 'Card content' },
            { name: 'style',    type: 'object',    def: '{}',        required: false, desc: 'Style overrides — use sparingly, only for layout (width, gridColumn)' },
        ],
        states: [
            { label: 'Default', color: '#FDF9F2', bg: '#0B0D14', border: '#1C202B', desc: 'Static container. No interactive state by default.' },
            { label: 'Hover',   color: '#FDF9F2', bg: '#11151C', border: '#2F3543', desc: 'Only when the entire card is a link/button. Border brightens, bg shifts one step up.' },
            { label: 'Focus',   color: '#E7C17B', bg: '#11151C', border: '#E7C17B', desc: 'Only for interactive cards. 2px gold focus ring.' },
        ],
        behavior: [
            'Cards are non-interactive containers by default.',
            'Wrap in <a> or add role="button" + tabIndex only if the entire card is a link.',
            'Border-radius is fixed at 24px — do not reduce for smaller cards.',
            'Padding scales: 40px desktop → 24px mobile.',
            'Floating Badge (-16px top offset) requires position: relative on the card and overflow: visible.',
            'Max content width inside a card: 100% — cards are always full-bleed to their container.',
        ],
        a11y: [
            { rule: 'structure', val: 'Use semantic HTML inside — <h3>/<h4> for headings, <p> for body, <ul> for lists.' },
            { rule: 'interactive', val: 'If the whole card is clickable, use <a> with a descriptive href. Add aria-label if the heading alone is insufficient.' },
            { rule: 'focus',    val: 'Interactive cards need a visible focus ring. Non-interactive cards must not receive focus.' },
        ],
        dos:   ['Use Surface on page bg (#07080C)', 'Use Elevated for content inside a Surface card', 'One Accent card max per section', 'Keep heading to one line when possible'],
        donts: ['Nest Surface inside Surface at the same depth', 'Put interactive elements outside the card while the card itself is also interactive', 'Apply custom border-radius overrides', 'Use a card for a single line of text'],
    },

    socialIcon: {
        name: 'Social Icon Button',
        tag: 'Interactive',
        description: 'A compact, square icon-only button for linking to external social platforms. Always shown as a row in the Footer brand block.',
        whenTo: 'Use exclusively in the Footer brand block for social platform links. Not for general icon actions.',
        whenNot: 'Do not use inside page content, navigation, or forms. Do not use without a platform icon.',
        anatomy: [
            { part: 'Container', required: true,  desc: '40×40px, border-radius: 8px, dark gradient background' },
            { part: 'Border',    required: true,  desc: '1px solid — #E7C17B (active platform) or #596070 (default)' },
            { part: 'Icon',      required: true,  desc: '20×20px brand icon, color matches border (#E7C17B or #C0C9D7)' },
        ],
        variants: [
            { name: 'Default', bg: '#11151C', color: '#C0C9D7', desc: 'Inactive platform — gray border and icon.' },
            { name: 'Active',  bg: '#11151C', color: '#E7C17B', desc: 'Primary/featured platform — gold border and icon.' },
        ],
        props: [
            { name: 'platform', type: 'string',   def: null,    required: true,  desc: '"discord" | "twitter" | "linkedin" | "youtube"' },
            { name: 'href',     type: 'string',   def: null,    required: true,  desc: 'Full URL to the social profile' },
            { name: 'active',   type: 'boolean',  def: 'false', required: false, desc: 'Gold border + icon treatment for featured platform' },
            { name: 'label',    type: 'string',   def: null,    required: true,  desc: 'Screen-reader label e.g. "Follow Kizuna on Twitter"' },
        ],
        states: [
            { label: 'Default', color: '#C0C9D7', bg: '#11151C', border: '#596070', desc: 'Resting state.' },
            { label: 'Active',  color: '#E7C17B', bg: '#11151C', border: '#E7C17B', desc: 'Featured platform. Set via active prop.' },
            { label: 'Hover',   color: '#FDF9F2', bg: '#1C202B', border: '#89929F', desc: 'bg lifts to #1C202B, border to #89929F. Active hover border stays gold.' },
            { label: 'Focus',   color: '#E7C17B', bg: '#11151C', border: '#E7C17B', desc: '2px gold focus ring, offset 2px.' },
        ],
        behavior: [
            'Always opens in a new tab: target="_blank" rel="noopener noreferrer".',
            'Icons are sourced from the Icons/Brands category — never use generic lucide icons.',
            'Row gap between buttons: 16px.',
            'Button size is fixed at 40×40px — never resize for layout.',
            'At most one active (gold) button per row.',
        ],
        a11y: [
            { rule: 'element',  val: 'Use <a href> — not <button> — since it navigates to an external page.' },
            { rule: 'label',    val: 'aria-label="Follow Kizuna on [Platform]". The visible icon alone is insufficient.' },
            { rule: 'target',   val: 'Add rel="noopener noreferrer" with target="_blank". Warn screen readers: aria-label should end with "(opens in new tab)".' },
            { rule: 'contrast', val: 'Active icon (#E7C17B on #11151C): 7.4:1. Default icon (#C0C9D7 on #11151C): 5.2:1. Both pass AA.' },
        ],
        dos:   ['One gold (active) button max', 'Use platform-specific brand icons', 'Include aria-label on every button', 'Open in new tab'],
        donts: ['Use inside page content', 'Make all buttons gold', 'Use lucide generic icons for brand platforms', 'Remove the label on mobile'],
    },

    badge: {
        name: 'Badge / Tag',
        tag: 'Label',
        description: 'Compact inline labels for status, category, or metadata. Badges are purely informational — never interactive.',
        whenTo: 'Use to communicate status (Approved, In Review, Draft), content category (Interface & Body), or metadata codes (DEFAULT).',
        whenNot: 'Do not use as a button or filter control. Do not use the Eyebrow Pill style here — that component is for section labels only.',
        anatomy: [
            { part: 'Container', required: true,  desc: 'border-radius: 4–8px (non-pill), padding: 2–4px 8–14px' },
            { part: 'Label',     required: true,  desc: 'Lexend or monospace, 10–13px, font-weight 700, ALL CAPS or sentence case depending on type' },
            { part: 'Border',    required: true,  desc: '1px solid, color matches text at 30–40% opacity' },
        ],
        variants: [
            { name: 'Category (gold)',  bg: 'rgba(231,193,123,0.1)', color: '#E7C17B', desc: 'For design system labels and tokens. border-radius: 999px.' },
            { name: 'Category (gray)',  bg: 'transparent',           color: '#C0C9D7', desc: 'Neutral category. border-radius: 999px.' },
            { name: 'Status: Approved', bg: 'rgba(52,211,153,0.1)', color: '#34d399', desc: 'Positive/live status. border-radius: 6px.' },
            { name: 'Status: In Review',bg: 'rgba(251,191,36,0.1)', color: '#fbbf24', desc: 'Pending status. border-radius: 6px.' },
            { name: 'Status: Draft',    bg: '#1C202B',               color: '#89929F', desc: 'Inactive/draft status. border-radius: 6px.' },
            { name: 'Code / Token',     bg: 'rgba(231,193,123,0.1)', color: '#E7C17B', desc: 'Monospace font, for code tokens and version labels. border-radius: 4px.' },
        ],
        props: [
            { name: 'variant', type: 'string',  def: '"category"', required: true,  desc: '"category-gold" | "category-gray" | "approved" | "in-review" | "draft" | "code"' },
            { name: 'children',type: 'ReactNode',def: null,        required: true,  desc: 'Badge text content' },
        ],
        states: [
            { label: 'Default', color: '#E7C17B', bg: '#11151C', border: '#E7C17B', desc: 'Only state — badges are non-interactive.' },
        ],
        behavior: [
            'Static display element — no hover, focus, or active states.',
            'Text is always single-line and does not wrap.',
            'Max length: ~20 characters before the badge becomes unwieldy.',
            'Use ALL CAPS for token/code badges. Sentence case for status and category.',
            'Status badges (Approved, In Review, Draft) use border-radius: 6px. Category pills use border-radius: 999px.',
        ],
        a11y: [
            { rule: 'role',     val: 'Use <span> inline. No role needed unless it conveys dynamic state.' },
            { rule: 'live',     val: 'If status can change (Draft → Approved), wrap in aria-live="polite" region.' },
            { rule: 'contrast', val: 'Approved green (#34d399): 4.8:1. In Review yellow (#fbbf24): 4.6:1. Draft gray (#89929F): 4.5:1. All meet WCAG AA.' },
        ],
        dos:   ['Use status badges for workflow states only', 'Keep labels to 1–2 words', 'Use "Code" variant for version numbers and CSS tokens', 'Match border color to text color'],
        donts: ['Make badges interactive (add click handlers)', 'Use more than 2 badges inline without a container', 'Mix pill and square badges in the same row', 'Use status color for non-status content'],
    },
};

/* ─── specs section ────────────────────────────────────────────── */
const Specs = () => {
    const [selected, setSelected] = useState('button');
    const spec = SPEC_DATA[selected];

    const tabs = [
        { id: 'button',     label: 'Button' },
        { id: 'pill',       label: 'Eyebrow Pill' },
        { id: 'card',       label: 'Card' },
        { id: 'socialIcon', label: 'Social Icon' },
        { id: 'badge',      label: 'Badge' },
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
            <SectionHeading
                title="Component Specs"
                sub="Full specifications for every documented component — anatomy, variants, props, states, behavior, accessibility, and usage guidelines."
            />

            {/* Component selector */}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {tabs.map(t => (
                    <button
                        key={t.id}
                        onClick={() => setSelected(t.id)}
                        style={{
                            padding: '8px 18px', borderRadius: 8, fontSize: 13, fontWeight: 600,
                            fontFamily: 'inherit', cursor: 'pointer', border: 'none', transition: 'all 0.15s',
                            background: selected === t.id ? '#E7C17B' : '#11151C',
                            color:      selected === t.id ? '#07080C' : '#89929F',
                            boxShadow:  selected === t.id ? '0 0 20px -4px rgba(231,193,123,0.4)' : 'none',
                        }}
                    >{t.label}</button>
                ))}
            </div>

            <Card>
                {/* Header */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', borderBottom: '1px solid #1C202B', paddingBottom: 24, marginBottom: 8 }}>
                    <div>
                        <div style={{ display: 'inline-block', padding: '2px 10px', borderRadius: 6, background: 'rgba(231,193,123,0.1)', border: '1px solid rgba(231,193,123,0.3)', color: '#E7C17B', fontFamily: 'monospace', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 12 }}>{spec.tag}</div>
                        <h2 style={{ fontFamily: "'Noto Serif JP', serif", fontSize: '2rem', fontWeight: 900, color: '#FDF9F2', marginBottom: 12 }}>{spec.name}</h2>
                        <p style={{ fontSize: 15, color: '#89929F', lineHeight: 1.7, maxWidth: 560, margin: 0 }}>{spec.description}</p>
                    </div>
                </div>

                {/* When to use */}
                <SpecSection title="1 · Overview" />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                    <div style={{ background: 'rgba(52,211,153,0.04)', border: '1px solid rgba(52,211,153,0.15)', borderRadius: 12, padding: '16px 20px' }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color: '#34d399', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>When to use</div>
                        <p style={{ fontSize: 13, color: '#89929F', lineHeight: 1.6, margin: 0 }}>{spec.whenTo}</p>
                    </div>
                    <div style={{ background: 'rgba(248,113,113,0.04)', border: '1px solid rgba(248,113,113,0.12)', borderRadius: 12, padding: '16px 20px' }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color: '#f87171', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 8 }}>When NOT to use</div>
                        <p style={{ fontSize: 13, color: '#89929F', lineHeight: 1.6, margin: 0 }}>{spec.whenNot}</p>
                    </div>
                </div>

                {/* Anatomy */}
                <SpecSection title="2 · Anatomy" />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 12 }}>
                    {spec.anatomy.map(a => (
                        <div key={a.part} style={{ background: '#07080C', borderRadius: 12, padding: '16px 18px', border: '1px solid #1C202B' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                                <span style={{ fontFamily: 'monospace', fontSize: 11, fontWeight: 700, color: '#E7C17B' }}>{a.part}</span>
                                <span style={{ padding: '1px 6px', borderRadius: 4, background: a.required ? 'rgba(52,211,153,0.1)' : 'rgba(89,96,112,0.2)', border: `1px solid ${a.required ? 'rgba(52,211,153,0.3)' : '#2F3543'}`, fontSize: 9, fontWeight: 700, color: a.required ? '#34d399' : '#596070', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{a.required ? 'Required' : 'Optional'}</span>
                            </div>
                            <p style={{ fontSize: 12, color: '#89929F', lineHeight: 1.6, margin: 0 }}>{a.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Variants */}
                <SpecSection title="3 · Variants" />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 12 }}>
                    {spec.variants.map(v => (
                        <div key={v.name} style={{ background: '#07080C', borderRadius: 12, padding: '20px 18px', border: '1px solid #1C202B', display: 'flex', flexDirection: 'column', gap: 14 }}>
                            <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '6px 16px', borderRadius: 8, background: v.bg, border: '1px solid rgba(255,255,255,0.08)', color: v.color, fontSize: 12, fontWeight: 600, alignSelf: 'flex-start' }}>{v.name}</div>
                            <p style={{ fontSize: 12, color: '#89929F', lineHeight: 1.6, margin: 0 }}>{v.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Props */}
                <SpecSection title="4 · Props / API" />
                <div style={{ background: '#07080C', borderRadius: 12, border: '1px solid #1C202B', overflow: 'hidden' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '160px 100px 100px 24px 1fr', gap: 12, padding: '10px 16px', borderBottom: '1px solid #1C202B', background: '#11151C' }}>
                        {['Prop', 'Type', 'Default', 'Req', 'Description'].map(h => (
                            <span key={h} style={{ fontFamily: 'monospace', fontSize: 10, fontWeight: 700, color: '#596070', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{h}</span>
                        ))}
                    </div>
                    <div style={{ padding: '0 16px' }}>
                        {spec.props.map(p => <PropRow key={p.name} {...p} />)}
                    </div>
                </div>

                {/* States */}
                <SpecSection title="5 · States" />
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 12 }}>
                    {spec.states.map(s => <StateChip key={s.label} {...s} />)}
                </div>

                {/* Behavior */}
                <SpecSection title="6 · Behavior" />
                <div style={{ background: '#07080C', borderRadius: 12, border: '1px solid #1C202B', padding: '8px 0' }}>
                    {spec.behavior.map((b, i) => (
                        <div key={i} style={{ display: 'flex', gap: 16, padding: '12px 20px', borderBottom: i < spec.behavior.length - 1 ? '1px solid #1C202B' : 'none' }}>
                            <span style={{ fontFamily: 'monospace', fontSize: 11, color: '#E7C17B', flexShrink: 0, paddingTop: 1 }}>{String(i + 1).padStart(2, '0')}</span>
                            <span style={{ fontSize: 13, color: '#89929F', lineHeight: 1.6 }}>{b}</span>
                        </div>
                    ))}
                </div>

                {/* Accessibility */}
                <SpecSection title="7 · Accessibility" />
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {spec.a11y.map(a => (
                        <div key={a.rule} style={{ display: 'flex', gap: 16, background: '#07080C', borderRadius: 10, padding: '14px 18px', border: '1px solid #1C202B', alignItems: 'flex-start' }}>
                            <code style={{ fontFamily: 'monospace', fontSize: 11, fontWeight: 700, color: '#E7C17B', flexShrink: 0, paddingTop: 2, minWidth: 80 }}>{a.rule}</code>
                            <span style={{ fontSize: 13, color: '#89929F', lineHeight: 1.6 }}>{a.val}</span>
                        </div>
                    ))}
                </div>

                {/* Usage */}
                <SpecSection title="8 · Usage Guidelines" />
                <DoRow dos={spec.dos} donts={spec.donts} />
            </Card>
        </div>
    );
};

const SECTION_MAP = {
    foundations: <Foundations />,
    typography: <Typography />,
    colors: <Colors />,
    components: <Components />,
    grid: <GridSpace />,
    motion: <Motion />,
    footer: <FooterSection />,
    specs:  <Specs />,
};

/* ─── app ─────────────────────────────────────────────────────── */
export default function App() {
    const [active, setActive] = useState('foundations');

    return (
        <div style={{ display: 'flex', height: '100vh', background: '#07080C', color: '#FDF9F2', fontFamily: 'Lexend, sans-serif', overflow: 'hidden' }}>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lexend:wght@300;400;500;600;700&family=Noto+Serif+JP:wght@300;400;600;700;900&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        body { margin: 0; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #2F3543; border-radius: 999px; }
        ::-webkit-scrollbar-thumb:hover { background: #434A57; }
      `}</style>

            {/* Sidebar */}
            <aside style={{ width: 260, borderRight: '1px solid #1C202B', display: 'flex', flexDirection: 'column', background: '#0B0D14', flexShrink: 0 }}>
                {/* Logo */}
                <div style={{ padding: '24px 24px 20px', borderBottom: '1px solid #1C202B' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 6 }}>
                        <div style={{ width: 26, height: 26, background: '#E7C17B', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, color: '#07080C', fontSize: 13, boxShadow: '0 0 20px rgba(231,193,123,0.25)' }}>K</div>
                        <span style={{ fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#FDF9F2' }}>Kizuna</span>
                    </div>
                    <p style={{ fontSize: 10, color: '#596070', textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: 600 }}>Design System</p>
                </div>

                {/* Nav */}
                <nav style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 4, overflowY: 'auto' }}>
                    <div style={{ padding: '8px 12px 12px', fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#434A57' }}>Visual Identity</div>
                    {NAV.map(item => (
                        <button
                            key={item.id}
                            onClick={() => setActive(item.id)}
                            style={{
                                width: '100%', display: 'flex', alignItems: 'center', gap: 10, padding: '9px 12px',
                                borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: 'pointer', border: 'none',
                                fontFamily: 'inherit', transition: 'all 0.15s', textAlign: 'left',
                                background: active === item.id ? 'rgba(231,193,123,0.1)' : 'transparent',
                                color: active === item.id ? '#E7C17B' : '#89929F',
                                boxShadow: active === item.id ? 'inset 0 0 0 1px rgba(231,193,123,0.2)' : 'none',
                            }}
                        >
                            <span style={{ opacity: active === item.id ? 1 : 0.5 }}>{item.icon}</span>
                            {item.label}
                        </button>
                    ))}
                </nav>

                {/* Footer */}
                <div style={{ padding: 12, borderTop: '1px solid #1C202B' }}>
                    <button style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, padding: '9px 16px', background: '#1C202B', color: '#C0C9D7', borderRadius: 8, fontSize: 11, fontWeight: 600, border: 'none', cursor: 'pointer', fontFamily: 'inherit', letterSpacing: '0.03em' }}>
                        <Download style={{ width: 13, height: 13 }} /> Export Assets
                    </button>
                </div>
            </aside>

            {/* Main */}
            <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                {/* Top bar */}
                <header style={{ height: 56, borderBottom: '1px solid #1C202B', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 40px', background: 'rgba(11,13,20,0.8)', backdropFilter: 'blur(12px)', flexShrink: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Palette style={{ width: 14, height: 14, color: '#E7C17B' }} />
                        <span style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#C0C9D7' }}>
                            {NAV.find(n => n.id === active)?.label}
                        </span>
                    </div>
                    <span style={{ fontFamily: 'monospace', fontSize: 10, color: '#434A57', textTransform: 'uppercase', letterSpacing: '0.1em' }}>v1.7 · kizuna.gg/design</span>
                </header>

                {/* Scrollable content */}
                <div style={{ flex: 1, overflowY: 'auto', padding: '56px 56px 96px' }}>
                    {SECTION_MAP[active]}
                </div>
            </main>
        </div>
    );
}
