// MR Growth — "GlowFAQ" Section
// Framer Code Component — paste into Code Assets
// All text exposed as Property Controls for Framer Localization

import React, { useState, useRef } from "react"
import { addPropertyControls, ControlType } from "framer"
import { motion, AnimatePresence, useInView } from "framer-motion"

// ─── Design Tokens (Mailman template) ────────────────────────────────
const ACCENT = "#1ED43C"
const ACCENT_DIM = "rgba(30,212,60,0.08)"
const ACCENT_GLOW = "rgba(30,212,60,0.18)"
const CARD_BG = "#161616"
const CARD_BG_ACTIVE = "#1A1A1A"
const CARD_BORDER = "rgba(255,255,255,0.06)"
const TEXT_PRIMARY = "#FFFFFF"
const TEXT_SECONDARY = "rgba(255,255,255,0.50)"
const TEXT_TERTIARY = "rgba(255,255,255,0.30)"
const RADIUS = 20

// ─── Plus/Minus Icon ─────────────────────────────────────────────────
function ToggleIcon({ open, accentColor }: { open: boolean; accentColor: string }) {
    return (
        <div
            style={{
                width: 28,
                height: 28,
                borderRadius: 8,
                background: open ? ACCENT_DIM : "rgba(255,255,255,0.04)",
                border: `1px solid ${open ? "rgba(30,212,60,0.2)" : CARD_BORDER}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                transition: "background 0.3s ease, border-color 0.3s ease",
            }}
        >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                {/* Horizontal bar (always visible) */}
                <motion.line
                    x1="2" y1="7" x2="12" y2="7"
                    stroke={open ? accentColor : TEXT_TERTIARY}
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    animate={{ stroke: open ? accentColor : TEXT_TERTIARY }}
                    transition={{ duration: 0.3 }}
                />
                {/* Vertical bar (collapses when open) */}
                <motion.line
                    x1="7" y1="2" x2="7" y2="12"
                    stroke={open ? accentColor : TEXT_TERTIARY}
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    animate={{
                        rotate: open ? 90 : 0,
                        opacity: open ? 0 : 1,
                    }}
                    transition={{ duration: 0.3 }}
                    style={{ originX: "50%", originY: "50%" }}
                />
            </svg>
        </div>
    )
}

// ─── Single FAQ Item ─────────────────────────────────────────────────
function FAQItem({
    question,
    answer,
    isOpen,
    onClick,
    index,
    accentColor,
    inView,
}: {
    question: string
    answer: string
    isOpen: boolean
    onClick: () => void
    index: number
    accentColor: string
    inView: boolean
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15 + index * 0.08, duration: 0.5 }}
            style={{
                borderRadius: RADIUS,
                background: isOpen ? CARD_BG_ACTIVE : CARD_BG,
                border: `1px solid ${isOpen ? ACCENT_GLOW : CARD_BORDER}`,
                overflow: "hidden",
                cursor: "pointer",
                position: "relative",
                transition: "border-color 0.4s ease, background 0.4s ease, box-shadow 0.4s ease",
                boxShadow: isOpen
                    ? `0 0 24px ${ACCENT_DIM}, 0 0 48px rgba(30,212,60,0.04)`
                    : "none",
            }}
            onClick={onClick}
        >
            {/* Question row */}
            <div
                style={{
                    padding: "20px 24px",
                    display: "flex",
                    alignItems: "center",
                    gap: 16,
                    justifyContent: "space-between",
                }}
            >
                <div style={{ display: "flex", alignItems: "center", gap: 14, flex: 1, minWidth: 0 }}>
                    {/* Number badge */}
                    <span
                        style={{
                            fontSize: 11,
                            fontWeight: 700,
                            color: isOpen ? accentColor : TEXT_TERTIARY,
                            fontFeatureSettings: "'tnum'",
                            letterSpacing: "0.06em",
                            flexShrink: 0,
                            transition: "color 0.3s ease",
                        }}
                    >
                        0{index + 1}
                    </span>
                    <span
                        style={{
                            fontSize: 15,
                            fontWeight: 600,
                            color: isOpen ? TEXT_PRIMARY : "rgba(255,255,255,0.75)",
                            lineHeight: 1.4,
                            transition: "color 0.3s ease",
                        }}
                    >
                        {question}
                    </span>
                </div>
                <ToggleIcon open={isOpen} accentColor={accentColor} />
            </div>

            {/* Answer (expandable) */}
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                        style={{ overflow: "hidden" }}
                    >
                        <div
                            style={{
                                padding: "0 24px 22px 52px",
                                fontSize: 14,
                                color: TEXT_SECONDARY,
                                lineHeight: 1.7,
                            }}
                        >
                            {answer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Subtle top-right glow when open */}
            {isOpen && (
                <div
                    style={{
                        position: "absolute",
                        top: -20,
                        right: -20,
                        width: 100,
                        height: 100,
                        borderRadius: "50%",
                        background: `radial-gradient(circle, ${ACCENT_DIM} 0%, transparent 70%)`,
                        pointerEvents: "none",
                    }}
                />
            )}
        </motion.div>
    )
}

// ─── Props Interface ─────────────────────────────────────────────────
interface GlowFAQProps {
    accentColor: string
    mainTitle: string
    titleHighlight: string
    subtitle: string
    q1: string; a1: string
    q2: string; a2: string
    q3: string; a3: string
    q4: string; a4: string
    q5: string; a5: string
    q6: string; a6: string
}

// ─── Main Component ──────────────────────────────────────────────────
function GlowFAQ(props: GlowFAQProps) {
    const {
        accentColor = ACCENT,
        mainTitle = "Scaling",
        titleHighlight = "FAQs",
        subtitle = "Everything you need to know about our data-driven approach to global growth.",
        q1 = "Do you only work with mobile games?",
        a1 = "Our DNA is in mobile gaming, but we successfully apply these same data-driven principles to high-end lead generation for B2C segments.",
        q2 = "How do you handle restrictions for 18+ apps and sensitive categories?",
        a2 = "We have a whitelist and proven procedures for 41 authorized countries. We strictly follow platform rules to ensure safe and sustainable growth.",
        q3 = "Can you optimize hybrid monetization?",
        a3 = "Yes. We work with models combining Ad Revenue and IAP (e.g., 70/30). Campaigns are set to tROAS based on ad_impression data for maximum profitability.",
        q4 = "What platforms do you use for scaling?",
        a4 = "We are platform-agnostic. We primarily build strategies on Google Ads and Meta, but we also use Apple Search Ads and other networks based on performance.",
        q5 = "How does your approach to B2C Lead Gen differ?",
        a5 = "We focus on ROI, not just volume. By tracking the entire funnel, we ensure you are scaling high-quality leads while cutting waste.",
        q6 = "Can I hire you just for Web Design or Development?",
        a6 = "Absolutely. We offer standalone web design, development, and ongoing management services optimized for performance and conversions.",
    } = props

    const [openIndex, setOpenIndex] = useState<number | null>(null)
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: "-60px" })

    const faqs = [
        { q: q1, a: a1 },
        { q: q2, a: a2 },
        { q: q3, a: a3 },
        { q: q4, a: a4 },
        { q: q5, a: a5 },
        { q: q6, a: a6 },
    ]

    const handleClick = (i: number) => {
        setOpenIndex(openIndex === i ? null : i)
    }

    return (
        <section
            ref={ref}
            className="glowfaq-root"
            style={{
                width: "100%",
                maxWidth: 1120,
                margin: "0 auto",
                padding: "100px 20px",
                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                color: TEXT_PRIMARY,
                boxSizing: "border-box",
                display: "grid",
                gridTemplateColumns: "1fr 1.4fr",
                gap: "clamp(40px, 6vw, 80px)",
                alignItems: "start",
            }}
        >
            {/* ── LEFT: Sticky Title ──────────────────────────────── */}
            <motion.div
                className="glowfaq-title"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
                style={{
                    position: "sticky",
                    top: 120,
                }}
            >
                <h2
                    style={{
                        fontSize: "clamp(36px, 4.5vw, 56px)",
                        fontWeight: 800,
                        lineHeight: 1.1,
                        margin: 0,
                        marginBottom: 20,
                        letterSpacing: "-0.03em",
                    }}
                >
                    {mainTitle}{" "}
                    <span
                        style={{
                            color: accentColor,
                            position: "relative",
                            display: "inline-block",
                        }}
                    >
                        {titleHighlight}
                        {/* Glow underline */}
                        <span
                            style={{
                                position: "absolute",
                                bottom: -4,
                                left: 0,
                                right: 0,
                                height: 3,
                                borderRadius: 2,
                                background: `linear-gradient(90deg, ${accentColor}, transparent)`,
                                opacity: 0.5,
                            }}
                        />
                    </span>
                </h2>
                <p
                    className="glowfaq-subtitle"
                    style={{
                        fontSize: 16,
                        color: TEXT_SECONDARY,
                        lineHeight: 1.65,
                        margin: 0,
                        maxWidth: 360,
                    }}
                >
                    {subtitle}
                </p>

                {/* Decorative badge */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
                    style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 8,
                        marginTop: 32,
                        padding: "8px 18px",
                        borderRadius: 100,
                        background: ACCENT_DIM,
                        border: `1px solid rgba(30,212,60,0.12)`,
                    }}
                >
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: accentColor }} />
                    <span style={{ fontSize: 12, fontWeight: 600, color: accentColor, letterSpacing: "0.08em" }}>
                        {faqs.length} ANSWERS
                    </span>
                </motion.div>
            </motion.div>

            {/* ── RIGHT: Accordion ────────────────────────────────── */}
            <div className="glowfaq-accordion" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {faqs.map((faq, i) => (
                    <FAQItem
                        key={i}
                        question={faq.q}
                        answer={faq.a}
                        isOpen={openIndex === i}
                        onClick={() => handleClick(i)}
                        index={i}
                        accentColor={accentColor}
                        inView={inView}
                    />
                ))}
            </div>

            {/* ── Responsive: 3 Breakpoints ───────────────────────── */}
            <style>{`
                /* ── Tablet (810–1199px) ── */
                @media (max-width: 1199px) and (min-width: 810px) {
                    .glowfaq-root {
                        padding: 80px 40px !important;
                        gap: 40px !important;
                    }
                    .glowfaq-root h2 {
                        font-size: clamp(30px, 4vw, 46px) !important;
                    }
                    .glowfaq-subtitle {
                        font-size: 14px !important;
                    }
                }

                /* ── Phone (≤809px) ── */
                @media (max-width: 809px) {
                    .glowfaq-root {
                        grid-template-columns: 1fr !important;
                        padding: 60px 16px !important;
                        gap: 32px !important;
                    }
                    .glowfaq-title {
                        position: static !important;
                        text-align: center;
                    }
                    .glowfaq-subtitle {
                        max-width: 100% !important;
                        font-size: 14px !important;
                    }
                    .glowfaq-root h2 {
                        font-size: 28px !important;
                    }

                    /* ── FAQ Items: force visibility ── */
                    /* Each FAQ card needs explicit display */
                    .glowfaq-accordion > div {
                        display: block !important;
                        width: 100% !important;
                        overflow: visible !important;
                        min-height: auto !important;
                    }

                    /* Question row: the clickable div */
                    .glowfaq-accordion > div > div:first-child {
                        display: flex !important;
                        align-items: center !important;
                        height: auto !important;
                        min-height: 48px !important;
                        padding: 16px !important;
                        gap: 12px !important;
                    }

                    /* Inner flex wrapper with badge + text */
                    .glowfaq-accordion > div > div:first-child > div {
                        display: flex !important;
                        align-items: center !important;
                        gap: 10px !important;
                        min-width: 0 !important;
                        flex: 1 !important;
                    }

                    /* Number badge — keep small */
                    .glowfaq-accordion > div > div:first-child > div > span:first-child {
                        color: rgba(255,255,255,0.3) !important;
                        flex-shrink: 0 !important;
                    }

                    /* Question text — FORCE WHITE */
                    .glowfaq-accordion > div > div:first-child > div > span:last-child {
                        color: #FFFFFF !important;
                        display: inline !important;
                        font-size: 14px !important;
                        font-weight: 600 !important;
                        line-height: 1.4 !important;
                        word-break: break-word !important;
                        overflow-wrap: break-word !important;
                    }

                    /* Answer panel */
                    .glowfaq-accordion > div > div:nth-child(2),
                    .glowfaq-accordion > div > div:nth-child(2) > div {
                        width: 100% !important;
                    }
                    .glowfaq-accordion > div > div:nth-child(2) > div {
                        padding: 0 16px 16px 16px !important;
                        font-size: 13px !important;
                        color: rgba(255,255,255,0.6) !important;
                        line-height: 1.65 !important;
                    }

                    /* Toggle icon box */
                    .glowfaq-accordion > div > div:first-child > div:last-child {
                        flex-shrink: 0 !important;
                    }
                }
            `}</style>
        </section>
    )
}

// ─── Framer Property Controls ────────────────────────────────────────
addPropertyControls(GlowFAQ, {
    accentColor: {
        type: ControlType.Color,
        title: "Accent Color",
        defaultValue: ACCENT,
    },
    mainTitle: {
        type: ControlType.String,
        title: "Title (before highlight)",
        defaultValue: "Scaling",
    },
    titleHighlight: {
        type: ControlType.String,
        title: "Title (highlighted word)",
        defaultValue: "FAQs",
    },
    subtitle: {
        type: ControlType.String,
        title: "Subtitle",
        defaultValue: "Everything you need to know about our data-driven approach to global growth.",
    },

    // ── Questions & Answers ──
    q1: {
        type: ControlType.String,
        title: "Q1 · Question",
        defaultValue: "Do you only work with mobile games?",
    },
    a1: {
        type: ControlType.String,
        title: "Q1 · Answer",
        defaultValue: "Our DNA is in mobile gaming, but we successfully apply these same data-driven principles to high-end lead generation for B2C segments.",
    },
    q2: {
        type: ControlType.String,
        title: "Q2 · Question",
        defaultValue: "How do you handle restrictions for 18+ apps and sensitive categories?",
    },
    a2: {
        type: ControlType.String,
        title: "Q2 · Answer",
        defaultValue: "We have a whitelist and proven procedures for 41 authorized countries. We strictly follow platform rules to ensure safe and sustainable growth.",
    },
    q3: {
        type: ControlType.String,
        title: "Q3 · Question",
        defaultValue: "Can you optimize hybrid monetization?",
    },
    a3: {
        type: ControlType.String,
        title: "Q3 · Answer",
        defaultValue: "Yes. We work with models combining Ad Revenue and IAP (e.g., 70/30). Campaigns are set to tROAS based on ad_impression data for maximum profitability.",
    },
    q4: {
        type: ControlType.String,
        title: "Q4 · Question",
        defaultValue: "What platforms do you use for scaling?",
    },
    a4: {
        type: ControlType.String,
        title: "Q4 · Answer",
        defaultValue: "We are platform-agnostic. We primarily build strategies on Google Ads and Meta, but we also use Apple Search Ads and other networks based on performance.",
    },
    q5: {
        type: ControlType.String,
        title: "Q5 · Question",
        defaultValue: "How does your approach to B2C Lead Gen differ?",
    },
    a5: {
        type: ControlType.String,
        title: "Q5 · Answer",
        defaultValue: "We focus on ROI, not just volume. By tracking the entire funnel, we ensure you are scaling high-quality leads while cutting waste.",
    },
    q6: {
        type: ControlType.String,
        title: "Q6 · Question",
        defaultValue: "Can I hire you just for Web Design or Development?",
    },
    a6: {
        type: ControlType.String,
        title: "Q6 · Answer",
        defaultValue: "Absolutely. We offer standalone web design, development, and ongoing management services optimized for performance and conversions.",
    },
})

export default GlowFAQ
