// MR Growth — Sekce "Proč my"
// Framer Code Component — paste into Code Assets
// Veškerý text v češtině, upravitelný přes Property Controls

import React, { useEffect, useState, useRef } from "react"
import { addPropertyControls, ControlType } from "framer"
import { motion, useInView } from "framer-motion"

// ─── Design Tokens (Mailman template) ────────────────────────────────
const ACCENT = "#1ED43C"
const ACCENT_DIM = "rgba(30,212,60,0.10)"
const BG_DARK = "#0F0F0F"
const CARD_BG = "#141414"
const CARD_BG_HOVER = "#181818"
const CARD_BORDER = "rgba(255,255,255,0.06)"
const CARD_BORDER_HOVER = "rgba(30,212,60,0.18)"
const TEXT_PRIMARY = "#FFFFFF"
const TEXT_SECONDARY = "rgba(255,255,255,0.50)"
const TEXT_TERTIARY = "rgba(255,255,255,0.30)"
const RADIUS = 24

// ─── Animated counter hook ───────────────────────────────────────────
function useCounter(target: number, duration: number, inView: boolean, delay = 0) {
    const [value, setValue] = useState(0)
    useEffect(() => {
        if (!inView) return
        const timeout = setTimeout(() => {
            let current = 0
            const step = target / (duration / 16)
            const id = setInterval(() => {
                current += step
                if (current >= target) {
                    current = target
                    clearInterval(id)
                }
                setValue(Math.round(current))
            }, 16)
            return () => clearInterval(id)
        }, delay)
        return () => clearTimeout(timeout)
    }, [inView, target, duration, delay])
    return value
}

// ─── Flag Grid Sub-component ─────────────────────────────────────────
const FLAG_DATA = [
    { code: "US", color: "#3B82F6" },
    { code: "GB", color: "#6366F1" },
    { code: "DE", color: "#F59E0B" },
    { code: "FR", color: "#EF4444" },
    { code: "JP", color: "#EC4899" },
    { code: "BR", color: "#10B981" },
    { code: "CA", color: "#F97316" },
    { code: "AU", color: "#8B5CF6" },
    { code: "KR", color: "#14B8A6" },
]

function FlagGrid({ inView }: { inView: boolean }) {
    return (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8, width: "100%", maxWidth: 200 }}>
            {FLAG_DATA.map((flag, i) => (
                <motion.div
                    key={flag.code}
                    initial={{ opacity: 0, scale: 0.5, y: 10 }}
                    animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.08, duration: 0.4, type: "spring", stiffness: 260, damping: 20 }}
                    style={{
                        display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                        padding: "8px 6px", borderRadius: 10,
                        background: "rgba(255,255,255,0.03)", border: `1px solid ${CARD_BORDER}`,
                    }}
                >
                    <span style={{ width: 8, height: 8, borderRadius: "50%", background: flag.color, flexShrink: 0 }} />
                    <span style={{ fontSize: 11, fontWeight: 600, color: TEXT_PRIMARY, letterSpacing: "0.04em" }}>
                        {flag.code}
                    </span>
                </motion.div>
            ))}
        </div>
    )
}

// ─── Animated Cost Gauge ─────────────────────────────────────────────
function CostGauge({ inView, gaugeLeftLabel, gaugeRightLabel }: { inView: boolean; gaugeLeftLabel: string; gaugeRightLabel: string }) {
    const count = useCounter(21, 1800, inView, 500)

    return (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, width: "100%", maxWidth: 220 }}>
            <div style={{ position: "relative" }}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.5, duration: 0.6, type: "spring", stiffness: 180 }}
                    style={{
                        fontSize: 72, fontWeight: 800, lineHeight: 1, letterSpacing: "-0.04em",
                        color: ACCENT, fontFeatureSettings: "'tnum'", textAlign: "center",
                    }}
                >
                    -{count}%
                </motion.div>
                <div style={{
                    position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)",
                    width: 140, height: 80, borderRadius: "50%",
                    background: `radial-gradient(circle, ${ACCENT_DIM} 0%, transparent 70%)`,
                    pointerEvents: "none", zIndex: -1,
                }} />
            </div>

            <div style={{ width: "100%", height: 6, borderRadius: 3, background: "rgba(255,255,255,0.06)", overflow: "hidden" }}>
                <motion.div
                    initial={{ width: "100%" }}
                    animate={inView ? { width: "79%" } : {}}
                    transition={{ delay: 0.6, duration: 1.8, ease: "easeOut" }}
                    style={{ height: "100%", borderRadius: 3, background: `linear-gradient(90deg, ${ACCENT}, rgba(30,212,60,0.4))` }}
                />
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", width: "100%", fontSize: 10, color: TEXT_TERTIARY, fontWeight: 500, letterSpacing: "0.06em" }}>
                <span>{gaugeLeftLabel}</span>
                <span>{gaugeRightLabel}</span>
            </div>
        </div>
    )
}

// ─── Section Label Pill ──────────────────────────────────────────────
function SectionPill({ text, inView, delay = 0 }: { text: string; inView: boolean; delay?: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay, duration: 0.5 }}
            style={{
                display: "inline-flex", alignItems: "center", gap: 6,
                padding: "6px 14px", borderRadius: 100,
                background: ACCENT_DIM, border: `1px solid rgba(30,212,60,0.15)`, marginBottom: 20,
            }}
        >
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: ACCENT }} />
            <span style={{ fontSize: 11, fontWeight: 600, color: ACCENT, letterSpacing: "0.1em", textTransform: "uppercase" as const }}>
                {text}
            </span>
        </motion.div>
    )
}

// ─── Props Interface ─────────────────────────────────────────────────
interface WhyUsProps {
    accentColor: string
    // Karta 1 — Globální růst
    card1Pill: string
    card1Title: string
    card1Description: string
    card1MarketsLabel: string
    card1Kpi1Value: string
    card1Kpi1Label: string
    card1Kpi2Value: string
    card1Kpi2Label: string
    card1Kpi3Value: string
    card1Kpi3Label: string
    // Karta 2 — Místní trh
    card2Pill: string
    card2Title: string
    card2Description: string
    card2GaugeLeft: string
    card2GaugeRight: string
    card2Kpi1Value: string
    card2Kpi1Label: string
    card2Kpi2Value: string
    card2Kpi2Label: string
    card2Kpi3Value: string
    card2Kpi3Label: string
}

// ─── Main Component ──────────────────────────────────────────────────
function WhyUsSection(props: WhyUsProps) {
    const {
        accentColor = ACCENT,
        // Karta 1
        card1Pill = "Globální růst",
        card1Title = "Globální datové know-how",
        card1Description = "Zkušenosti se\u00A0škálováním projektů na desítky světových trhů přenášíme do\u00A0vašeho podnikání. Tam, kde jiní hádají, my pracujeme s\u00A0přesnými modely návratnosti.",
        card1MarketsLabel = "41\u00A0aktivních trhů",
        card1Kpi1Value = "41+",
        card1Kpi1Label = "Aktivní trhy",
        card1Kpi2Value = "340\u00A0%",
        card1Kpi2Label = "Průměrný tROAS",
        card1Kpi3Value = "Real-time",
        card1Kpi3Label = "Optimalizace",
        // Karta 2
        card2Pill = "Místní trh",
        card2Title = "Strategické generování leadů",
        card2Description = "Stavíme komplexní systémy, které vaší firmě zajistí stabilní přísun kvalitních poptávek. Optimalizujeme celou cestu zákazníka od\u00A0prvního kontaktu až po\u00A0prodej.",
        card2GaugeLeft = "OPTIMALIZOVÁNO",
        card2GaugeRight = "PŮVODNÍ STAV",
        card2Kpi1Value = "-21\u00A0%",
        card2Kpi1Label = "Náklady (CPA)",
        card2Kpi2Value = "Prověřené leady",
        card2Kpi2Label = "Kvalita",
        card2Kpi3Value = "Full-stack",
        card2Kpi3Label = "Správa",
    } = props

    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: "-60px" })

    const cardStyle: React.CSSProperties = {
        background: CARD_BG,
        border: `1px solid ${CARD_BORDER}`,
        borderRadius: RADIUS,
        padding: "clamp(28px, 4vw, 48px)",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        gap: "clamp(24px, 4vw, 48px)",
        alignItems: "center",
        cursor: "default",
    }

    const cardHover = {
        scale: 1.012,
        borderColor: CARD_BORDER_HOVER,
        backgroundColor: CARD_BG_HOVER,
    }

    // Helper for KPI chips
    const renderKpis = (kpis: { value: string; label: string }[], delay: number) => (
        <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay }}
            style={{ display: "flex", gap: 16, marginTop: 22, flexWrap: "wrap" }}
        >
            {kpis.map((kpi) => (
                <div
                    key={kpi.label}
                    style={{
                        padding: "10px 16px", borderRadius: 12,
                        background: "rgba(255,255,255,0.03)", border: `1px solid ${CARD_BORDER}`,
                    }}
                >
                    <div style={{ fontSize: 16, fontWeight: 700, fontFeatureSettings: "'tnum'", color: TEXT_PRIMARY }}>
                        {kpi.value}
                    </div>
                    <div style={{ fontSize: 10, color: TEXT_TERTIARY, textTransform: "uppercase" as const, letterSpacing: "0.08em", marginTop: 2 }}>
                        {kpi.label}
                    </div>
                </div>
            ))}
        </motion.div>
    )

    return (
        <section
            ref={ref}
            className="whyus-root"
            style={{
                width: "100%",
                maxWidth: 1120,
                margin: "0 auto",
                padding: "80px 20px",
                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                color: TEXT_PRIMARY,
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                gap: 20,
            }}
        >
            {/* ── KARTA 1: Glob\u00e1ln\u00ed r\u016fst ──────────────────────── */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1 }}
                whileHover={cardHover}
                style={cardStyle}
            >
                {/* Visual — Flag Grid */}
                <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
                    <FlagGrid inView={inView} />
                    <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 1.2 }}
                        style={{ fontSize: 13, fontWeight: 700, color: accentColor, letterSpacing: "0.06em", textAlign: "center" }}
                    >
                        {card1MarketsLabel}
                    </motion.div>
                </div>

                {/* Content */}
                <div style={{ flex: 1, minWidth: 0 }}>
                    <SectionPill text={card1Pill} inView={inView} delay={0.2} />
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.3, duration: 0.6 }}
                        style={{ fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 700, lineHeight: 1.2, margin: 0, marginBottom: 14, letterSpacing: "-0.02em" }}
                    >
                        {card1Title}
                    </motion.h3>
                    <motion.p
                        initial={{ opacity: 0, y: 14 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.45, duration: 0.6 }}
                        style={{ fontSize: "clamp(14px, 1.5vw, 16px)", color: TEXT_SECONDARY, lineHeight: 1.65, margin: 0, maxWidth: 520 }}
                    >
                        {card1Description}
                    </motion.p>

                    {renderKpis([
                        { value: card1Kpi1Value, label: card1Kpi1Label },
                        { value: card1Kpi2Value, label: card1Kpi2Label },
                        { value: card1Kpi3Value, label: card1Kpi3Label },
                    ], 0.7)}
                </div>

                <div style={{
                    position: "absolute", top: -60, right: -60, width: 200, height: 200, borderRadius: "50%",
                    background: `radial-gradient(circle, rgba(30,212,60,0.06) 0%, transparent 70%)`, pointerEvents: "none",
                }} />
            </motion.div>

            {/* ── KARTA 2: Místní trh ────────────────────── */}
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.3 }}
                whileHover={cardHover}
                style={cardStyle}
            >
                {/* Visual — Cost Gauge */}
                <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <CostGauge inView={inView} gaugeLeftLabel={card2GaugeLeft} gaugeRightLabel={card2GaugeRight} />
                </div>

                {/* Content */}
                <div style={{ flex: 1, minWidth: 0 }}>
                    <SectionPill text={card2Pill} inView={inView} delay={0.45} />
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.55, duration: 0.6 }}
                        style={{ fontSize: "clamp(22px, 3vw, 32px)", fontWeight: 700, lineHeight: 1.2, margin: 0, marginBottom: 14, letterSpacing: "-0.02em" }}
                    >
                        {card2Title}
                    </motion.h3>
                    <motion.p
                        initial={{ opacity: 0, y: 14 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.7, duration: 0.6 }}
                        style={{ fontSize: "clamp(14px, 1.5vw, 16px)", color: TEXT_SECONDARY, lineHeight: 1.65, margin: 0, maxWidth: 520 }}
                    >
                        {card2Description}
                    </motion.p>

                    {renderKpis([
                        { value: card2Kpi1Value, label: card2Kpi1Label },
                        { value: card2Kpi2Value, label: card2Kpi2Label },
                        { value: card2Kpi3Value, label: card2Kpi3Label },
                    ], 0.9)}
                </div>

                <div style={{
                    position: "absolute", bottom: -60, left: -60, width: 200, height: 200, borderRadius: "50%",
                    background: `radial-gradient(circle, rgba(30,212,60,0.06) 0%, transparent 70%)`, pointerEvents: "none",
                }} />
            </motion.div>

            <style>{`
                /* ── Tablet (810–1199px) ── */
                @media (max-width: 1199px) and (min-width: 810px) {
                    .whyus-root {
                        padding: 60px 40px !important;
                    }
                }
                /* ── Phone (≤809px) ── */
                @media (max-width: 809px) {
                    .whyus-root {
                        padding: 48px 16px !important;
                    }
                    .whyus-root > div {
                        flex-direction: column !important;
                        text-align: center;
                    }
                    .whyus-root > div > div:first-child {
                        align-items: center !important;
                    }
                }
            `}</style>
        </section>
    )
}

// ─── Framer Property Controls ────────────────────────────────────────
addPropertyControls(WhyUsSection, {
    accentColor: {
        type: ControlType.Color,
        title: "Accent Color",
        defaultValue: ACCENT,
    },

    // ── Karta 1: Globální růst ──
    card1Pill: {
        type: ControlType.String,
        title: "Karta 1 · Štítek",
        defaultValue: "Globální růst",
    },
    card1Title: {
        type: ControlType.String,
        title: "Karta 1 · Nadpis",
        defaultValue: "Globální datové know-how",
    },
    card1Description: {
        type: ControlType.String,
        title: "Karta 1 · Popis",
        defaultValue: "Zkušenosti se\u00A0škálováním projektů na desítky světových trhů přenášíme do\u00A0vašeho podnikání. Tam, kde jiní hádají, my pracujeme s\u00A0přesnými modely návratnosti.",
    },
    card1MarketsLabel: {
        type: ControlType.String,
        title: "Karta 1 · Trhy label",
        defaultValue: "41\u00A0aktivních trhů",
    },
    card1Kpi1Value: {
        type: ControlType.String,
        title: "Karta 1 · KPI 1 hodnota",
        defaultValue: "41+",
    },
    card1Kpi1Label: {
        type: ControlType.String,
        title: "Karta 1 · KPI 1 nadpis",
        defaultValue: "Aktivní trhy",
    },
    card1Kpi2Value: {
        type: ControlType.String,
        title: "Karta 1 · KPI 2 hodnota",
        defaultValue: "340\u00A0%",
    },
    card1Kpi2Label: {
        type: ControlType.String,
        title: "Karta 1 · KPI 2 nadpis",
        defaultValue: "Průměrný tROAS",
    },
    card1Kpi3Value: {
        type: ControlType.String,
        title: "Karta 1 · KPI 3 hodnota",
        defaultValue: "Real-time",
    },
    card1Kpi3Label: {
        type: ControlType.String,
        title: "Karta 1 · KPI 3 nadpis",
        defaultValue: "Optimalizace",
    },

    // ── Karta 2: Místní trh ──
    card2Pill: {
        type: ControlType.String,
        title: "Karta 2 · Štítek",
        defaultValue: "Místní trh",
    },
    card2Title: {
        type: ControlType.String,
        title: "Karta 2 · Nadpis",
        defaultValue: "Strategické generování leadů",
    },
    card2Description: {
        type: ControlType.String,
        title: "Karta 2 · Popis",
        defaultValue: "Stavíme komplexní systémy, které vaší firmě zajistí stabilní přísun kvalitních poptávek. Optimalizujeme celou cestu zákazníka od\u00A0prvního kontaktu až po\u00A0prodej.",
    },
    card2GaugeLeft: {
        type: ControlType.String,
        title: "Karta 2 · Gauge levý",
        defaultValue: "OPTIMALIZOVÁNO",
    },
    card2GaugeRight: {
        type: ControlType.String,
        title: "Karta 2 · Gauge pravý",
        defaultValue: "PŮVODNÍ STAV",
    },
    card2Kpi1Value: {
        type: ControlType.String,
        title: "Karta 2 · KPI 1 hodnota",
        defaultValue: "-21\u00A0%",
    },
    card2Kpi1Label: {
        type: ControlType.String,
        title: "Karta 2 · KPI 1 nadpis",
        defaultValue: "Náklady (CPA)",
    },
    card2Kpi2Value: {
        type: ControlType.String,
        title: "Karta 2 · KPI 2 hodnota",
        defaultValue: "Prověřené leady",
    },
    card2Kpi2Label: {
        type: ControlType.String,
        title: "Karta 2 · KPI 2 nadpis",
        defaultValue: "Kvalita",
    },
    card2Kpi3Value: {
        type: ControlType.String,
        title: "Karta 2 · KPI 3 hodnota",
        defaultValue: "Full-stack",
    },
    card2Kpi3Label: {
        type: ControlType.String,
        title: "Karta 2 · KPI 3 nadpis",
        defaultValue: "Správa",
    },
})

export default WhyUsSection
