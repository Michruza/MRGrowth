// MR Growth — Sekce „Zakladatel"
// Framer Code Component — paste into Code Assets
// Veškerý text v češtině, upravitelný přes Property Controls

import React, { useRef, useEffect, useState } from "react"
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

// ─── Animated Counter ────────────────────────────────────────────────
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

// ─── Props Interface ─────────────────────────────────────────────────
interface FounderSpotlightProps {
    accentColor: string
    badge: string
    name: string
    bio: string
    initials: string
    // Stats
    stat1Value: number
    stat1Suffix: string
    stat1Label: string
    stat2Value: number
    stat2Suffix: string
    stat2Label: string
    stat3Value: number
    stat3Suffix: string
    stat3Label: string
    stat4Value: number
    stat4Suffix: string
    stat4Label: string
}

// ─── Main Component ──────────────────────────────────────────────────
function FounderSpotlight(props: FounderSpotlightProps) {
    const {
        accentColor = ACCENT,
        badge = "Zakladatel",
        name = "Michal R.",
        bio = "MRGrowth jsem založil s\u00A0jedním cílem\u00A0— přinést do\u00A0českého marketingu přístup založený na\u00A0datech a\u00A0reálné návratnosti, ne\u00A0na\u00A0domněnkách. Začínal jsem správou kampaní pro globální herní studia, kde jsem měsíčně optimalizoval rozpočty v\u00A0řádu milionů korun napříč desítkami trhů. Dnes stejnou preciznost a\u00A0systém přináším firmám, které chtějí růst efektivně.",
        initials = "MR",
        stat1Value = 3,
        stat1Suffix = " mil. Kč+",
        stat1Label = "Měsíční rozpočet",
        stat2Value = 41,
        stat2Suffix = "+",
        stat2Label = "Aktivních trhů",
        stat3Value = 340,
        stat3Suffix = "\u00A0%",
        stat3Label = "Průměrný tROAS",
        stat4Value = 20,
        stat4Suffix = "+",
        stat4Label = "Vyvinutých webů",
    } = props

    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: "-80px" })

    const stat1 = useCounter(stat1Value, 1800, inView, 400)
    const stat2 = useCounter(stat2Value, 1600, inView, 600)
    const stat3 = useCounter(stat3Value, 2000, inView, 800)
    const stat4 = useCounter(stat4Value, 1400, inView, 1000)
    const statValues = [stat1, stat2, stat3, stat4]
    const statSuffixes = [stat1Suffix, stat2Suffix, stat3Suffix, stat4Suffix]
    const statLabels = [stat1Label, stat2Label, stat3Label, stat4Label]

    return (
        <section
            ref={ref}
            className="founder-root"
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
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1 }}
                style={{
                    background: CARD_BG,
                    border: `1px solid ${CARD_BORDER}`,
                    borderRadius: RADIUS,
                    padding: "clamp(32px, 4vw, 56px)",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                {/* ── Top: Avatar + Bio ── */}
                <div className="founder-layout" style={{
                    display: "flex",
                    gap: "clamp(32px, 4vw, 56px)",
                    alignItems: "flex-start",
                    marginBottom: 40,
                }}>
                    {/* Avatar */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.7 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: 0.3, type: "spring", stiffness: 160, damping: 18 }}
                        style={{
                            flexShrink: 0,
                            width: 120,
                            height: 120,
                            borderRadius: "50%",
                            background: `linear-gradient(135deg, ${ACCENT_DIM}, rgba(255,255,255,0.03))`,
                            border: `2px solid rgba(30,212,60,0.2)`,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            position: "relative",
                        }}
                    >
                        <span style={{
                            fontSize: 36,
                            fontWeight: 800,
                            color: accentColor,
                            letterSpacing: "-0.02em",
                        }}>
                            {initials}
                        </span>
                        {/* Glow ring */}
                        <div style={{
                            position: "absolute", inset: -8,
                            borderRadius: "50%",
                            border: `1px solid rgba(30,212,60,0.08)`,
                            pointerEvents: "none",
                        }} />
                    </motion.div>

                    {/* Bio Content */}
                    <div style={{ flex: 1, minWidth: 0 }}>
                        {/* Badge */}
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.2, duration: 0.5 }}
                            style={{
                                display: "inline-flex", alignItems: "center", gap: 8,
                                padding: "6px 14px", borderRadius: 100,
                                background: ACCENT_DIM, border: "1px solid rgba(30,212,60,0.15)",
                                marginBottom: 16,
                            }}
                        >
                            <span style={{ fontSize: 12, lineHeight: 1 }}>⚡</span>
                            <span style={{
                                fontSize: 11, fontWeight: 700, color: accentColor,
                                letterSpacing: "0.1em", textTransform: "uppercase" as const,
                            }}>
                                {badge}
                            </span>
                        </motion.div>

                        {/* Name */}
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.35, duration: 0.6 }}
                            style={{
                                fontSize: "clamp(26px, 3.5vw, 40px)",
                                fontWeight: 800,
                                lineHeight: 1.15,
                                margin: 0,
                                marginBottom: 16,
                                letterSpacing: "-0.02em",
                            }}
                        >
                            {name}
                        </motion.h2>

                        {/* Bio */}
                        <motion.p
                            initial={{ opacity: 0, y: 14 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.5, duration: 0.6 }}
                            style={{
                                fontSize: "clamp(14px, 1.4vw, 16px)",
                                color: TEXT_SECONDARY,
                                lineHeight: 1.7,
                                margin: 0,
                                maxWidth: 600,
                            }}
                        >
                            {bio}
                        </motion.p>
                    </div>
                </div>

                {/* ── Stats Strip ── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.7, duration: 0.6 }}
                    className="founder-stats"
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4, 1fr)",
                        gap: 16,
                        borderTop: `1px solid ${CARD_BORDER}`,
                        paddingTop: 32,
                    }}
                >
                    {statValues.map((val, i) => (
                        <div key={statLabels[i]} style={{ textAlign: "center" }}>
                            <div style={{
                                fontSize: "clamp(24px, 3vw, 36px)",
                                fontWeight: 800,
                                fontFeatureSettings: "'tnum'",
                                color: accentColor,
                                lineHeight: 1.2,
                                letterSpacing: "-0.02em",
                            }}>
                                {val}{statSuffixes[i]}
                            </div>
                            <div style={{
                                fontSize: 11,
                                fontWeight: 500,
                                color: TEXT_TERTIARY,
                                textTransform: "uppercase" as const,
                                letterSpacing: "0.08em",
                                marginTop: 6,
                            }}>
                                {statLabels[i]}
                            </div>
                        </div>
                    ))}
                </motion.div>

                {/* ── Decorative Glow ── */}
                <div style={{
                    position: "absolute", top: -80, right: -80,
                    width: 240, height: 240, borderRadius: "50%",
                    background: `radial-gradient(circle, rgba(30,212,60,0.05) 0%, transparent 70%)`,
                    pointerEvents: "none",
                }} />
                <div style={{
                    position: "absolute", bottom: -60, left: -60,
                    width: 180, height: 180, borderRadius: "50%",
                    background: `radial-gradient(circle, rgba(30,212,60,0.03) 0%, transparent 70%)`,
                    pointerEvents: "none",
                }} />
            </motion.div>

            <style>{`
                /* ── Tablet (810–1199px) ── */
                @media (max-width: 1199px) and (min-width: 810px) {
                    .founder-root {
                        padding: 0 40px 60px !important;
                    }
                }
                /* ── Phone (≤809px) ── */
                @media (max-width: 809px) {
                    .founder-root {
                        padding: 0 16px 48px !important;
                    }
                    .founder-layout {
                        flex-direction: column !important;
                        align-items: center !important;
                        text-align: center !important;
                    }
                    .founder-stats {
                        grid-template-columns: repeat(2, 1fr) !important;
                    }
                }
            `}</style>
        </section>
    )
}

// ─── Framer Property Controls ────────────────────────────────────────
addPropertyControls(FounderSpotlight, {
    accentColor: {
        type: ControlType.Color,
        title: "Accent Color",
        defaultValue: ACCENT,
    },
    badge: {
        type: ControlType.String,
        title: "Štítek",
        defaultValue: "Zakladatel",
    },
    name: {
        type: ControlType.String,
        title: "Jméno",
        defaultValue: "Michal R.",
    },
    initials: {
        type: ControlType.String,
        title: "Iniciály",
        defaultValue: "MR",
    },
    bio: {
        type: ControlType.String,
        title: "Bio",
        defaultValue: "MRGrowth jsem založil s\u00A0jedním cílem\u00A0— přinést do\u00A0českého marketingu přístup založený na\u00A0datech a\u00A0reálné návratnosti, ne\u00A0na\u00A0domněnkách. Začínal jsem správou kampaní pro globální herní studia, kde jsem měsíčně optimalizoval rozpočty v\u00A0řádu milionů korun napříč desítkami trhů. Dnes stejnou preciznost a\u00A0systém přináším firmám, které chtějí růst efektivně.",
    },

    // ── Stat 1 ──
    stat1Value: {
        type: ControlType.Number,
        title: "Stat 1 · Číslo",
        defaultValue: 3,
    },
    stat1Suffix: {
        type: ControlType.String,
        title: "Stat 1 · Suffix",
        defaultValue: " mil. Kč+",
    },
    stat1Label: {
        type: ControlType.String,
        title: "Stat 1 · Label",
        defaultValue: "Měsíční rozpočet",
    },

    // ── Stat 2 ──
    stat2Value: {
        type: ControlType.Number,
        title: "Stat 2 · Číslo",
        defaultValue: 41,
    },
    stat2Suffix: {
        type: ControlType.String,
        title: "Stat 2 · Suffix",
        defaultValue: "+",
    },
    stat2Label: {
        type: ControlType.String,
        title: "Stat 2 · Label",
        defaultValue: "Aktivních trhů",
    },

    // ── Stat 3 ──
    stat3Value: {
        type: ControlType.Number,
        title: "Stat 3 · Číslo",
        defaultValue: 340,
    },
    stat3Suffix: {
        type: ControlType.String,
        title: "Stat 3 · Suffix",
        defaultValue: "\u00A0%",
    },
    stat3Label: {
        type: ControlType.String,
        title: "Stat 3 · Label",
        defaultValue: "Průměrný tROAS",
    },

    // ── Stat 4 ──
    stat4Value: {
        type: ControlType.Number,
        title: "Stat 4 · Číslo",
        defaultValue: 20,
    },
    stat4Suffix: {
        type: ControlType.String,
        title: "Stat 4 · Suffix",
        defaultValue: "+",
    },
    stat4Label: {
        type: ControlType.String,
        title: "Stat 4 · Label",
        defaultValue: "Vyvinutých webů",
    },
})

export default FounderSpotlight
