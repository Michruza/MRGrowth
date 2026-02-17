// MR Growth — Bento Grid / Výhody
// Framer Code Component — paste into Code Assets
// Veškerý text v češtině, upravitelný přes Property Controls

import React, { useEffect, useState, useRef } from "react"
import { addPropertyControls, ControlType } from "framer"
import { motion, useInView, useAnimation } from "framer-motion"

// ─── Design Tokens (Mailman template) ────────────────────────────────
const ACCENT = "#1ED43C"
const ACCENT_DIM = "rgba(30,212,60,0.15)"
const BLUE = "#3B82F6"
const BLUE_DIM = "rgba(59,130,246,0.12)"
const BG_DARK = "#0F0F0F"
const CARD_BG = "#161616"
const CARD_BORDER = "rgba(255,255,255,0.06)"
const TEXT_PRIMARY = "#FFFFFF"
const TEXT_SECONDARY = "rgba(255,255,255,0.55)"
const RADIUS = 24

// ─── Animated counter hook ───────────────────────────────────────────
function useCounter(end: number, duration = 2000, inView: boolean) {
    const [value, setValue] = useState(0)
    useEffect(() => {
        if (!inView) return
        let start = 0
        const step = end / (duration / 16)
        const id = setInterval(() => {
            start += step
            if (start >= end) {
                start = end
                clearInterval(id)
            }
            setValue(Math.round(start))
        }, 16)
        return () => clearInterval(id)
    }, [inView, end, duration])
    return value
}

// ─── SVG Chart data ──────────────────────────────────────────────────
const GREEN_POINTS = [
    [0, 82], [8, 76], [18, 78], [30, 65], [42, 70], [55, 55],
    [68, 48], [80, 40], [90, 30], [100, 18], [112, 22], [125, 15],
    [140, 12], [155, 8], [170, 14], [185, 6], [200, 4],
]

const BLUE_POINTS = [
    [0, 75], [8, 78], [18, 80], [30, 76], [42, 82], [55, 79],
    [68, 84], [80, 78], [90, 82], [100, 80], [112, 85], [125, 83],
    [140, 86], [155, 84], [170, 82], [185, 85], [200, 84],
]

function toPath(points: number[][], viewW: number, viewH: number): string {
    return points
        .map(([x, y], i) => {
            const px = (x / 200) * viewW
            const py = (y / 100) * viewH
            return i === 0 ? `M ${px} ${py}` : `L ${px} ${py}`
        })
        .join(" ")
}

function toArea(points: number[][], viewW: number, viewH: number): string {
    const line = points
        .map(([x, y]) => {
            const px = (x / 200) * viewW
            const py = (y / 100) * viewH
            return `${px} ${py}`
        })
        .join(" L ")
    const first = (points[0][0] / 200) * viewW
    const last = (points[points.length - 1][0] / 200) * viewW
    return `M ${first} ${viewH} L ${line} L ${last} ${viewH} Z`
}

// ─── Animated Line Chart ─────────────────────────────────────────────
function LiveChart({ inView }: { inView: boolean }) {
    const viewW = 400
    const viewH = 140
    const controls = useAnimation()

    useEffect(() => {
        if (inView) {
            controls.start({ pathLength: 1, transition: { duration: 2, ease: "easeOut" } })
        }
    }, [inView, controls])

    return (
        <svg
            viewBox={`0 0 ${viewW} ${viewH}`}
            style={{ width: "100%", height: "100%", overflow: "visible" }}
            preserveAspectRatio="none"
        >
            <defs>
                <linearGradient id="greenGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={ACCENT} stopOpacity="0.25" />
                    <stop offset="100%" stopColor={ACCENT} stopOpacity="0" />
                </linearGradient>
                <linearGradient id="blueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={BLUE} stopOpacity="0.12" />
                    <stop offset="100%" stopColor={BLUE} stopOpacity="0" />
                </linearGradient>
            </defs>

            {[0.25, 0.5, 0.75].map((f) => (
                <line key={f} x1={0} x2={viewW} y1={viewH * f} y2={viewH * f}
                    stroke="rgba(255,255,255,0.04)" strokeWidth={1} />
            ))}

            <motion.path d={toArea(GREEN_POINTS, viewW, viewH)} fill="url(#greenGrad)"
                initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 1.8, duration: 0.8 }} />
            <motion.path d={toArea(BLUE_POINTS, viewW, viewH)} fill="url(#blueGrad)"
                initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 2, duration: 0.8 }} />

            <motion.path d={toPath(GREEN_POINTS, viewW, viewH)} fill="none"
                stroke={ACCENT} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round"
                initial={{ pathLength: 0 }} animate={controls} />
            <motion.path d={toPath(BLUE_POINTS, viewW, viewH)} fill="none"
                stroke={BLUE} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round"
                strokeDasharray="6 4" initial={{ pathLength: 0 }} animate={controls} />

            <motion.circle
                cx={(GREEN_POINTS[GREEN_POINTS.length - 1][0] / 200) * viewW}
                cy={(GREEN_POINTS[GREEN_POINTS.length - 1][1] / 100) * viewH}
                r={5} fill={ACCENT}
                initial={{ scale: 0, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : {}}
                transition={{ delay: 2, duration: 0.4, type: "spring" }} />
            <motion.circle
                cx={(GREEN_POINTS[GREEN_POINTS.length - 1][0] / 200) * viewW}
                cy={(GREEN_POINTS[GREEN_POINTS.length - 1][1] / 100) * viewH}
                r={12} fill="none" stroke={ACCENT} strokeWidth={1.5} opacity={0.3}
                initial={{ scale: 0, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 0.3 } : {}}
                transition={{ delay: 2.2, duration: 0.5 }} />
        </svg>
    )
}

// ─── Platform Icons (monochrome for dark theme) ─────────────────────
function GoogleAdsIcon() {
    return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <rect width="36" height="36" rx="10" fill="rgba(255,255,255,0.04)" />
            <g transform="translate(8,8)">
                <path d="M13.5 3L6.5 17H0L7 3H13.5Z" fill="rgba(255,255,255,0.55)" />
                <path d="M20 17H13.5L6.5 3H13L20 17Z" fill="rgba(255,255,255,0.35)" />
                <circle cx="3.25" cy="16.75" r="3.25" fill="rgba(255,255,255,0.45)" />
            </g>
        </svg>
    )
}

function MetaIcon() {
    return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <rect width="36" height="36" rx="10" fill="rgba(255,255,255,0.04)" />
            <g transform="translate(6,9)">
                <path d="M3.5 9C3.5 6 5 3.5 7 3.5C9 3.5 10.5 6 12 9C13.5 12 15 14.5 17 14.5C19 14.5 20.5 12 20.5 9C20.5 6 19 3.5 17 3.5"
                    stroke="rgba(255,255,255,0.50)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                <path d="M3.5 9C3.5 12 5 14.5 7 14.5C9 14.5 10.5 12 12 9"
                    stroke="rgba(255,255,255,0.50)" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            </g>
        </svg>
    )
}

function AppleSearchAdsIcon() {
    return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <rect width="36" height="36" rx="10" fill="rgba(255,255,255,0.04)" />
            <g transform="translate(9,9)">
                <circle cx="8" cy="8" r="5.5" stroke="rgba(255,255,255,0.50)" strokeWidth="1.8" fill="none" />
                <line x1="12" y1="12" x2="16" y2="16" stroke="rgba(255,255,255,0.50)" strokeWidth="2" strokeLinecap="round" />
                <path d="M8 3C8 3 8.3 5 8 6.5C7.7 8 6.5 8.5 6.5 8.5" stroke="rgba(255,255,255,0.30)" strokeWidth="1.2" strokeLinecap="round" fill="none" />
            </g>
        </svg>
    )
}

function GA4Icon() {
    return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <rect width="36" height="36" rx="10" fill="rgba(255,255,255,0.04)" />
            <g transform="translate(8,8)">
                <path d="M17 2v16" stroke="rgba(255,255,255,0.55)" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M10 8v10" stroke="rgba(255,255,255,0.40)" strokeWidth="3.5" strokeLinecap="round" />
                <circle cx="3.5" cy="16.5" r="2.5" fill="rgba(255,255,255,0.45)" />
            </g>
        </svg>
    )
}

function LookerStudioIcon() {
    return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <rect width="36" height="36" rx="10" fill="rgba(255,255,255,0.04)" />
            <g transform="translate(8,8)">
                <rect x="1" y="10" width="4" height="8" rx="1" fill="rgba(255,255,255,0.35)" />
                <rect x="8" y="6" width="4" height="12" rx="1" fill="rgba(255,255,255,0.45)" />
                <rect x="15" y="2" width="4" height="16" rx="1" fill="rgba(255,255,255,0.55)" />
            </g>
        </svg>
    )
}

function TikTokAdsIcon() {
    return (
        <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
            <rect width="36" height="36" rx="10" fill="rgba(255,255,255,0.04)" />
            <g transform="translate(10,7)">
                <path d="M12 0v14a5 5 0 1 1-3-4.6" stroke="rgba(255,255,255,0.50)" strokeWidth="2" strokeLinecap="round" fill="none" />
                <path d="M12 0c0 0 1.5 1.5 4.5 2v3c-1.8 0-3.5-.8-4.5-2" stroke="rgba(255,255,255,0.35)" strokeWidth="1.8" strokeLinecap="round" fill="none" />
            </g>
        </svg>
    )
}

const PLATFORM_ICONS = [
    GoogleAdsIcon, MetaIcon, AppleSearchAdsIcon,
    GA4Icon, LookerStudioIcon, TikTokAdsIcon,
]

// ─── Props Interface ─────────────────────────────────────────────────
interface BentoGridProps {
    accentColor: string
    // Panel 1 — Výkon v reálném čase
    panelMainLabel: string
    troasValue: string
    troasBadge: string
    legendRevenue: string
    legendSpend: string
    mauValue: number
    mauLabel: string
    countriesValue: number
    countriesLabel: string
    // Panel 2 — Efektivita nákladů
    spendLabel: string
    spendValue: string
    spendDescription: string
    // Panel 3 — Nástroje a platformy
    channelLabel: string
    channelDescription: string
}

// ─── Main Component ──────────────────────────────────────────────────
function BentoGridBenefits(props: BentoGridProps) {
    const {
        accentColor = ACCENT,
        // Panel 1
        panelMainLabel = "Výkon v\u00A0reálném čase",
        troasValue = "tROAS:\u00A0340%",
        troasBadge = "▲\u00A024.5%",
        legendRevenue = "Výnosy (tROAS)",
        legendSpend = "Investice do reklam",
        mauValue = 1250,
        mauLabel = "Konverze",
        countriesValue = 41,
        countriesLabel = "Aktivní trhy",
        // Panel 2
        spendLabel = "Efektivita nákladů",
        spendValue = "-18%",
        spendDescription = "Průměrné snížení nákladů na získání zákazníka po\u00A0našem auditu.",
        // Panel 3
        channelLabel = "Nástroje a\u00A0platformy",
        channelDescription = "Jednotná strategie napříč klíčovými reklamními sítěmi.",
    } = props

    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: "-80px" })
    const mau = useCounter(mauValue, 2200, inView)
    const countries = useCounter(countriesValue, 1800, inView)

    const card = (extra?: React.CSSProperties): React.CSSProperties => ({
        background: CARD_BG,
        border: `1px solid ${CARD_BORDER}`,
        borderRadius: RADIUS,
        padding: "32px",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        ...extra,
    })

    const labelStyle: React.CSSProperties = {
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: "0.12em",
        textTransform: "uppercase" as const,
        color: TEXT_SECONDARY,
        marginBottom: 8,
    }

    return (
        <section
            ref={ref}
            className="bentogrid-root"
            style={{
                width: "100%",
                maxWidth: 1120,
                margin: "0 auto",
                padding: "80px 20px",
                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                color: TEXT_PRIMARY,
                boxSizing: "border-box",
            }}
        >
            {/* Bento Grid */}
            <div
                className="bentogrid-grid"
                style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gridTemplateRows: "1fr 1fr",
                    gap: 16,
                }}
            >
                {/* ── LEFT: Live Growth Engine (spans 2 rows) ────────── */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, delay: 0.15 }}
                    style={card({ gridRow: "1 / 3" })}
                >
                    <div>
                        <div style={labelStyle}>{panelMainLabel}</div>
                        <div style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
                            <span style={{ fontSize: 32, fontWeight: 700, color: accentColor, letterSpacing: "-0.02em" }}>
                                {troasValue}
                            </span>
                            <motion.span
                                initial={{ opacity: 0, x: -10 }}
                                animate={inView ? { opacity: 1, x: 0 } : {}}
                                transition={{ delay: 2.2 }}
                                style={{
                                    fontSize: 13, color: accentColor, background: ACCENT_DIM,
                                    borderRadius: 8, padding: "3px 10px", fontWeight: 600,
                                }}
                            >
                                {troasBadge}
                            </motion.span>
                        </div>
                    </div>

                    <div style={{ flex: 1, minHeight: 0, marginTop: 20, marginBottom: 20 }}>
                        <LiveChart inView={inView} />
                    </div>

                    {/* Legend */}
                    <div style={{ display: "flex", gap: 20, fontSize: 12, color: TEXT_SECONDARY }}>
                        <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <span style={{ width: 10, height: 3, background: accentColor, borderRadius: 2, display: "inline-block" }} />
                            {legendRevenue}
                        </span>
                        <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <span style={{ width: 10, height: 3, background: BLUE, borderRadius: 2, display: "inline-block" }} />
                            {legendSpend}
                        </span>
                    </div>

                    {/* KPIs */}
                    <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
                        <div style={{ flex: 1, background: "rgba(255,255,255,0.03)", borderRadius: 14, padding: "14px 18px", border: `1px solid ${CARD_BORDER}` }}>
                            <div style={{ fontSize: 22, fontWeight: 700, fontFeatureSettings: "'tnum'" }}>
                                {mau.toLocaleString()}+
                            </div>
                            <div style={{ fontSize: 11, color: TEXT_SECONDARY, marginTop: 2, textTransform: "uppercase" as const, letterSpacing: "0.08em" }}>
                                {mauLabel}
                            </div>
                        </div>
                        <div style={{ flex: 1, background: "rgba(255,255,255,0.03)", borderRadius: 14, padding: "14px 18px", border: `1px solid ${CARD_BORDER}` }}>
                            <div style={{ fontSize: 22, fontWeight: 700, fontFeatureSettings: "'tnum'" }}>
                                {countries}
                            </div>
                            <div style={{ fontSize: 11, color: TEXT_SECONDARY, marginTop: 2, textTransform: "uppercase" as const, letterSpacing: "0.08em" }}>
                                {countriesLabel}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* ── TOP-RIGHT: Spend Efficiency ────────────────────── */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    style={card()}
                >
                    <div style={labelStyle}>{spendLabel}</div>
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-start" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                            <motion.span
                                initial={{ opacity: 0, scale: 0.5 }}
                                animate={inView ? { opacity: 1, scale: 1 } : {}}
                                transition={{ delay: 0.6, duration: 0.5, type: "spring", stiffness: 200 }}
                                style={{
                                    fontSize: "clamp(48px, 6vw, 72px)", fontWeight: 800,
                                    color: accentColor, lineHeight: 1, letterSpacing: "-0.04em",
                                }}
                            >
                                {spendValue}
                            </motion.span>
                            <motion.span
                                initial={{ opacity: 0, y: 10 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{ delay: 1 }}
                                style={{ fontSize: 28, color: accentColor, marginTop: 4 }}
                            >
                                ↓
                            </motion.span>
                        </div>
                        <p style={{ fontSize: 14, color: TEXT_SECONDARY, lineHeight: 1.55, marginTop: 14, maxWidth: 280 }}>
                            {spendDescription}
                        </p>
                    </div>

                    <div style={{
                        position: "absolute", top: -40, right: -40, width: 180, height: 180,
                        borderRadius: "50%", background: `radial-gradient(circle, ${ACCENT_DIM} 0%, transparent 70%)`,
                        pointerEvents: "none",
                    }} />
                </motion.div>

                {/* ── BOTTOM-RIGHT: Nástroje, které ovládáme ─────────── */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.7, delay: 0.45 }}
                    style={card()}
                >
                    <div style={labelStyle}>{channelLabel}</div>
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                        {/* 2×3 icon grid */}
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 18, maxWidth: 140 }}>
                            {PLATFORM_ICONS.map((Icon, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 14 }}
                                    animate={inView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: 0.8 + i * 0.1, duration: 0.5 }}
                                    style={{ borderRadius: 12, overflow: "hidden", flexShrink: 0 }}
                                >
                                    <Icon />
                                </motion.div>
                            ))}
                        </div>
                        <p style={{ fontSize: 14, color: TEXT_SECONDARY, lineHeight: 1.55, maxWidth: 300, margin: 0 }}>
                            {channelDescription}
                        </p>
                    </div>

                    <div style={{
                        position: "absolute", bottom: 0, left: 32, right: 32, height: 1,
                        background: `linear-gradient(90deg, transparent, ${CARD_BORDER}, transparent)`,
                    }} />
                </motion.div>
            </div>

            <style>{`
                /* ── Tablet (810–1199px) ── */
                @media (max-width: 1199px) and (min-width: 810px) {
                    .bentogrid-root {
                        padding: 60px 40px !important;
                    }
                    .bentogrid-grid {
                        gap: 12px !important;
                    }
                }
                /* ── Phone (≤809px) ── */
                @media (max-width: 809px) {
                    .bentogrid-root {
                        padding: 48px 16px !important;
                    }
                    .bentogrid-grid {
                        grid-template-columns: 1fr !important;
                        grid-template-rows: auto !important;
                    }
                    .bentogrid-grid > div:first-child {
                        grid-row: auto !important;
                    }
                }
            `}</style>
        </section>
    )
}

// ─── Framer Property Controls ────────────────────────────────────────
addPropertyControls(BentoGridBenefits, {
    accentColor: {
        type: ControlType.Color,
        title: "Accent Color",
        defaultValue: ACCENT,
    },

    // ── Panel 1: Výkon v reálném čase ──
    panelMainLabel: {
        type: ControlType.String,
        title: "Panel 1 · Nadpis",
        defaultValue: "Výkon v\u00A0reálném čase",
    },
    troasValue: {
        type: ControlType.String,
        title: "Panel 1 · tROAS",
        defaultValue: "tROAS:\u00A0340%",
    },
    troasBadge: {
        type: ControlType.String,
        title: "Panel 1 · Badge",
        defaultValue: "▲\u00A024.5%",
    },
    legendRevenue: {
        type: ControlType.String,
        title: "Panel 1 · Legenda výnosy",
        defaultValue: "Výnosy (tROAS)",
    },
    legendSpend: {
        type: ControlType.String,
        title: "Panel 1 · Legenda investice",
        defaultValue: "Investice do reklam",
    },
    mauValue: {
        type: ControlType.Number,
        title: "Panel 1 · Konverze číslo",
        defaultValue: 1250,
        min: 0,
        step: 1,
    },
    mauLabel: {
        type: ControlType.String,
        title: "Panel 1 · Konverze label",
        defaultValue: "Konverze",
    },
    countriesValue: {
        type: ControlType.Number,
        title: "Panel 1 · Trhy číslo",
        defaultValue: 41,
        min: 0,
        step: 1,
    },
    countriesLabel: {
        type: ControlType.String,
        title: "Panel 1 · Trhy label",
        defaultValue: "Aktivní trhy",
    },

    // ── Panel 2: Efektivita nákladů ──
    spendLabel: {
        type: ControlType.String,
        title: "Panel 2 · Nadpis",
        defaultValue: "Efektivita nákladů",
    },
    spendValue: {
        type: ControlType.String,
        title: "Panel 2 · Hodnota",
        defaultValue: "-18%",
    },
    spendDescription: {
        type: ControlType.String,
        title: "Panel 2 · Popis",
        defaultValue: "Průměrné snížení nákladů na získání zákazníka po\u00A0našem auditu.",
    },

    // ── Panel 3: Nástroje a platformy ──
    channelLabel: {
        type: ControlType.String,
        title: "Panel 3 · Nadpis",
        defaultValue: "Nástroje a\u00A0platformy",
    },
    channelDescription: {
        type: ControlType.String,
        title: "Panel 3 · Popis",
        defaultValue: "Jednotná strategie napříč klíčovými reklamními sítěmi.",
    },
})

export default BentoGridBenefits
