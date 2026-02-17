// MR Growth — "Creative Gallery" Section
// Framer Code Component — paste into Code Assets
// All text & images exposed as Property Controls for Framer Localization

import React, { useState, useRef } from "react"
import { addPropertyControls, ControlType } from "framer"
import { motion, AnimatePresence, useInView } from "framer-motion"

// ─── Design Tokens (Mailman template) ────────────────────────────────
const ACCENT = "#1ED43C"
const ACCENT_DIM = "rgba(30,212,60,0.10)"
const CARD_BG = "#161616"
const CARD_BG_HOVER = "#1C1C1C"
const CARD_BORDER = "rgba(255,255,255,0.06)"
const CARD_BORDER_HOVER = "rgba(30,212,60,0.20)"
const TEXT_PRIMARY = "#FFFFFF"
const TEXT_SECONDARY = "rgba(255,255,255,0.50)"
const TEXT_TERTIARY = "rgba(255,255,255,0.30)"
const RADIUS = 24
const RADIUS_SM = 16

// ─── Placeholder images (gradient SVGs encoded as data URIs) ─────────
function placeholderImage(hue: number, label: string): string {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
        <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="hsl(${hue},60%,18%)"/>
            <stop offset="100%" stop-color="hsl(${hue + 40},50%,10%)"/>
        </linearGradient></defs>
        <rect width="600" height="400" fill="url(%23g)"/>
        <text x="300" y="200" text-anchor="middle" dominant-baseline="central"
            font-family="Inter,system-ui,sans-serif" font-size="20" font-weight="600"
            fill="rgba(255,255,255,0.25)">${label}</text>
    </svg>`
    return `data:image/svg+xml,${encodeURIComponent(svg)}`
}

const PH_ADS = [
    placeholderImage(140, "Ad Creative 1"),
    placeholderImage(160, "Ad Creative 2"),
    placeholderImage(180, "Ad Creative 3"),
    placeholderImage(200, "Ad Creative 4"),
    placeholderImage(220, "Ad Creative 5"),
    placeholderImage(240, "Ad Creative 6"),
]

const PH_WEB = [
    placeholderImage(260, "Web Design 1"),
    placeholderImage(280, "Web Design 2"),
    placeholderImage(300, "Web Design 3"),
    placeholderImage(320, "Web Design 4"),
    placeholderImage(340, "Web Design 5"),
    placeholderImage(360, "Web Design 6"),
]

// ─── Props Interface ─────────────────────────────────────────────────
interface CreativeGalleryProps {
    accentColor: string
    // Tab labels
    tab1Label: string
    tab2Label: string
    // Tab 1 — Ad Creatives (6 cards)
    ad1Image: string; ad1Caption: string
    ad2Image: string; ad2Caption: string
    ad3Image: string; ad3Caption: string
    ad4Image: string; ad4Caption: string
    ad5Image: string; ad5Caption: string
    ad6Image: string; ad6Caption: string
    // Tab 2 — Web & App Design (6 cards)
    web1Image: string; web1Caption: string
    web2Image: string; web2Caption: string
    web3Image: string; web3Caption: string
    web4Image: string; web4Caption: string
    web5Image: string; web5Caption: string
    web6Image: string; web6Caption: string
}

// ─── Card Sub-component ──────────────────────────────────────────────
function GalleryCard({
    image,
    caption,
    index,
    accentColor,
}: {
    image: string
    caption: string
    index: number
    accentColor: string
}) {
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{
                duration: 0.4,
                delay: index * 0.06,
                type: "spring",
                stiffness: 300,
                damping: 28,
            }}
            whileHover={{
                y: -6,
                borderColor: CARD_BORDER_HOVER,
                backgroundColor: CARD_BG_HOVER,
            }}
            style={{
                background: CARD_BG,
                border: `1px solid ${CARD_BORDER}`,
                borderRadius: RADIUS,
                overflow: "hidden",
                cursor: "pointer",
                display: "flex",
                flexDirection: "column",
            }}
        >
            {/* Image */}
            <div
                style={{
                    position: "relative",
                    width: "100%",
                    paddingBottom: "66.66%", // 3:2 aspect ratio
                    overflow: "hidden",
                    background: "#111",
                }}
            >
                <motion.img
                    src={image}
                    alt={caption}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                    }}
                />
                {/* Subtle gradient overlay at bottom */}
                <div
                    style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        height: 40,
                        background: "linear-gradient(transparent, rgba(0,0,0,0.4))",
                        pointerEvents: "none",
                    }}
                />
            </div>

            {/* Caption */}
            <div
                style={{
                    padding: "16px 20px",
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                }}
            >
                <span
                    style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        background: accentColor,
                        flexShrink: 0,
                    }}
                />
                <span
                    style={{
                        fontSize: 13,
                        fontWeight: 500,
                        color: TEXT_SECONDARY,
                        lineHeight: 1.4,
                    }}
                >
                    {caption}
                </span>
            </div>
        </motion.div>
    )
}

// ─── Main Component ──────────────────────────────────────────────────
function CreativeGallery(props: CreativeGalleryProps) {
    const {
        accentColor = ACCENT,
        tab1Label = "Ad Creatives",
        tab2Label = "Web & App Design",
        // Tab 1 cards
        ad1Image = PH_ADS[0], ad1Caption = "Solitaire Grand Harvest — Playable Ad",
        ad2Image = PH_ADS[1], ad2Caption = "Retention Flow — Video Ad",
        ad3Image = PH_ADS[2], ad3Caption = "UA Campaign — Static Banner",
        ad4Image = PH_ADS[3], ad4Caption = "Rewarded Ad — Interstitial",
        ad5Image = PH_ADS[4], ad5Caption = "Social Media — Story Ad",
        ad6Image = PH_ADS[5], ad6Caption = "Display Network — Responsive",
        // Tab 2 cards
        web1Image = PH_WEB[0], web1Caption = "Dental Clinic — Landing Page",
        web2Image = PH_WEB[1], web2Caption = "SaaS Dashboard — Web App",
        web3Image = PH_WEB[2], web3Caption = "E-commerce — Product Page",
        web4Image = PH_WEB[3], web4Caption = "Mobile App — UI Design",
        web5Image = PH_WEB[4], web5Caption = "Portfolio — Brand Website",
        web6Image = PH_WEB[5], web6Caption = "Analytics — Reporting Tool",
    } = props

    const [activeTab, setActiveTab] = useState(0)
    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: "-60px" })

    const tab1Cards = [
        { image: ad1Image, caption: ad1Caption },
        { image: ad2Image, caption: ad2Caption },
        { image: ad3Image, caption: ad3Caption },
        { image: ad4Image, caption: ad4Caption },
        { image: ad5Image, caption: ad5Caption },
        { image: ad6Image, caption: ad6Caption },
    ]

    const tab2Cards = [
        { image: web1Image, caption: web1Caption },
        { image: web2Image, caption: web2Caption },
        { image: web3Image, caption: web3Caption },
        { image: web4Image, caption: web4Caption },
        { image: web5Image, caption: web5Caption },
        { image: web6Image, caption: web6Caption },
    ]

    const tabs = [
        { label: tab1Label, cards: tab1Cards },
        { label: tab2Label, cards: tab2Cards },
    ]

    return (
        <section
            ref={ref}
            className="cgallery-root"
            style={{
                width: "100%",
                maxWidth: 1120,
                margin: "0 auto",
                padding: "80px 20px",
                fontFamily:
                    "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                color: TEXT_PRIMARY,
                boxSizing: "border-box",
            }}
        >
            {/* ── Tab Bar ─────────────────────────────────────────── */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6 }}
                style={{
                    display: "flex",
                    justifyContent: "center",
                    marginBottom: 48,
                }}
            >
                <div
                    className="cgallery-tabs"
                    style={{
                        display: "inline-flex",
                        gap: 4,
                        padding: 4,
                        borderRadius: 16,
                        background: "rgba(255,255,255,0.04)",
                        border: `1px solid ${CARD_BORDER}`,
                    }}
                >
                    {tabs.map((tab, i) => {
                        const isActive = activeTab === i
                        return (
                            <motion.button
                                key={i}
                                onClick={() => setActiveTab(i)}
                                whileHover={!isActive ? { backgroundColor: "rgba(255,255,255,0.06)" } : {}}
                                whileTap={{ scale: 0.97 }}
                                style={{
                                    position: "relative",
                                    padding: "12px 28px",
                                    borderRadius: 12,
                                    border: "none",
                                    outline: "none",
                                    cursor: "pointer",
                                    background: "transparent",
                                    color: isActive ? "#000" : TEXT_SECONDARY,
                                    fontSize: 14,
                                    fontWeight: 600,
                                    letterSpacing: "-0.01em",
                                    fontFamily: "inherit",
                                    zIndex: 1,
                                    transition: "color 0.25s ease",
                                }}
                            >
                                {/* Active background pill */}
                                {isActive && (
                                    <motion.div
                                        layoutId="activeTab"
                                        style={{
                                            position: "absolute",
                                            inset: 0,
                                            borderRadius: 12,
                                            background: accentColor,
                                            zIndex: -1,
                                        }}
                                        transition={{
                                            type: "spring",
                                            stiffness: 400,
                                            damping: 30,
                                        }}
                                    />
                                )}
                                {tab.label}
                            </motion.button>
                        )
                    })}
                </div>
            </motion.div>

            {/* ── Card Grid ───────────────────────────────────────── */}
            <div
                style={{
                    position: "relative",
                    minHeight: 300,
                }}
            >
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        className="cgallery-grid"
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -16 }}
                        transition={{ duration: 0.35 }}
                        style={{
                            display: "grid",
                            gridTemplateColumns: "repeat(3, 1fr)",
                            gap: 16,
                        }}
                    >
                        {tabs[activeTab].cards.map((card, i) => (
                            <GalleryCard
                                key={`${activeTab}-${i}`}
                                image={card.image}
                                caption={card.caption}
                                index={i}
                                accentColor={accentColor}
                            />
                        ))}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* ── Responsive: 3 Breakpoints ───────────────────────── */}
            <style>{`
                /* ── Tablet (810–1199px) ── */
                @media (max-width: 1199px) and (min-width: 810px) {
                    .cgallery-root {
                        padding: 60px 40px !important;
                    }
                    .cgallery-grid {
                        grid-template-columns: repeat(2, 1fr) !important;
                    }
                    .cgallery-tabs button {
                        padding: 10px 22px !important;
                        font-size: 13px !important;
                    }
                }

                /* ── Phone (≤809px) ── */
                @media (max-width: 809px) {
                    .cgallery-root {
                        padding: 48px 16px !important;
                    }
                    .cgallery-grid {
                        grid-template-columns: 1fr !important;
                    }
                    /* Ensure cards don't overflow 390px */
                    .cgallery-grid > div {
                        width: 100% !important;
                        max-width: 100% !important;
                    }
                    .cgallery-grid img {
                        width: 100% !important;
                        max-width: 100% !important;
                    }
                    .cgallery-tabs {
                        width: 100% !important;
                    }
                    .cgallery-tabs button {
                        flex: 1;
                        padding: 10px 16px !important;
                        font-size: 13px !important;
                    }
                }
            `}</style>
        </section>
    )
}

// ─── Framer Property Controls ────────────────────────────────────────
addPropertyControls(CreativeGallery, {
    accentColor: {
        type: ControlType.Color,
        title: "Accent Color",
        defaultValue: ACCENT,
    },

    // ── Tab Labels ──
    tab1Label: {
        type: ControlType.String,
        title: "Tab 1 · Label",
        defaultValue: "Ad Creatives",
    },
    tab2Label: {
        type: ControlType.String,
        title: "Tab 2 · Label",
        defaultValue: "Web & App Design",
    },

    // ── Tab 1: Ad Creatives ──
    ad1Image: { type: ControlType.Image, title: "Ad 1 · Image" },
    ad1Caption: {
        type: ControlType.String,
        title: "Ad 1 · Caption",
        defaultValue: "Solitaire Grand Harvest — Playable Ad",
    },
    ad2Image: { type: ControlType.Image, title: "Ad 2 · Image" },
    ad2Caption: {
        type: ControlType.String,
        title: "Ad 2 · Caption",
        defaultValue: "Retention Flow — Video Ad",
    },
    ad3Image: { type: ControlType.Image, title: "Ad 3 · Image" },
    ad3Caption: {
        type: ControlType.String,
        title: "Ad 3 · Caption",
        defaultValue: "UA Campaign — Static Banner",
    },
    ad4Image: { type: ControlType.Image, title: "Ad 4 · Image" },
    ad4Caption: {
        type: ControlType.String,
        title: "Ad 4 · Caption",
        defaultValue: "Rewarded Ad — Interstitial",
    },
    ad5Image: { type: ControlType.Image, title: "Ad 5 · Image" },
    ad5Caption: {
        type: ControlType.String,
        title: "Ad 5 · Caption",
        defaultValue: "Social Media — Story Ad",
    },
    ad6Image: { type: ControlType.Image, title: "Ad 6 · Image" },
    ad6Caption: {
        type: ControlType.String,
        title: "Ad 6 · Caption",
        defaultValue: "Display Network — Responsive",
    },

    // ── Tab 2: Web & App Design ──
    web1Image: { type: ControlType.Image, title: "Web 1 · Image" },
    web1Caption: {
        type: ControlType.String,
        title: "Web 1 · Caption",
        defaultValue: "Dental Clinic — Landing Page",
    },
    web2Image: { type: ControlType.Image, title: "Web 2 · Image" },
    web2Caption: {
        type: ControlType.String,
        title: "Web 2 · Caption",
        defaultValue: "SaaS Dashboard — Web App",
    },
    web3Image: { type: ControlType.Image, title: "Web 3 · Image" },
    web3Caption: {
        type: ControlType.String,
        title: "Web 3 · Caption",
        defaultValue: "E-commerce — Product Page",
    },
    web4Image: { type: ControlType.Image, title: "Web 4 · Image" },
    web4Caption: {
        type: ControlType.String,
        title: "Web 4 · Caption",
        defaultValue: "Mobile App — UI Design",
    },
    web5Image: { type: ControlType.Image, title: "Web 5 · Image" },
    web5Caption: {
        type: ControlType.String,
        title: "Web 5 · Caption",
        defaultValue: "Portfolio — Brand Website",
    },
    web6Image: { type: ControlType.Image, title: "Web 6 · Image" },
    web6Caption: {
        type: ControlType.String,
        title: "Web 6 · Caption",
        defaultValue: "Analytics — Reporting Tool",
    },
})

export default CreativeGallery
