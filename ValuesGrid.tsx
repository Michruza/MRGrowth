// MR Growth — Sekce Naše hodnoty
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
const CARD_BORDER_HOVER = "rgba(30,212,60,0.18)"
const CARD_BG_HOVER = "rgba(255,255,255,0.04)"
const TEXT_PRIMARY = "#FFFFFF"
const TEXT_SECONDARY = "rgba(255,255,255,0.50)"
const TEXT_TERTIARY = "rgba(255,255,255,0.30)"
const RADIUS = 24

// ─── SVG Icons ───────────────────────────────────────────────────────
function IconChart({ color }: { color: string }) {
    return (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 3v18h18" />
            <path d="M7 16l4-6 4 4 5-8" />
        </svg>
    )
}

function IconHandshake({ color }: { color: string }) {
    return (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.5 12.5L16 17l-2-2" />
            <path d="M3.5 12.5L8 17l1-1" />
            <path d="M2 8.5l5-4 3.5 2L14 4l3.5 2.5 4.5-2" />
            <path d="M8 17l-1.5 1.5a1.5 1.5 0 0 0 2.12 2.12L10 19.5" />
            <path d="M14.5 17l1.5 1.5a1.5 1.5 0 0 1-2.12 2.12" />
        </svg>
    )
}

function IconLayers({ color }: { color: string }) {
    return (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5z" />
            <path d="M2 17l10 5 10-5" />
            <path d="M2 12l10 5 10-5" />
        </svg>
    )
}

const ICONS = [IconChart, IconHandshake, IconLayers]

// ─── Props Interface ─────────────────────────────────────────────────
interface ValuesGridProps {
    accentColor: string
    val1Title: string
    val1Text: string
    val2Title: string
    val2Text: string
    val3Title: string
    val3Text: string
}

// ─── Main Component ──────────────────────────────────────────────────
function ValuesGrid(props: ValuesGridProps) {
    const {
        accentColor = ACCENT,
        val1Title = "Data nad dojmy",
        val1Text = "Každou kampaň řídíme podle reálných čísel. U\u00A0nás neexistuje \u201Emyslíme si\u201C\u00A0— jen \u201Edata ukazují\u201C.",
        val2Title = "Partnerství, ne\u00A0dodávka",
        val2Text = "Nebereme se jako externí agentura. Fungujeme jako součást vašeho týmu\u00A0— se\u00A0stejným cílem i\u00A0odpovědností za\u00A0výsledek.",
        val3Title = "Vše pod jednou střechou",
        val3Text = "Od PPC kampaní přes grafiku reklam až po\u00A0vývoj webů. Žádné přehazování mezi dodavateli, žádné ztráty v\u00A0komunikaci.",
    } = props

    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: "-80px" })

    const cards = [
        { title: val1Title, text: val1Text },
        { title: val2Title, text: val2Text },
        { title: val3Title, text: val3Text },
    ]

    return (
        <section
            ref={ref}
            className="valuesgrid-root"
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
            <div
                className="valuesgrid-grid"
                style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: 20,
                }}
            >
                {cards.map((card, i) => {
                    const Icon = ICONS[i]
                    return (
                        <motion.div
                            key={card.title}
                            initial={{ opacity: 0, y: 40 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{
                                duration: 0.6,
                                delay: 0.15 + i * 0.15,
                                type: "spring",
                                stiffness: 120,
                                damping: 18,
                            }}
                            whileHover={{
                                y: -6,
                                borderColor: CARD_BORDER_HOVER,
                                backgroundColor: CARD_BG_HOVER,
                                transition: { duration: 0.25 },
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
                                overflow: "hidden",
                                cursor: "default",
                            }}
                        >
                            {/* Icon */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.6 }}
                                animate={inView ? { opacity: 1, scale: 1 } : {}}
                                transition={{ delay: 0.35 + i * 0.15, type: "spring", stiffness: 200 }}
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
                                <Icon color={accentColor} />
                            </motion.div>

                            {/* Title */}
                            <h3 style={{
                                fontSize: "clamp(18px, 2vw, 22px)",
                                fontWeight: 700,
                                lineHeight: 1.3,
                                margin: 0,
                                letterSpacing: "-0.01em",
                            }}>
                                {card.title}
                            </h3>

                            {/* Text */}
                            <p style={{
                                fontSize: "clamp(13px, 1.3vw, 15px)",
                                color: TEXT_SECONDARY,
                                lineHeight: 1.65,
                                margin: 0,
                            }}>
                                {card.text}
                            </p>

                            {/* Corner Glow */}
                            <div style={{
                                position: "absolute", top: -40, right: -40,
                                width: 120, height: 120, borderRadius: "50%",
                                background: `radial-gradient(circle, rgba(30,212,60,0.04) 0%, transparent 70%)`,
                                pointerEvents: "none",
                            }} />
                        </motion.div>
                    )
                })}
            </div>

            <style>{`
                /* ── Tablet (810–1199px) ── */
                @media (max-width: 1199px) and (min-width: 810px) {
                    .valuesgrid-root {
                        padding: 0 40px 60px !important;
                    }
                }
                /* ── Phone (≤809px) ── */
                @media (max-width: 809px) {
                    .valuesgrid-root {
                        padding: 0 16px 48px !important;
                    }
                    .valuesgrid-grid {
                        grid-template-columns: 1fr !important;
                    }
                }
            `}</style>
        </section>
    )
}

// ─── Framer Property Controls ────────────────────────────────────────
addPropertyControls(ValuesGrid, {
    accentColor: {
        type: ControlType.Color,
        title: "Accent Color",
        defaultValue: ACCENT,
    },

    // ── Hodnota 1 ──
    val1Title: {
        type: ControlType.String,
        title: "Hodnota 1 · Nadpis",
        defaultValue: "Data nad dojmy",
    },
    val1Text: {
        type: ControlType.String,
        title: "Hodnota 1 · Text",
        defaultValue: "Každou kampaň řídíme podle reálných čísel. U\u00A0nás neexistuje \u201Emyslíme si\u201C\u00A0— jen \u201Edata ukazují\u201C.",
    },

    // ── Hodnota 2 ──
    val2Title: {
        type: ControlType.String,
        title: "Hodnota 2 · Nadpis",
        defaultValue: "Partnerství, ne\u00A0dodávka",
    },
    val2Text: {
        type: ControlType.String,
        title: "Hodnota 2 · Text",
        defaultValue: "Nebereme se jako externí agentura. Fungujeme jako součást vašeho týmu\u00A0— se\u00A0stejným cílem i\u00A0odpovědností za\u00A0výsledek.",
    },

    // ── Hodnota 3 ──
    val3Title: {
        type: ControlType.String,
        title: "Hodnota 3 · Nadpis",
        defaultValue: "Vše pod jednou střechou",
    },
    val3Text: {
        type: ControlType.String,
        title: "Hodnota 3 · Text",
        defaultValue: "Od PPC kampaní přes grafiku reklam až po\u00A0vývoj webů. Žádné přehazování mezi dodavateli, žádné ztráty v\u00A0komunikaci.",
    },
})

export default ValuesGrid
