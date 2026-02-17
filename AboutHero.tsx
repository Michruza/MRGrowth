// MR Growth — Sekce „O nás" Hero
// Framer Code Component — paste into Code Assets
// Veškerý text v češtině, upravitelný přes Property Controls

import React, { useRef } from "react"
import { addPropertyControls, ControlType } from "framer"
import { motion, useInView } from "framer-motion"

// ─── Design Tokens ───────────────────────────────────────────────────
const ACCENT = "#1ED43C"
const ACCENT_DIM = "rgba(30,212,60,0.10)"
const TEXT_PRIMARY = "#FFFFFF"
const TEXT_SECONDARY = "rgba(255,255,255,0.50)"

// ─── Props Interface ─────────────────────────────────────────────────
interface AboutHeroProps {
    accentColor: string
    badge: string
    titlePart1: string
    titleAccent: string
    description: string
}

// ─── Main Component ──────────────────────────────────────────────────
function AboutHero(props: AboutHeroProps) {
    const {
        accentColor = ACCENT,
        badge = "O nás",
        titlePart1 = "Co nás žene k",
        titleAccent = "výsledkům",
        description = "Jsme tým specialistů na výkonnostní marketing, akvizici uživatelů a\u00A0webový vývoj. Nehoníme trendy\u00A0— stavíme systémy, které přinášejí měřitelnou návratnost. Každé rozhodnutí opíráme o\u00A0data, ne\u00A0o\u00A0dojmy.",
    } = props

    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: "-60px" })

    return (
        <section
            ref={ref}
            className="abouthero-root"
            style={{
                width: "100%",
                maxWidth: 1120,
                margin: "0 auto",
                padding: "100px 20px 80px",
                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                color: TEXT_PRIMARY,
                boxSizing: "border-box",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* ── Background Glow ── */}
            <div style={{
                position: "absolute", top: -120, left: "50%", transform: "translateX(-50%)",
                width: 600, height: 400, borderRadius: "50%",
                background: `radial-gradient(circle, rgba(30,212,60,0.06) 0%, transparent 70%)`,
                pointerEvents: "none", zIndex: 0,
            }} />

            <div style={{
                position: "relative", zIndex: 1,
                display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 0,
            }}>
                {/* ── Badge ── */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    style={{
                        display: "inline-flex", alignItems: "center", gap: 8,
                        padding: "8px 18px", borderRadius: 100,
                        background: ACCENT_DIM, border: "1px solid rgba(30,212,60,0.15)",
                        marginBottom: 32,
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

                {/* ── Layout: Title left, Text right ── */}
                <div className="abouthero-layout" style={{
                    display: "flex", gap: "clamp(40px, 6vw, 80px)",
                    alignItems: "flex-start", width: "100%",
                }}>
                    {/* Title */}
                    <motion.h1
                        initial={{ opacity: 0, y: 40 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        style={{
                            fontSize: "clamp(36px, 5.5vw, 72px)",
                            fontWeight: 800,
                            lineHeight: 1.08,
                            letterSpacing: "-0.03em",
                            margin: 0,
                            flex: "1 1 55%",
                            minWidth: 0,
                        }}
                    >
                        {titlePart1}{" "}
                        <span style={{ color: accentColor }}>{titleAccent}</span>
                    </motion.h1>

                    {/* Description */}
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.45 }}
                        style={{
                            fontSize: "clamp(15px, 1.5vw, 18px)",
                            color: TEXT_SECONDARY,
                            lineHeight: 1.7,
                            margin: 0,
                            flex: "1 1 40%",
                            maxWidth: 480,
                            paddingTop: "clamp(4px, 1vw, 16px)",
                        }}
                    >
                        {description}
                    </motion.p>
                </div>

                {/* ── Decorative Line ── */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    animate={inView ? { scaleX: 1 } : {}}
                    transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
                    style={{
                        width: "100%", height: 1, marginTop: 56,
                        background: `linear-gradient(90deg, ${accentColor}44, rgba(255,255,255,0.06), transparent)`,
                        transformOrigin: "left",
                    }}
                />
            </div>

            <style>{`
                /* ── Tablet (810–1199px) ── */
                @media (max-width: 1199px) and (min-width: 810px) {
                    .abouthero-root {
                        padding: 80px 40px 60px !important;
                    }
                }
                /* ── Phone (≤809px) ── */
                @media (max-width: 809px) {
                    .abouthero-root {
                        padding: 64px 16px 48px !important;
                    }
                    .abouthero-layout {
                        flex-direction: column !important;
                        gap: 24px !important;
                    }
                }
            `}</style>
        </section>
    )
}

// ─── Framer Property Controls ────────────────────────────────────────
addPropertyControls(AboutHero, {
    accentColor: {
        type: ControlType.Color,
        title: "Accent Color",
        defaultValue: ACCENT,
    },
    badge: {
        type: ControlType.String,
        title: "Štítek",
        defaultValue: "O nás",
    },
    titlePart1: {
        type: ControlType.String,
        title: "Nadpis · hlavní",
        defaultValue: "Co nás žene k",
    },
    titleAccent: {
        type: ControlType.String,
        title: "Nadpis · accent slovo",
        defaultValue: "výsledkům",
    },
    description: {
        type: ControlType.String,
        title: "Popis",
        defaultValue: "Jsme tým specialistů na výkonnostní marketing, akvizici uživatelů a\u00A0webový vývoj. Nehoníme trendy\u00A0— stavíme systémy, které přinášejí měřitelnou návratnost. Každé rozhodnutí opíráme o\u00A0data, ne\u00A0o\u00A0dojmy.",
    },
})

export default AboutHero
