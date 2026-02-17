// MR Growth — Sekce Jak pracujeme
// Framer Code Component — paste into Code Assets
// Veškerý text v češtině, upravitelný přes Property Controls

import React, { useRef } from "react"
import { addPropertyControls, ControlType } from "framer"
import { motion, useInView } from "framer-motion"

// ─── Design Tokens ───────────────────────────────────────────────────
const ACCENT = "#1ED43C"
const ACCENT_DIM = "rgba(30,212,60,0.10)"
const CARD_BG = "rgba(255,255,255,0.025)"
const CARD_BORDER = "rgba(255,255,255,0.06)"
const TEXT_PRIMARY = "#FFFFFF"
const TEXT_SECONDARY = "rgba(255,255,255,0.50)"
const TEXT_TERTIARY = "rgba(255,255,255,0.30)"
const RADIUS = 24

// ─── Props Interface ─────────────────────────────────────────────────
interface AboutProcessProps {
    accentColor: string
    badge: string
    sectionTitle: string
    step1Title: string
    step1Text: string
    step2Title: string
    step2Text: string
    step3Title: string
    step3Text: string
}

// ─── Main Component ──────────────────────────────────────────────────
function AboutProcess(props: AboutProcessProps) {
    const {
        accentColor = ACCENT,
        badge = "Náš přístup",
        sectionTitle = "Jak pracujeme",
        step1Title = "Audit &\u00A0analýza",
        step1Text = "Projdeme vaše současné kanály, data a\u00A0cíle. Řekneme vám, kde vidíme největší potenciál\u00A0— zdarma a\u00A0bez\u00A0závazků.",
        step2Title = "Strategie &\u00A0nasazení",
        step2Text = "Postavíme plán na míru a\u00A0spustíme první kampaně. Vše měříme od\u00A0prvního dne\u00A0— žádné čekání na\u00A0\u201Evýsledky za\u00A03\u00A0měsíce\u201C.",
        step3Title = "Optimalizace &\u00A0škálování",
        step3Text = "Průběžně ladíme, škálujeme co funguje, zastavujeme co\u00A0ne. Transparentní reporting každý týden.",
    } = props

    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: "-80px" })

    const steps = [
        { num: "01", title: step1Title, text: step1Text },
        { num: "02", title: step2Title, text: step2Text },
        { num: "03", title: step3Title, text: step3Text },
    ]

    return (
        <section
            ref={ref}
            className="aboutprocess-root"
            style={{
                width: "100%",
                maxWidth: 1120,
                margin: "0 auto",
                padding: "0 20px 80px",
                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                color: TEXT_PRIMARY,
                boxSizing: "border-box",
            }}
        >
            {/* ── Section Header ── */}
            <div style={{ marginBottom: 48 }}>
                <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    style={{
                        display: "inline-flex", alignItems: "center", gap: 8,
                        padding: "8px 18px", borderRadius: 100,
                        background: ACCENT_DIM, border: "1px solid rgba(30,212,60,0.15)",
                        marginBottom: 20,
                    }}
                >
                    <span style={{ fontSize: 13, lineHeight: 1 }}>⚡</span>
                    <span style={{
                        fontSize: 11, fontWeight: 700, color: accentColor,
                        letterSpacing: "0.12em", textTransform: "uppercase" as const,
                    }}>
                        {badge}
                    </span>
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0, y: 24 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    style={{
                        fontSize: "clamp(28px, 4vw, 48px)",
                        fontWeight: 800,
                        lineHeight: 1.1,
                        margin: 0,
                        letterSpacing: "-0.03em",
                    }}
                >
                    {sectionTitle}
                </motion.h2>
            </div>

            {/* ── Steps Grid ── */}
            <div
                className="aboutprocess-grid"
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: 20,
                    position: "relative",
                }}
            >
                {/* ── Connecting Line ── */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={inView ? { scaleX: 1 } : {}}
                    transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }}
                    className="aboutprocess-line"
                    style={{
                        position: "absolute",
                        top: 48,
                        left: "10%",
                        right: "10%",
                        height: 1,
                        background: `linear-gradient(90deg, transparent, ${accentColor}33, ${accentColor}33, transparent)`,
                        transformOrigin: "left",
                        zIndex: 0,
                        pointerEvents: "none",
                    }}
                />

                {steps.map((step, i) => (
                    <motion.div
                        key={step.num}
                        initial={{ opacity: 0, y: 40 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{
                            duration: 0.6,
                            delay: 0.25 + i * 0.2,
                            type: "spring",
                            stiffness: 120,
                            damping: 18,
                        }}
                        style={{
                            background: CARD_BG,
                            border: `1px solid ${CARD_BORDER}`,
                            borderRadius: RADIUS,
                            padding: "clamp(28px, 3vw, 40px)",
                            display: "flex",
                            flexDirection: "column",
                            gap: 20,
                            position: "relative",
                            zIndex: 1,
                            overflow: "hidden",
                        }}
                    >
                        {/* Step Number */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={inView ? { opacity: 1, scale: 1 } : {}}
                            transition={{ delay: 0.5 + i * 0.2, type: "spring", stiffness: 200 }}
                            style={{
                                width: 56,
                                height: 56,
                                borderRadius: 16,
                                background: ACCENT_DIM,
                                border: "1px solid rgba(30,212,60,0.12)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            <span style={{
                                fontSize: 20,
                                fontWeight: 800,
                                color: accentColor,
                                fontFeatureSettings: "'tnum'",
                                letterSpacing: "-0.02em",
                            }}>
                                {step.num}
                            </span>
                        </motion.div>

                        {/* Title */}
                        <h3 style={{
                            fontSize: "clamp(18px, 2vw, 22px)",
                            fontWeight: 700,
                            lineHeight: 1.3,
                            margin: 0,
                            letterSpacing: "-0.01em",
                        }}>
                            {step.title}
                        </h3>

                        {/* Text */}
                        <p style={{
                            fontSize: "clamp(13px, 1.3vw, 15px)",
                            color: TEXT_SECONDARY,
                            lineHeight: 1.65,
                            margin: 0,
                        }}>
                            {step.text}
                        </p>

                        {/* Corner Accent */}
                        <div style={{
                            position: "absolute", bottom: -30, right: -30,
                            width: 100, height: 100, borderRadius: "50%",
                            background: `radial-gradient(circle, rgba(30,212,60,0.04) 0%, transparent 70%)`,
                            pointerEvents: "none",
                        }} />
                    </motion.div>
                ))}
            </div>

            <style>{`
                /* ── Tablet (810–1199px) ── */
                @media (max-width: 1199px) and (min-width: 810px) {
                    .aboutprocess-root {
                        padding: 0 40px 60px !important;
                    }
                }
                /* ── Phone (≤809px) ── */
                @media (max-width: 809px) {
                    .aboutprocess-root {
                        padding: 0 16px 48px !important;
                    }
                    .aboutprocess-grid {
                        grid-template-columns: 1fr !important;
                    }
                    .aboutprocess-line {
                        display: none !important;
                    }
                }
            `}</style>
        </section>
    )
}

// ─── Framer Property Controls ────────────────────────────────────────
addPropertyControls(AboutProcess, {
    accentColor: {
        type: ControlType.Color,
        title: "Accent Color",
        defaultValue: ACCENT,
    },
    badge: {
        type: ControlType.String,
        title: "Štítek",
        defaultValue: "Náš přístup",
    },
    sectionTitle: {
        type: ControlType.String,
        title: "Nadpis sekce",
        defaultValue: "Jak pracujeme",
    },

    // ── Krok 1 ──
    step1Title: {
        type: ControlType.String,
        title: "Krok 1 · Nadpis",
        defaultValue: "Audit &\u00A0analýza",
    },
    step1Text: {
        type: ControlType.String,
        title: "Krok 1 · Text",
        defaultValue: "Projdeme vaše současné kanály, data a\u00A0cíle. Řekneme vám, kde vidíme největší potenciál\u00A0— zdarma a\u00A0bez\u00A0závazků.",
    },

    // ── Krok 2 ──
    step2Title: {
        type: ControlType.String,
        title: "Krok 2 · Nadpis",
        defaultValue: "Strategie &\u00A0nasazení",
    },
    step2Text: {
        type: ControlType.String,
        title: "Krok 2 · Text",
        defaultValue: "Postavíme plán na míru a\u00A0spustíme první kampaně. Vše měříme od\u00A0prvního dne\u00A0— žádné čekání na\u00A0\u201Evýsledky za\u00A03\u00A0měsíce\u201C.",
    },

    // ── Krok 3 ──
    step3Title: {
        type: ControlType.String,
        title: "Krok 3 · Nadpis",
        defaultValue: "Optimalizace &\u00A0škálování",
    },
    step3Text: {
        type: ControlType.String,
        title: "Krok 3 · Text",
        defaultValue: "Průběžně ladíme, škálujeme co funguje, zastavujeme co\u00A0ne. Transparentní reporting každý týden.",
    },
})

export default AboutProcess
