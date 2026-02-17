// MR Growth — "Process" Section (Vertical Timeline)
// Framer Code Component — paste into Code Assets
// All text exposed as Property Controls for Framer Localization

import React, { useRef, useEffect, useState, useCallback } from "react"
import { addPropertyControls, ControlType } from "framer"
import { motion, useInView } from "framer-motion"

// ─── Design Tokens (Mailman template) ────────────────────────────────
const ACCENT = "#1ED43C"
const ACCENT_DIM = "rgba(30,212,60,0.12)"
const ACCENT_GLOW = "rgba(30,212,60,0.35)"
const CARD_BG = "#161616"
const CARD_BORDER = "rgba(255,255,255,0.06)"
const TEXT_PRIMARY = "#FFFFFF"
const TEXT_SECONDARY = "rgba(255,255,255,0.50)"
const TEXT_TERTIARY = "rgba(255,255,255,0.28)"
const RADIUS = 24

// ─── Step Icons (minimalist SVGs) ────────────────────────────────────
function IconAudit({ active }: { active: boolean }) {
    const c = active ? ACCENT : TEXT_TERTIARY
    return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <circle cx="11" cy="11" r="7" stroke={c} strokeWidth="1.5" />
            <path d="M11 7v4l2.5 2.5" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M16 16l3 3" stroke={c} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    )
}

function IconCreative({ active }: { active: boolean }) {
    const c = active ? ACCENT : TEXT_TERTIARY
    return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <rect x="3" y="3" width="16" height="16" rx="3" stroke={c} strokeWidth="1.5" />
            <circle cx="8" cy="9" r="2" stroke={c} strokeWidth="1.3" />
            <path d="M3 15l4-4 3 3 4-5 5 6" stroke={c} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

function IconExecution({ active }: { active: boolean }) {
    const c = active ? ACCENT : TEXT_TERTIARY
    return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M4 11h3l2-5 3 10 2-5h4" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    )
}

function IconScaling({ active }: { active: boolean }) {
    const c = active ? ACCENT : TEXT_TERTIARY
    return (
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
            <path d="M4 18L10 6l4 8 4-12" stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="18" cy="4" r="2" stroke={c} strokeWidth="1.3" />
        </svg>
    )
}

const STEP_ICONS = [IconAudit, IconCreative, IconExecution, IconScaling]

// ─── Props Interface ─────────────────────────────────────────────────
interface ProcessTimelineProps {
    accentColor: string
    // Step labels
    step1Label: string; step1Title: string; step1Description: string
    step2Label: string; step2Title: string; step2Description: string
    step3Label: string; step3Title: string; step3Description: string
    step4Label: string; step4Title: string; step4Description: string
}

// ─── Single Step Node ────────────────────────────────────────────────
function StepNode({
    index,
    label,
    title,
    description,
    active,
    accentColor,
    inView,
}: {
    index: number
    label: string
    title: string
    description: string
    active: boolean
    accentColor: string
    inView: boolean
}) {
    const Icon = STEP_ICONS[index] || STEP_ICONS[0]
    const isLeft = index % 2 === 0

    const content = (
        <motion.div
            initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 + index * 0.15, duration: 0.6, type: "spring", stiffness: 200, damping: 24 }}
            style={{
                background: active ? CARD_BG : "rgba(22,22,22,0.6)",
                border: `1px solid ${active ? `rgba(30,212,60,0.15)` : CARD_BORDER}`,
                borderRadius: RADIUS,
                padding: "28px 32px",
                maxWidth: 400,
                width: "100%",
                position: "relative",
                transition: "border-color 0.5s ease, background 0.5s ease",
            }}
        >
            {/* Step label pill */}
            <div
                style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "5px 14px",
                    borderRadius: 100,
                    background: active ? ACCENT_DIM : "rgba(255,255,255,0.04)",
                    marginBottom: 14,
                    transition: "background 0.5s ease",
                }}
            >
                <Icon active={active} />
                <span
                    style={{
                        fontSize: 11,
                        fontWeight: 600,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase" as const,
                        color: active ? accentColor : TEXT_TERTIARY,
                        transition: "color 0.5s ease",
                    }}
                >
                    {label}
                </span>
            </div>

            {/* Title */}
            <h3
                style={{
                    fontSize: "clamp(18px, 2.2vw, 24px)",
                    fontWeight: 700,
                    lineHeight: 1.25,
                    margin: 0,
                    marginBottom: 10,
                    color: TEXT_PRIMARY,
                    letterSpacing: "-0.02em",
                }}
            >
                {title}
            </h3>

            {/* Description */}
            <p
                style={{
                    fontSize: 14,
                    color: TEXT_SECONDARY,
                    lineHeight: 1.65,
                    margin: 0,
                }}
            >
                {description}
            </p>

            {/* Glow when active */}
            {active && (
                <div
                    style={{
                        position: "absolute",
                        top: -30,
                        [isLeft ? "right" : "left"]: -30,
                        width: 120,
                        height: 120,
                        borderRadius: "50%",
                        background: `radial-gradient(circle, ${ACCENT_DIM} 0%, transparent 70%)`,
                        pointerEvents: "none",
                    }}
                />
            )}
        </motion.div>
    )

    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: "1fr 60px 1fr",
                alignItems: "center",
                minHeight: 180,
            }}
        >
            {/* Left column */}
            <div style={{ display: "flex", justifyContent: "flex-end", paddingRight: 24 }}>
                {isLeft ? content : null}
            </div>

            {/* Center — node dot */}
            <div style={{ display: "flex", justifyContent: "center", position: "relative", zIndex: 2 }}>
                <motion.div
                    initial={{ scale: 0 }}
                    animate={inView ? { scale: 1 } : {}}
                    transition={{ delay: 0.3 + index * 0.15, type: "spring", stiffness: 300, damping: 20 }}
                    style={{
                        width: 20,
                        height: 20,
                        borderRadius: "50%",
                        background: active ? accentColor : "rgba(255,255,255,0.08)",
                        border: `2px solid ${active ? accentColor : "rgba(255,255,255,0.12)"}`,
                        boxShadow: active ? `0 0 16px ${ACCENT_GLOW}` : "none",
                        transition: "background 0.5s ease, border-color 0.5s ease, box-shadow 0.5s ease",
                        position: "relative",
                    }}
                >
                    {/* Inner dot */}
                    <div
                        style={{
                            position: "absolute",
                            top: "50%",
                            left: "50%",
                            transform: "translate(-50%, -50%)",
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            background: active ? "#fff" : "rgba(255,255,255,0.15)",
                            transition: "background 0.5s ease",
                        }}
                    />
                </motion.div>

                {/* Step number */}
                <motion.span
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.5 + index * 0.15 }}
                    style={{
                        position: "absolute",
                        top: "50%",
                        transform: "translateY(-50%)",
                        [isLeft ? "right" : "left"]: 36,
                        fontSize: 10,
                        fontWeight: 700,
                        color: active ? accentColor : TEXT_TERTIARY,
                        letterSpacing: "0.08em",
                        fontFeatureSettings: "'tnum'",
                        whiteSpace: "nowrap",
                        transition: "color 0.5s ease",
                    }}
                >
                    0{index + 1}
                </motion.span>
            </div>

            {/* Right column */}
            <div style={{ display: "flex", justifyContent: "flex-start", paddingLeft: 24 }}>
                {!isLeft ? content : null}
            </div>
        </div>
    )
}

// ─── Main Component ──────────────────────────────────────────────────
function ProcessTimeline(props: ProcessTimelineProps) {
    const {
        accentColor = ACCENT,
        step1Label = "Step 1",
        step1Title = "Audit & Tech Setup",
        step1Description = "Analýza stávajících kampaní, verifikace SDK a nastavení tROAS cílů na základě dostupných dat.",
        step2Label = "Step 2",
        step2Title = "Creative & Market Strategy",
        step2Description = "Výběr top lokalit z 41 povolených trhů a návrh kreativ, které v nich skutečně konvertují.",
        step3Label = "Step 3",
        step3Title = "Execution & Optimization",
        step3Description = "Spuštění kampaní a agresivní denní optimalizace pro maximální návratnost.",
        step4Label = "Step 4",
        step4Title = "Global Scaling",
        step4Description = "Škálování vítězných kohort a dlouhodobá údržba růstu napříč globální sítí.",
    } = props

    const sectionRef = useRef<HTMLElement>(null)
    const inView = useInView(sectionRef, { once: true, margin: "-80px" })
    const [scrollProgress, setScrollProgress] = useState(0)

    const handleScroll = useCallback(() => {
        if (!sectionRef.current) return
        const rect = sectionRef.current.getBoundingClientRect()
        const windowH = window.innerHeight
        const sectionH = rect.height

        // Progress: 0 when section top enters viewport, 1 when section bottom leaves
        const start = rect.top - windowH * 0.7
        const end = rect.bottom - windowH * 0.3
        const range = end - start
        if (range <= 0) return

        const progress = Math.min(1, Math.max(0, (0 - start) / range))
        setScrollProgress(progress)
    }, [])

    useEffect(() => {
        window.addEventListener("scroll", handleScroll, { passive: true })
        handleScroll() // initial call
        return () => window.removeEventListener("scroll", handleScroll)
    }, [handleScroll])

    const steps = [
        { label: step1Label, title: step1Title, description: step1Description },
        { label: step2Label, title: step2Title, description: step2Description },
        { label: step3Label, title: step3Title, description: step3Description },
        { label: step4Label, title: step4Title, description: step4Description },
    ]

    // Each step activates at 25% intervals
    const getStepActive = (index: number) => scrollProgress > index * 0.25

    return (
        <section
            ref={sectionRef}
            className="ptimeline-root"
            style={{
                width: "100%",
                maxWidth: 1120,
                margin: "0 auto",
                padding: "80px 20px",
                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                color: TEXT_PRIMARY,
                boxSizing: "border-box",
                position: "relative",
            }}
        >
            {/* ── Timeline Rail ───────────────────────────────────── */}
            <div
                className="ptimeline-rail"
                style={{
                    position: "absolute",
                    left: "50%",
                    top: 80,
                    bottom: 80,
                    width: 2,
                    transform: "translateX(-50%)",
                    background: "rgba(255,255,255,0.06)",
                    borderRadius: 1,
                    overflow: "hidden",
                    zIndex: 1,
                }}
            >
                {/* Filled portion */}
                <div
                    style={{
                        width: "100%",
                        height: `${scrollProgress * 100}%`,
                        background: `linear-gradient(180deg, ${accentColor}, ${accentColor}cc)`,
                        borderRadius: 1,
                        transition: "height 0.15s ease-out",
                        boxShadow: `0 0 12px ${ACCENT_GLOW}`,
                        position: "relative",
                    }}
                >
                    {/* Glowing tip */}
                    <div
                        style={{
                            position: "absolute",
                            bottom: -6,
                            left: "50%",
                            transform: "translateX(-50%)",
                            width: 12,
                            height: 12,
                            borderRadius: "50%",
                            background: accentColor,
                            boxShadow: `0 0 20px ${ACCENT_GLOW}, 0 0 40px ${ACCENT_DIM}`,
                        }}
                    />
                </div>
            </div>

            {/* ── Steps ───────────────────────────────────────────── */}
            <div className="ptimeline-steps" style={{ position: "relative", zIndex: 2, display: "flex", flexDirection: "column", gap: 24 }}>
                {steps.map((step, i) => (
                    <StepNode
                        key={i}
                        index={i}
                        label={step.label}
                        title={step.title}
                        description={step.description}
                        active={getStepActive(i)}
                        accentColor={accentColor}
                        inView={inView}
                    />
                ))}
            </div>

            {/* ── Responsive: 3 Breakpoints ───────────────────────── */}
            <style>{`
                /* ── Tablet (810–1199px) ── */
                @media (max-width: 1199px) and (min-width: 810px) {
                    .ptimeline-root {
                        padding: 60px 40px !important;
                    }
                    .ptimeline-steps > div {
                        grid-template-columns: 1fr 50px 1fr !important;
                    }
                    .ptimeline-steps h3 {
                        font-size: 18px !important;
                    }
                    .ptimeline-steps p {
                        font-size: 13px !important;
                    }
                }

                /* ── Phone (≤809px) ── */
                @media (max-width: 809px) {
                    .ptimeline-root {
                        padding: 48px 16px !important;
                    }
                    /* Hide decorative rail on mobile */
                    .ptimeline-rail {
                        display: none !important;
                    }
                    /* Switch to single-column card list */
                    .ptimeline-steps {
                        gap: 0 !important;
                    }
                    .ptimeline-steps > div {
                        display: flex !important;
                        flex-direction: column !important;
                        align-items: stretch !important;
                        grid-template-columns: unset !important;
                        min-height: auto !important;
                        margin-bottom: 16px !important;
                    }
                    /* Hide the empty left/right columns */
                    .ptimeline-steps > div > div:first-child,
                    .ptimeline-steps > div > div:last-child {
                        display: contents !important;
                        padding: 0 !important;
                    }
                    /* Hide center dot column */
                    .ptimeline-steps > div > div:nth-child(2) {
                        display: none !important;
                    }
                    /* Step card styling — dark card with green border */
                    .ptimeline-steps > div > div > div {
                        max-width: 100% !important;
                        width: 100% !important;
                        padding: 20px !important;
                        background: #1A1A1A !important;
                        border: 1px solid rgba(30,212,60,0.25) !important;
                        border-radius: 12px !important;
                        box-shadow: 0 0 12px rgba(30,212,60,0.06) !important;
                        box-sizing: border-box !important;
                    }
                    /* Step label pill */
                    .ptimeline-steps > div > div > div > div:first-child {
                        margin-bottom: 8px !important;
                    }
                    /* Step number badge — big & green */
                    .ptimeline-steps span[style*="fontSize: 10"] {
                        display: none !important;
                    }
                    .ptimeline-steps h3 {
                        font-size: 17px !important;
                        color: #FFFFFF !important;
                    }
                    .ptimeline-steps p {
                        font-size: 13px !important;
                        color: rgba(255,255,255,0.55) !important;
                    }
                }
            `}</style>
        </section>
    )
}

// ─── Framer Property Controls ────────────────────────────────────────
addPropertyControls(ProcessTimeline, {
    accentColor: {
        type: ControlType.Color,
        title: "Accent Color",
        defaultValue: ACCENT,
    },

    // ── Step 1 ──
    step1Label: {
        type: ControlType.String,
        title: "Step 1 · Label",
        defaultValue: "Step 1",
    },
    step1Title: {
        type: ControlType.String,
        title: "Step 1 · Title",
        defaultValue: "Audit & Tech Setup",
    },
    step1Description: {
        type: ControlType.String,
        title: "Step 1 · Description",
        defaultValue:
            "Analýza stávajících kampaní, verifikace SDK a nastavení tROAS cílů na základě dostupných dat.",
    },

    // ── Step 2 ──
    step2Label: {
        type: ControlType.String,
        title: "Step 2 · Label",
        defaultValue: "Step 2",
    },
    step2Title: {
        type: ControlType.String,
        title: "Step 2 · Title",
        defaultValue: "Creative & Market Strategy",
    },
    step2Description: {
        type: ControlType.String,
        title: "Step 2 · Description",
        defaultValue:
            "Výběr top lokalit z 41 povolených trhů a návrh kreativ, které v nich skutečně konvertují.",
    },

    // ── Step 3 ──
    step3Label: {
        type: ControlType.String,
        title: "Step 3 · Label",
        defaultValue: "Step 3",
    },
    step3Title: {
        type: ControlType.String,
        title: "Step 3 · Title",
        defaultValue: "Execution & Optimization",
    },
    step3Description: {
        type: ControlType.String,
        title: "Step 3 · Description",
        defaultValue:
            "Spuštění kampaní a agresivní denní optimalizace pro maximální návratnost.",
    },

    // ── Step 4 ──
    step4Label: {
        type: ControlType.String,
        title: "Step 4 · Label",
        defaultValue: "Step 4",
    },
    step4Title: {
        type: ControlType.String,
        title: "Step 4 · Title",
        defaultValue: "Global Scaling",
    },
    step4Description: {
        type: ControlType.String,
        title: "Step 4 · Description",
        defaultValue:
            "Škálování vítězných kohort a dlouhodobá údržba růstu napříč globální sítí.",
    },
})

export default ProcessTimeline
