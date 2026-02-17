// MR Growth — "Impact Bento" / Výsledky
// Framer Code Component — paste into Code Assets
// Veškerý text je v češtině, upravitelný přes Property Controls

import React, { useEffect, useState, useRef } from "react"
import { addPropertyControls, ControlType } from "framer"
import { motion, useInView } from "framer-motion"

// ─── Design Tokens (Mailman template) ────────────────────────────────
const ACCENT = "#1ED43C"
const ACCENT_DIM = "rgba(30,212,60,0.08)"
const ACCENT_GLOW = "rgba(30,212,60,0.25)"
const GLASS_BG = "rgba(22,22,22,0.65)"
const GLASS_BORDER = "rgba(255,255,255,0.07)"
const GLASS_SHINE = "rgba(255,255,255,0.03)"
const TEXT_PRIMARY = "#FFFFFF"
const TEXT_SECONDARY = "rgba(255,255,255,0.50)"
const TEXT_TERTIARY = "rgba(255,255,255,0.28)"
const RADIUS = 24

// ─── Animated counter hook ───────────────────────────────────────────
function useCounter(end: number, duration: number, inView: boolean, delay = 0) {
    const [value, setValue] = useState(0)
    useEffect(() => {
        if (!inView) return
        const timeout = setTimeout(() => {
            let current = 0
            const step = end / (duration / 16)
            const id = setInterval(() => {
                current += step
                if (current >= end) {
                    current = end
                    clearInterval(id)
                }
                setValue(Math.round(current))
            }, 16)
            return () => clearInterval(id)
        }, delay)
        return () => clearTimeout(timeout)
    }, [inView, end, duration, delay])
    return value
}

// ─── Decorative Icons per card ───────────────────────────────────────
// 1) Wallet / Bank
function IconWallet({ color }: { color: string }) {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <rect x="2" y="6" width="20" height="14" rx="3" stroke={color} strokeWidth="1.5" opacity="0.6" />
            <path d="M2 10h20" stroke={color} strokeWidth="1.3" opacity="0.3" />
            <rect x="15" y="13" width="4" height="3" rx="1" fill={color} opacity="0.5" />
            <path d="M6 6V5a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v1" stroke={color} strokeWidth="1.3" opacity="0.4" />
        </svg>
    )
}

// 2) Briefcase / Aktovka
function IconBriefcase({ color }: { color: string }) {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <rect x="2" y="7" width="20" height="14" rx="2" stroke={color} strokeWidth="1.5" opacity="0.6" />
            <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" stroke={color} strokeWidth="1.5" opacity="0.4" />
            <path d="M2 13h20" stroke={color} strokeWidth="1.3" opacity="0.3" />
            <rect x="10" y="11" width="4" height="4" rx="1" fill={color} opacity="0.45" />
        </svg>
    )
}

// 3) Globe / Zeměkoule
function IconGlobe({ color }: { color: string }) {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.5" opacity="0.6" />
            <ellipse cx="12" cy="12" rx="4" ry="9" stroke={color} strokeWidth="1.3" opacity="0.4" />
            <path d="M3 12h18" stroke={color} strokeWidth="1.3" opacity="0.3" />
            <path d="M4.5 7.5h15M4.5 16.5h15" stroke={color} strokeWidth="1" opacity="0.2" />
        </svg>
    )
}

// 4) Code / Monitor
function IconCode({ color }: { color: string }) {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <rect x="2" y="3" width="20" height="15" rx="2" stroke={color} strokeWidth="1.5" opacity="0.6" />
            <path d="M9 21h6M12 18v3" stroke={color} strokeWidth="1.3" opacity="0.3" />
            <path d="M8 9l-2.5 2.5L8 14" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
            <path d="M16 9l2.5 2.5L16 14" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.7" />
            <path d="M13 8l-2 7" stroke={color} strokeWidth="1.3" strokeLinecap="round" opacity="0.45" />
        </svg>
    )
}

const CARD_ICONS = [IconWallet, IconBriefcase, IconGlobe, IconCode]

// ─── Glass Card Sub-component ────────────────────────────────────────
function GlassCard({
    title,
    displayValue,
    subtitle,
    subtext,
    index,
    inView,
    accentColor,
    style,
}: {
    title: string
    displayValue: string
    subtitle?: string
    subtext: string
    index: number
    inView: boolean
    accentColor: string
    style?: React.CSSProperties
}) {
    const Icon = CARD_ICONS[index] || CARD_ICONS[0]

    return (
        <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.96 }}
            animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{ delay: 0.15 + index * 0.12, duration: 0.6, type: "spring", stiffness: 220, damping: 24 }}
            whileHover={{
                y: -4,
                borderColor: "rgba(30,212,60,0.18)",
                boxShadow: `0 8px 32px rgba(0,0,0,0.3), 0 0 20px ${ACCENT_DIM}`,
            }}
            style={{
                background: GLASS_BG,
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                border: `1px solid ${GLASS_BORDER}`,
                borderRadius: RADIUS,
                padding: "clamp(24px, 3vw, 36px)",
                position: "relative",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 16,
                cursor: "default",
                ...style,
            }}
        >
            {/* Glass shine overlay */}
            <div
                style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "50%",
                    background: `linear-gradient(180deg, ${GLASS_SHINE} 0%, transparent 100%)`,
                    pointerEvents: "none",
                    borderRadius: `${RADIUS}px ${RADIUS}px 0 0`,
                }}
            />

            {/* Header: label + icon */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <span
                    style={{
                        fontSize: 11,
                        fontWeight: 600,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase" as const,
                        color: "rgba(255,255,255,0.40)",
                    }}
                >
                    {title}
                </span>
                <Icon color={accentColor} />
            </div>

            {/* Value — accent green, non-breaking */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.4 + index * 0.12, type: "spring", stiffness: 200 }}
                style={{
                    fontSize: "clamp(36px, 5vw, 56px)",
                    fontWeight: 800,
                    lineHeight: 1,
                    letterSpacing: "-0.04em",
                    color: accentColor,
                    fontFeatureSettings: "'tnum'",
                    whiteSpace: "nowrap",
                }}
            >
                {displayValue}
            </motion.div>

            {/* Subtitle — optional bold white line */}
            {subtitle && (
                <p
                    style={{
                        fontSize: 15,
                        fontWeight: 600,
                        color: "rgba(255,255,255,0.85)",
                        lineHeight: 1.4,
                        margin: 0,
                    }}
                >
                    {subtitle}
                </p>
            )}

            {/* Subtext — muted description */}
            <p
                style={{
                    fontSize: 13,
                    color: "rgba(255,255,255,0.45)",
                    lineHeight: 1.55,
                    margin: 0,
                }}
            >
                {subtext}
            </p>

            {/* Corner glow */}
            <div
                style={{
                    position: "absolute",
                    bottom: -30,
                    right: -30,
                    width: 120,
                    height: 120,
                    borderRadius: "50%",
                    background: `radial-gradient(circle, ${ACCENT_DIM} 0%, transparent 70%)`,
                    pointerEvents: "none",
                }}
            />
        </motion.div>
    )
}

// ─── Marquee Sub-component ───────────────────────────────────────────
function ReviewMarquee({
    reviews,
    accentColor,
    inView,
}: {
    reviews: { name: string; text: string }[]
    accentColor: string
    inView: boolean
}) {
    // Double the reviews for seamless loop
    const items = [...reviews, ...reviews]

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.6 }}
            style={{
                marginTop: 32,
                overflow: "hidden",
                position: "relative",
                borderRadius: 16,
                padding: "20px 0",
            }}
        >
            {/* Fade edges */}
            <div style={{ position: "absolute", top: 0, left: 0, width: 80, height: "100%", background: "linear-gradient(90deg, #0F0F0F, transparent)", zIndex: 2, pointerEvents: "none" }} />
            <div style={{ position: "absolute", top: 0, right: 0, width: 80, height: "100%", background: "linear-gradient(270deg, #0F0F0F, transparent)", zIndex: 2, pointerEvents: "none" }} />

            <motion.div
                animate={{ x: ["0%", "-50%"] }}
                transition={{ duration: 30, ease: "linear", repeat: Infinity }}
                style={{ display: "flex", gap: 20, width: "max-content" }}
            >
                {items.map((review, i) => (
                    <div
                        key={i}
                        style={{
                            flexShrink: 0,
                            width: 340,
                            padding: "20px 24px",
                            borderRadius: 16,
                            background: GLASS_BG,
                            backdropFilter: "blur(16px)",
                            WebkitBackdropFilter: "blur(16px)",
                            border: `1px solid ${GLASS_BORDER}`,
                            display: "flex",
                            flexDirection: "column",
                            gap: 12,
                        }}
                    >
                        {/* Stars */}
                        <div style={{ display: "flex", gap: 3 }}>
                            {[...Array(5)].map((_, s) => (
                                <svg key={s} width="14" height="14" viewBox="0 0 14 14" fill={accentColor}>
                                    <path d="M7 0.5l1.76 3.57 3.94.57-2.85 2.78.67 3.93L7 9.42 3.48 11.35l.67-3.93L1.3 4.64l3.94-.57L7 0.5z" />
                                </svg>
                            ))}
                        </div>

                        {/* Review text */}
                        <p style={{ fontSize: 13, color: TEXT_SECONDARY, lineHeight: 1.6, margin: 0, fontStyle: "italic" }}>
                            "{review.text}"
                        </p>

                        {/* Reviewer name */}
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: "auto" }}>
                            <div
                                style={{
                                    width: 28,
                                    height: 28,
                                    borderRadius: "50%",
                                    background: `linear-gradient(135deg, ${accentColor}40, ${accentColor}15)`,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: 11,
                                    fontWeight: 700,
                                    color: accentColor,
                                }}
                            >
                                {review.name.charAt(0)}
                            </div>
                            <span style={{ fontSize: 12, fontWeight: 600, color: TEXT_TERTIARY }}>
                                {review.name}
                            </span>
                        </div>
                    </div>
                ))}
            </motion.div>
        </motion.div>
    )
}

// ─── Props Interface ─────────────────────────────────────────────────
interface ImpactBentoProps {
    accentColor: string
    // Card 1 — Spravovaný kapitál
    card1Title: string; card1Value: string; card1Subtitle: string; card1Subtext: string
    // Card 2 — Aktivní projekty
    card2Title: string; card2Value: string; card2Subtext: string
    // Card 3 — Mezinárodní zkušenosti
    card3Title: string; card3Value: string; card3Subtext: string
    // Card 4 — Realizované platformy
    card4Title: string; card4Value: string; card4Subtext: string
    // Testimonials
    review1Name: string; review1Text: string
    review2Name: string; review2Text: string
    review3Name: string; review3Text: string
}

// ─── Main Component ──────────────────────────────────────────────────
function ImpactBento(props: ImpactBentoProps) {
    const {
        accentColor = ACCENT,
        card1Title = "SPRAVOVANÝ MĚSÍČNÍ ROZPOČET",
        card1Value = "3\u00A0000\u00A0000+\u00A0Kč",
        card1Subtitle = "Investice, které měníme v zisk.",
        card1Subtext = "Každý měsíc efektivně spravujeme a optimalizujeme rozpočty v globálních i lokálních reklamních sítích.",
        card2Title = "AKTIVNÍ PROJEKTY",
        card2Value = "15+",
        card2Subtext = "Od lokálních služeb po globální herní studia.",
        card3Title = "MEZINÁRODNÍ ZKUŠENOSTI",
        card3Value = "41\u00A0zemí",
        card3Subtext = "Kampaně, které jsme úspěšně doručili na světové trhy.",
        card4Title = "REALIZOVANÉ PLATFORMY",
        card4Value = "20+\u00A0webů",
        card4Subtext = "Moderní, rychlé a konverzně optimalizované weby a aplikace.",
        review1Name = "Hodnocení klienta",
        review1Text = "Placeholder pro budoucí hodnocení. Soustředíme se na návratnost a udržitelný růst.",
        review2Name = "Hodnocení klienta",
        review2Text = "Placeholder pro budoucí hodnocení. Soustředíme se na návratnost a udržitelný růst.",
        review3Name = "Hodnocení klienta",
        review3Text = "Placeholder pro budoucí hodnocení. Soustředíme se na návratnost a udržitelný růst.",
    } = props

    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: "-60px" })

    const reviews = [
        { name: review1Name, text: review1Text },
        { name: review2Name, text: review2Text },
        { name: review3Name, text: review3Text },
    ]

    return (
        <section
            ref={ref}
            className="impact-root"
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
            {/* ── Bento Grid ──────────────────────────────────────── */}
            <div
                className="impact-grid"
                style={{
                    display: "grid",
                    gridTemplateColumns: "1.2fr 1fr",
                    gridTemplateRows: "1fr 1fr auto",
                    gap: 16,
                }}
            >
                {/* Card 1 — Spravovaný kapitál (spans 2 rows) */}
                <GlassCard
                    title={card1Title}
                    displayValue={card1Value}
                    subtitle={card1Subtitle}
                    subtext={card1Subtext}
                    index={0}
                    inView={inView}
                    accentColor={accentColor}
                    style={{ gridRow: "1 / 3" }}
                />

                {/* Card 2 — Aktivní projekty */}
                <GlassCard
                    title={card2Title}
                    displayValue={card2Value}
                    subtext={card2Subtext}
                    index={1}
                    inView={inView}
                    accentColor={accentColor}
                />

                {/* Card 3 — Mezinárodní zkušenosti */}
                <GlassCard
                    title={card3Title}
                    displayValue={card3Value}
                    subtext={card3Subtext}
                    index={2}
                    inView={inView}
                    accentColor={accentColor}
                />

                {/* Card 4 — Realizované platformy */}
                <GlassCard
                    title={card4Title}
                    displayValue={card4Value}
                    subtext={card4Subtext}
                    index={3}
                    inView={inView}
                    accentColor={accentColor}
                    style={{ gridColumn: "1 / -1" }}
                />
            </div>

            {/* ── Testimonial Marquee ─────────────────────────────── */}
            <ReviewMarquee reviews={reviews} accentColor={accentColor} inView={inView} />

            {/* ── Responsive: 3 Breakpoints ───────────────────────── */}
            <style>{`
                /* ── Tablet (810–1199px) ── */
                @media (max-width: 1199px) and (min-width: 810px) {
                    .impact-root {
                        padding: 60px 40px !important;
                    }
                    .impact-grid {
                        gap: 12px !important;
                    }
                }

                /* ── Phone (≤809px) ── */
                @media (max-width: 809px) {
                    .impact-root {
                        padding: 48px 16px !important;
                    }
                    .impact-grid {
                        grid-template-columns: 1fr !important;
                        grid-template-rows: auto !important;
                    }
                    .impact-grid > div:first-child {
                        grid-row: auto !important;
                    }
                    .impact-grid > div:last-child {
                        grid-column: auto !important;
                    }
                    /* All cards full width */
                    .impact-grid > div {
                        width: 100% !important;
                        max-width: 100% !important;
                    }
                    /* Shrink budget value to fit on 390px */
                    .impact-grid > div > div:nth-child(2) {
                        font-size: 28px !important;
                    }
                }
            `}</style>
        </section>
    )
}

// ─── Framer Property Controls ────────────────────────────────────────
addPropertyControls(ImpactBento, {
    accentColor: {
        type: ControlType.Color,
        title: "Accent Color",
        defaultValue: ACCENT,
    },

    // ── Card 1: Spravovaný kapitál ──
    card1Title: {
        type: ControlType.String,
        title: "Card 1 · Label",
        defaultValue: "SPRAVOVANÝ MĚSÍČNÍ ROZPOČET",
    },
    card1Value: {
        type: ControlType.String,
        title: "Card 1 · Číslo",
        defaultValue: "3\u00A0000\u00A0000+\u00A0Kč",
    },
    card1Subtitle: {
        type: ControlType.String,
        title: "Card 1 · Doplněk",
        defaultValue: "Investice, které měníme v zisk.",
    },
    card1Subtext: {
        type: ControlType.String,
        title: "Card 1 · Popis",
        defaultValue: "Každý měsíc efektivně spravujeme a optimalizujeme rozpočty v globálních i lokálních reklamních sítích.",
    },

    // ── Card 2: Aktivní projekty ──
    card2Title: {
        type: ControlType.String,
        title: "Card 2 · Label",
        defaultValue: "AKTIVNÍ PROJEKTY",
    },
    card2Value: {
        type: ControlType.String,
        title: "Card 2 · Číslo",
        defaultValue: "15+",
    },
    card2Subtext: {
        type: ControlType.String,
        title: "Card 2 · Popis",
        defaultValue: "Od lokálních služeb po globální herní studia.",
    },

    // ── Card 3: Mezinárodní zkušenosti ──
    card3Title: {
        type: ControlType.String,
        title: "Card 3 · Label",
        defaultValue: "MEZINÁRODNÍ ZKUŠENOSTI",
    },
    card3Value: {
        type: ControlType.String,
        title: "Card 3 · Číslo",
        defaultValue: "41\u00A0zemí",
    },
    card3Subtext: {
        type: ControlType.String,
        title: "Card 3 · Popis",
        defaultValue: "Kampaně, které jsme úspěšně doručili na světové trhy.",
    },

    // ── Card 4: Realizované platformy ──
    card4Title: {
        type: ControlType.String,
        title: "Card 4 · Label",
        defaultValue: "REALIZOVANÉ PLATFORMY",
    },
    card4Value: {
        type: ControlType.String,
        title: "Card 4 · Číslo",
        defaultValue: "20+\u00A0webů",
    },
    card4Subtext: {
        type: ControlType.String,
        title: "Card 4 · Popis",
        defaultValue: "Moderní, rychlé a konverzně optimalizované weby a aplikace.",
    },

    // ── Hodnocení ──
    review1Name: {
        type: ControlType.String,
        title: "Recenze 1 · Jméno",
        defaultValue: "Hodnocení klienta",
    },
    review1Text: {
        type: ControlType.String,
        title: "Recenze 1 · Text",
        defaultValue: "Placeholder pro budoucí hodnocení. Soustředíme se na návratnost a udržitelný růst.",
    },
    review2Name: {
        type: ControlType.String,
        title: "Recenze 2 · Jméno",
        defaultValue: "Hodnocení klienta",
    },
    review2Text: {
        type: ControlType.String,
        title: "Recenze 2 · Text",
        defaultValue: "Placeholder pro budoucí hodnocení. Soustředíme se na návratnost a udržitelný růst.",
    },
    review3Name: {
        type: ControlType.String,
        title: "Recenze 3 · Jméno",
        defaultValue: "Hodnocení klienta",
    },
    review3Text: {
        type: ControlType.String,
        title: "Recenze 3 · Text",
        defaultValue: "Placeholder pro budoucí hodnocení. Soustředíme se na návratnost a udržitelný růst.",
    },
})

export default ImpactBento
