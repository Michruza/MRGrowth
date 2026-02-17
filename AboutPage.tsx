// MR Growth — Str\u00e1nka O n\u00e1s (kompletn\u00ed)
// Framer Code Component — paste into Code Assets
// Jeden komponent = cel\u00e1 str\u00e1nka. Sta\u010d\u00ed p\u0159et\u00e1hnout na canvas.

import React, { useRef, useEffect, useState } from "react"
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

// ─── Animated counter ────────────────────────────────────────────────
function useCounter(target: number, dur: number, go: boolean, delay = 0) {
    const [v, setV] = useState(0)
    useEffect(() => {
        if (!go) return
        const t = setTimeout(() => {
            let c = 0
            const s = target / (dur / 16)
            const id = setInterval(() => {
                c += s
                if (c >= target) { c = target; clearInterval(id) }
                setV(Math.round(c))
            }, 16)
            return () => clearInterval(id)
        }, delay)
        return () => clearTimeout(t)
    }, [go, target, dur, delay])
    return v
}

// ─── SVG Icons for Values ────────────────────────────────────────────
function IconChart({ color }: { color: string }) {
    return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 3v18h18" /><path d="M7 16l4-6 4 4 5-8" />
        </svg>
    )
}
function IconHandshake({ color }: { color: string }) {
    return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20.5 12.5L16 17l-2-2" /><path d="M3.5 12.5L8 17l1-1" />
            <path d="M2 8.5l5-4 3.5 2L14 4l3.5 2.5 4.5-2" />
        </svg>
    )
}
function IconLayers({ color }: { color: string }) {
    return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 2L2 7l10 5 10-5-10-5z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" />
        </svg>
    )
}
const VAL_ICONS = [IconChart, IconHandshake, IconLayers]

// ─── Badge Sub-component ─────────────────────────────────────────────
function Badge({ text, accent, inView, delay = 0 }: { text: string; accent: string; inView: boolean; delay?: number }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay }}
            style={{
                display: "inline-flex", alignItems: "center", gap: 8,
                padding: "7px 16px", borderRadius: 100,
                background: ACCENT_DIM, border: "1px solid rgba(30,212,60,0.15)",
                marginBottom: 24,
            }}
        >
            <span style={{ fontSize: 12, lineHeight: 1 }}>&#x26A1;</span>
            <span style={{
                fontSize: 11, fontWeight: 700, color: accent,
                letterSpacing: "0.12em", textTransform: "uppercase" as const,
            }}>
                {text}
            </span>
        </motion.div>
    )
}

// ─── Team Member Card Sub-component ──────────────────────────────────
function TeamCard({ badge, name, initials, bio, accent, inView, delay = 0 }: {
    badge: string; name: string; initials: string; bio: string; accent: string; inView: boolean; delay?: number
}) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay, type: "spring", stiffness: 120, damping: 18 }}
            style={{
                background: CARD_BG, border: `1px solid ${CARD_BORDER}`, borderRadius: RADIUS,
                padding: "clamp(28px, 3vw, 40px)", position: "relative", overflow: "hidden",
            }}
        >
            <div style={{ display: "flex", gap: 20, alignItems: "center", marginBottom: 20 }}>
                <div style={{
                    flexShrink: 0, width: 64, height: 64, borderRadius: "50%",
                    background: `linear-gradient(135deg, ${ACCENT_DIM}, rgba(255,255,255,0.03))`,
                    border: "1px solid rgba(30,212,60,0.15)",
                    display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                    <span style={{ fontSize: 20, fontWeight: 800, color: accent, letterSpacing: "-0.02em" }}>{initials}</span>
                </div>
                <div>
                    <div style={{
                        display: "inline-flex", alignItems: "center", gap: 6,
                        padding: "4px 12px", borderRadius: 100,
                        background: ACCENT_DIM, border: "1px solid rgba(30,212,60,0.12)",
                        marginBottom: 8,
                    }}>
                        <span style={{
                            fontSize: 10, fontWeight: 700, color: accent,
                            letterSpacing: "0.1em", textTransform: "uppercase" as const,
                        }}>
                            {badge}
                        </span>
                    </div>
                    <h3 style={{
                        fontSize: "clamp(18px, 2vw, 24px)", fontWeight: 700,
                        lineHeight: 1.2, margin: 0, letterSpacing: "-0.01em",
                    }}>
                        {name}
                    </h3>
                </div>
            </div>
            <p style={{
                fontSize: "clamp(13px, 1.3vw, 15px)", color: TEXT_SECONDARY,
                lineHeight: 1.65, margin: 0,
            }}>
                {bio}
            </p>
            <div style={{
                position: "absolute", top: -30, right: -30, width: 100, height: 100, borderRadius: "50%",
                background: "radial-gradient(circle, rgba(30,212,60,0.04) 0%, transparent 70%)", pointerEvents: "none",
            }} />
        </motion.div>
    )
}

// ─── Props ───────────────────────────────────────────────────────────
interface AboutPageProps {
    accentColor: string
    // Hero
    heroBadge: string
    heroTitle: string
    heroAccent: string
    heroText: string
    // Values
    val1Title: string; val1Text: string
    val2Title: string; val2Text: string
    val3Title: string; val3Text: string
    // Team - Founder
    founderBadge: string
    founderName: string
    founderInitials: string
    founderBio: string
    stat1Val: number; stat1Suffix: string; stat1Label: string
    stat2Val: number; stat2Suffix: string; stat2Label: string
    stat3Val: number; stat3Suffix: string; stat3Label: string
    // Team - Member 2
    member2Badge: string
    member2Name: string
    member2Initials: string
    member2Bio: string
    // Team - Member 3
    member3Badge: string
    member3Name: string
    member3Initials: string
    member3Bio: string
    // Process
    processBadge: string
    processTitle: string
    step1Title: string; step1Text: string
    step2Title: string; step2Text: string
    step3Title: string; step3Text: string
}

// ─── Main Component ──────────────────────────────────────────────────
function AboutPage(props: AboutPageProps) {
    const {
        accentColor = ACCENT,
        // Hero
        heroBadge = "O\u00A0n\u00e1s",
        heroTitle = "Co n\u00e1s \u017eene k",
        heroAccent = "v\u00fdsledk\u016fm",
        heroText = "Jsme t\u00fdm specialist\u016f na v\u00fdkonnostn\u00ed marketing, akvizici u\u017eivatel\u016f a\u00A0webov\u00fd v\u00fdvoj. Nehon\u00edme trendy. Stav\u00edme syst\u00e9my, kter\u00e9 p\u0159in\u00e1\u0161ej\u00ed m\u011b\u0159itelnou n\u00e1vratnost. Ka\u017ed\u00e9 rozhodnut\u00ed op\u00edr\u00e1me o\u00A0data, ne\u00A0o\u00A0dojmy.",
        // Values
        val1Title = "Data nad dojmy",
        val1Text = "Ka\u017edou kampa\u0148 \u0159\u00edd\u00edme podle re\u00e1ln\u00fdch \u010d\u00edsel. Neexistuje u\u00A0n\u00e1s mysl\u00edme si, jen data ukazuj\u00ed.",
        val2Title = "Partnerstv\u00ed, ne\u00A0dod\u00e1vka",
        val2Text = "Nebereme se jako extern\u00ed agentura. Fungujeme jako sou\u010d\u00e1st va\u0161eho t\u00fdmu se\u00A0stejn\u00fdm c\u00edlem i\u00A0odpov\u011bdnost\u00ed za\u00A0v\u00fdsledek.",
        val3Title = "V\u0161e pod jednou st\u0159echou",
        val3Text = "Od PPC kampan\u00ed p\u0159es grafiku reklam a\u017e po\u00A0v\u00fdvoj web\u016f. \u017d\u00e1dn\u00e9 p\u0159ehazov\u00e1n\u00ed mezi dodavateli, \u017e\u00e1dn\u00e9 ztr\u00e1ty v\u00A0komunikaci.",
        // Team - Founder
        founderBadge = "Zakladatel",
        founderName = "Michal R.",
        founderInitials = "MR",
        founderBio = "MRGrowth jsem zalo\u017eil s\u00A0jedn\u00edm c\u00edlem. P\u0159in\u00e9st do\u00A0\u010desk\u00e9ho marketingu p\u0159\u00edstup zalo\u017een\u00fd na\u00A0datech a\u00A0re\u00e1ln\u00e9 n\u00e1vratnosti, ne\u00A0na\u00A0domn\u011bnk\u00e1ch. Za\u010d\u00ednal jsem spr\u00e1vou kampan\u00ed pro glob\u00e1ln\u00ed hern\u00ed studia, kde jsem m\u011bs\u00ed\u010dn\u011b optimalizoval rozpo\u010dty v\u00A0\u0159\u00e1du mili\u00f3n\u016f korun nap\u0159\u00ed\u010d des\u00edtkami trh\u016f. Dnes stejnou preciznost a\u00A0syst\u00e9m p\u0159in\u00e1\u0161\u00edm firm\u00e1m, kter\u00e9 cht\u011bj\u00ed r\u016fst efektivn\u011b.",
        stat1Val = 3, stat1Suffix = " mil. K\u010d+", stat1Label = "M\u011bs\u00ed\u010dn\u00ed rozpo\u010det",
        stat2Val = 41, stat2Suffix = "+", stat2Label = "Aktivn\u00edch trh\u016f",
        stat3Val = 20, stat3Suffix = "+", stat3Label = "Vyvinut\u00fdch web\u016f",
        // Team - Member 2
        member2Badge = "Mark\u00e9t\u00e9rka",
        member2Name = "Vla\u010fka",
        member2Initials = "VL",
        member2Bio = "Vla\u010fka m\u00e1 na starosti v\u00fdkonnostn\u00ed marketing a\u00A0strategii kampan\u00ed. Zam\u011b\u0159uje se na maxim\u00e1ln\u00ed efektivitu ka\u017ed\u00e9 investovan\u00e9 koruny. D\u00edky analytick\u00e9mu p\u0159\u00edstupu a\u00A0neust\u00e1l\u00e9mu testov\u00e1n\u00ed dok\u00e1\u017ee z\u00A0ka\u017ed\u00e9ho kan\u00e1lu vyt\u011b\u017eit maximum. Pracuje s\u00A0Google Ads, Meta i\u00A0TikTok Ads a\u00A0v\u0161echny kampan\u011b \u0159\u00edd\u00ed podle re\u00e1ln\u00fdch dat.",
        // Team - Member 3
        member3Badge = "Web Developer",
        member3Name = "David",
        member3Initials = "DA",
        member3Bio = "David stoj\u00ed za tvorbou a\u00A0v\u00fdvojem v\u0161ech klientsk\u00fdch web\u016f. Stav\u00ed modern\u00ed, rychl\u00e9 a\u00A0konverzn\u011b optimalizovan\u00e9 str\u00e1nky. Ka\u017ed\u00fd projekt \u0159e\u0161\u00ed s\u00A0d\u016frazem na u\u017eivatelsk\u00fd z\u00e1\u017eitek a\u00A0technickou kvalitu. Od n\u00e1vrhu a\u017e po nasazen\u00ed, v\u0161e z\u00A0jedn\u00e9 ruky.",
        // Process
        processBadge = "N\u00e1\u0161 p\u0159\u00edstup",
        processTitle = "Jak pracujeme",
        step1Title = "Audit a\u00A0anal\u00fdza",
        step1Text = "Projdeme va\u0161e sou\u010dasn\u00e9 kan\u00e1ly, data a\u00A0c\u00edle. \u0158ekneme v\u00e1m, kde vid\u00edme nejv\u011bt\u0161\u00ed potenci\u00e1l. Zdarma a\u00A0bez\u00A0z\u00e1vazk\u016f.",
        step2Title = "Strategie a\u00A0nasazen\u00ed",
        step2Text = "Postav\u00edme pl\u00e1n na m\u00edru a\u00A0spust\u00edme prvn\u00ed kampan\u011b. V\u0161e m\u011b\u0159\u00edme od\u00A0prvn\u00edho dne. \u017d\u00e1dn\u00e9 \u010dek\u00e1n\u00ed na\u00A0v\u00fdsledky za 3 m\u011bs\u00edce.",
        step3Title = "Optimalizace a\u00A0\u0161k\u00e1lov\u00e1n\u00ed",
        step3Text = "Pr\u016fb\u011b\u017en\u011b lad\u00edme, \u0161k\u00e1lujeme co funguje, zastavujeme co\u00A0ne. Transparentn\u00ed reporting ka\u017ed\u00fd t\u00fdden.",
    } = props

    const ref = useRef(null)
    const inView = useInView(ref, { once: true, margin: "-40px" })

    // Founder counters (3 stats)
    const s1 = useCounter(stat1Val, 1800, inView, 400)
    const s2 = useCounter(stat2Val, 1600, inView, 600)
    const s3 = useCounter(stat3Val, 1400, inView, 800)
    const stats = [
        { v: s1, s: stat1Suffix, l: stat1Label },
        { v: s2, s: stat2Suffix, l: stat2Label },
        { v: s3, s: stat3Suffix, l: stat3Label },
    ]

    const values = [
        { title: val1Title, text: val1Text },
        { title: val2Title, text: val2Text },
        { title: val3Title, text: val3Text },
    ]

    const steps = [
        { n: "01", title: step1Title, text: step1Text },
        { n: "02", title: step2Title, text: step2Text },
        { n: "03", title: step3Title, text: step3Text },
    ]

    const ac = accentColor

    return (
        <div
            ref={ref}
            className="aboutpage-root"
            style={{
                width: "100%",
                fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
                color: TEXT_PRIMARY,
                boxSizing: "border-box",
            }}
        >
            <div style={{ maxWidth: 1120, margin: "0 auto", padding: "0 20px" }}>

                {/* ═══════════════════════════════════════════════════
                    HERO
                ═══════════════════════════════════════════════════ */}
                <div style={{ padding: "100px 0 64px" }}>
                    <Badge text={heroBadge} accent={ac} inView={inView} delay={0.1} />

                    <div className="aboutpage-hero-layout" style={{
                        display: "flex", gap: "clamp(40px, 6vw, 80px)", alignItems: "flex-start",
                    }}>
                        <motion.h1
                            initial={{ opacity: 0, y: 40 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.7, delay: 0.2 }}
                            style={{
                                fontSize: "clamp(36px, 5.5vw, 72px)", fontWeight: 800,
                                lineHeight: 1.08, letterSpacing: "-0.03em", margin: 0,
                                flex: "1 1 55%", minWidth: 0,
                            }}
                        >
                            {heroTitle}{" "}<span style={{ color: ac }}>{heroAccent}</span>
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.7, delay: 0.45 }}
                            style={{
                                fontSize: "clamp(15px, 1.5vw, 18px)", color: TEXT_SECONDARY,
                                lineHeight: 1.7, margin: 0, flex: "1 1 40%", maxWidth: 480,
                                paddingTop: "clamp(4px, 1vw, 16px)",
                            }}
                        >
                            {heroText}
                        </motion.p>
                    </div>

                    <motion.div
                        initial={{ scaleX: 0 }}
                        animate={inView ? { scaleX: 1 } : {}}
                        transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
                        style={{
                            width: "100%", height: 1, marginTop: 56,
                            background: `linear-gradient(90deg, ${ac}44, rgba(255,255,255,0.06), transparent)`,
                            transformOrigin: "left",
                        }}
                    />
                </div>

                {/* ═══════════════════════════════════════════════════
                    VALUES GRID
                ═══════════════════════════════════════════════════ */}
                <div className="aboutpage-values-grid" style={{
                    display: "grid", gridTemplateColumns: "repeat(3, 1fr)",
                    gap: 20, paddingBottom: 64,
                }}>
                    {values.map((card, i) => {
                        const Icon = VAL_ICONS[i]
                        return (
                            <motion.div
                                key={card.title}
                                initial={{ opacity: 0, y: 40 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: 0.3 + i * 0.15, type: "spring", stiffness: 120, damping: 18 }}
                                whileHover={{ y: -6, borderColor: CARD_BORDER_HOVER, backgroundColor: CARD_BG_HOVER, transition: { duration: 0.25 } }}
                                style={{
                                    background: CARD_BG, border: `1px solid ${CARD_BORDER}`,
                                    borderRadius: RADIUS, padding: "clamp(28px, 3vw, 40px)",
                                    display: "flex", flexDirection: "column", gap: 20,
                                    position: "relative", overflow: "hidden", cursor: "default",
                                }}
                            >
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.6 }}
                                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                                    transition={{ delay: 0.5 + i * 0.15, type: "spring", stiffness: 200 }}
                                    style={{
                                        width: 52, height: 52, borderRadius: 14,
                                        background: ACCENT_DIM, border: "1px solid rgba(30,212,60,0.12)",
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                    }}
                                >
                                    <Icon color={ac} />
                                </motion.div>
                                <h3 style={{ fontSize: "clamp(17px, 2vw, 21px)", fontWeight: 700, lineHeight: 1.3, margin: 0 }}>{card.title}</h3>
                                <p style={{ fontSize: "clamp(13px, 1.3vw, 15px)", color: TEXT_SECONDARY, lineHeight: 1.65, margin: 0 }}>{card.text}</p>
                                <div style={{
                                    position: "absolute", top: -40, right: -40, width: 120, height: 120,
                                    borderRadius: "50%", background: "radial-gradient(circle, rgba(30,212,60,0.04) 0%, transparent 70%)", pointerEvents: "none",
                                }} />
                            </motion.div>
                        )
                    })}
                </div>

                {/* ═══════════════════════════════════════════════════
                    TEAM / FOUNDER SPOTLIGHT
                ═══════════════════════════════════════════════════ */}
                <div style={{ paddingBottom: 64 }}>

                    {/* Michal - Founder (featured card) */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        style={{
                            background: CARD_BG, border: `1px solid ${CARD_BORDER}`, borderRadius: RADIUS,
                            padding: "clamp(32px, 4vw, 56px)", position: "relative", overflow: "hidden",
                            marginBottom: 20,
                        }}
                    >
                        <div className="aboutpage-founder-layout" style={{
                            display: "flex", gap: "clamp(32px, 4vw, 56px)", alignItems: "flex-start", marginBottom: 36,
                        }}>
                            {/* Avatar */}
                            <motion.div
                                initial={{ opacity: 0, scale: 0.7 }}
                                animate={inView ? { opacity: 1, scale: 1 } : {}}
                                transition={{ delay: 0.4, type: "spring", stiffness: 160, damping: 18 }}
                                style={{
                                    flexShrink: 0, width: 110, height: 110, borderRadius: "50%",
                                    background: `linear-gradient(135deg, ${ACCENT_DIM}, rgba(255,255,255,0.03))`,
                                    border: "2px solid rgba(30,212,60,0.2)",
                                    display: "flex", alignItems: "center", justifyContent: "center", position: "relative",
                                }}
                            >
                                <span style={{ fontSize: 32, fontWeight: 800, color: ac, letterSpacing: "-0.02em" }}>{founderInitials}</span>
                                <div style={{ position: "absolute", inset: -8, borderRadius: "50%", border: "1px solid rgba(30,212,60,0.08)", pointerEvents: "none" }} />
                            </motion.div>

                            <div style={{ flex: 1, minWidth: 0 }}>
                                <Badge text={founderBadge} accent={ac} inView={inView} delay={0.3} />
                                <motion.h2
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={inView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: 0.45, duration: 0.6 }}
                                    style={{
                                        fontSize: "clamp(26px, 3.5vw, 40px)", fontWeight: 800,
                                        lineHeight: 1.15, margin: 0, marginBottom: 14, letterSpacing: "-0.02em",
                                    }}
                                >
                                    {founderName}
                                </motion.h2>
                                <motion.p
                                    initial={{ opacity: 0, y: 14 }}
                                    animate={inView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: 0.6, duration: 0.6 }}
                                    style={{
                                        fontSize: "clamp(14px, 1.4vw, 16px)", color: TEXT_SECONDARY,
                                        lineHeight: 1.7, margin: 0, maxWidth: 600,
                                    }}
                                >
                                    {founderBio}
                                </motion.p>
                            </div>
                        </div>

                        {/* Stats (3 columns) */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.8, duration: 0.6 }}
                            className="aboutpage-stats"
                            style={{
                                display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16,
                                borderTop: `1px solid ${CARD_BORDER}`, paddingTop: 28,
                            }}
                        >
                            {stats.map((st) => (
                                <div key={st.l} style={{ textAlign: "center" }}>
                                    <div style={{
                                        fontSize: "clamp(22px, 3vw, 34px)", fontWeight: 800,
                                        fontFeatureSettings: "'tnum'", color: ac, lineHeight: 1.2, letterSpacing: "-0.02em",
                                    }}>
                                        {st.v}{st.s}
                                    </div>
                                    <div style={{
                                        fontSize: 11, fontWeight: 500, color: TEXT_TERTIARY,
                                        textTransform: "uppercase" as const, letterSpacing: "0.08em", marginTop: 5,
                                    }}>
                                        {st.l}
                                    </div>
                                </div>
                            ))}
                        </motion.div>

                        <div style={{
                            position: "absolute", top: -80, right: -80, width: 240, height: 240, borderRadius: "50%",
                            background: "radial-gradient(circle, rgba(30,212,60,0.05) 0%, transparent 70%)", pointerEvents: "none",
                        }} />
                    </motion.div>

                    {/* Team members row (2 cards) */}
                    <div className="aboutpage-team-grid" style={{
                        display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20,
                    }}>
                        <TeamCard
                            badge={member2Badge} name={member2Name} initials={member2Initials}
                            bio={member2Bio} accent={ac} inView={inView} delay={0.4}
                        />
                        <TeamCard
                            badge={member3Badge} name={member3Name} initials={member3Initials}
                            bio={member3Bio} accent={ac} inView={inView} delay={0.55}
                        />
                    </div>
                </div>

                {/* ═══════════════════════════════════════════════════
                    PROCESS
                ═══════════════════════════════════════════════════ */}
                <div style={{ paddingBottom: 80 }}>
                    <div style={{ marginBottom: 40 }}>
                        <Badge text={processBadge} accent={ac} inView={inView} delay={0.1} />
                        <motion.h2
                            initial={{ opacity: 0, y: 24 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            style={{
                                fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 800,
                                lineHeight: 1.1, margin: 0, letterSpacing: "-0.03em",
                            }}
                        >
                            {processTitle}
                        </motion.h2>
                    </div>

                    <div className="aboutpage-process-grid" style={{
                        display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, position: "relative",
                    }}>
                        {/* Connecting line */}
                        <motion.div
                            initial={{ scaleX: 0 }}
                            animate={inView ? { scaleX: 1 } : {}}
                            transition={{ duration: 1.5, delay: 0.6, ease: "easeOut" }}
                            className="aboutpage-process-line"
                            style={{
                                position: "absolute", top: 44, left: "10%", right: "10%", height: 1,
                                background: `linear-gradient(90deg, transparent, ${ac}33, ${ac}33, transparent)`,
                                transformOrigin: "left", zIndex: 0, pointerEvents: "none",
                            }}
                        />

                        {steps.map((step, i) => (
                            <motion.div
                                key={step.n}
                                initial={{ opacity: 0, y: 40 }}
                                animate={inView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.6, delay: 0.35 + i * 0.2, type: "spring", stiffness: 120, damping: 18 }}
                                style={{
                                    background: CARD_BG, border: `1px solid ${CARD_BORDER}`,
                                    borderRadius: RADIUS, padding: "clamp(28px, 3vw, 40px)",
                                    display: "flex", flexDirection: "column", gap: 18,
                                    position: "relative", zIndex: 1, overflow: "hidden",
                                }}
                            >
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.5 }}
                                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                                    transition={{ delay: 0.6 + i * 0.2, type: "spring", stiffness: 200 }}
                                    style={{
                                        width: 52, height: 52, borderRadius: 14,
                                        background: ACCENT_DIM, border: "1px solid rgba(30,212,60,0.12)",
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                    }}
                                >
                                    <span style={{ fontSize: 18, fontWeight: 800, color: ac, fontFeatureSettings: "'tnum'" }}>{step.n}</span>
                                </motion.div>
                                <h3 style={{ fontSize: "clamp(17px, 2vw, 21px)", fontWeight: 700, lineHeight: 1.3, margin: 0 }}>{step.title}</h3>
                                <p style={{ fontSize: "clamp(13px, 1.3vw, 15px)", color: TEXT_SECONDARY, lineHeight: 1.65, margin: 0 }}>{step.text}</p>
                                <div style={{
                                    position: "absolute", bottom: -30, right: -30, width: 100, height: 100, borderRadius: "50%",
                                    background: "radial-gradient(circle, rgba(30,212,60,0.04) 0%, transparent 70%)", pointerEvents: "none",
                                }} />
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>

            {/* ─── Responsive CSS ─── */}
            <style>{`
                /* Tablet (810-1199px) */
                @media (max-width: 1199px) and (min-width: 810px) {
                    .aboutpage-root > div { padding: 0 40px !important; }
                }
                /* Phone (<=809px) */
                @media (max-width: 809px) {
                    .aboutpage-root > div { padding: 0 16px !important; }
                    .aboutpage-hero-layout {
                        flex-direction: column !important;
                        gap: 20px !important;
                    }
                    .aboutpage-values-grid,
                    .aboutpage-process-grid {
                        grid-template-columns: 1fr !important;
                    }
                    .aboutpage-founder-layout {
                        flex-direction: column !important;
                        align-items: center !important;
                        text-align: center !important;
                    }
                    .aboutpage-stats {
                        grid-template-columns: repeat(3, 1fr) !important;
                    }
                    .aboutpage-team-grid {
                        grid-template-columns: 1fr !important;
                    }
                    .aboutpage-process-line {
                        display: none !important;
                    }
                }
            `}</style>
        </div>
    )
}

// ─── Framer Property Controls ────────────────────────────────────────
addPropertyControls(AboutPage, {
    accentColor: { type: ControlType.Color, title: "Accent Color", defaultValue: ACCENT },

    // ── Hero ──
    heroBadge: { type: ControlType.String, title: "Hero \u00b7 \u0160t\u00edtek", defaultValue: "O\u00A0n\u00e1s" },
    heroTitle: { type: ControlType.String, title: "Hero \u00b7 Nadpis", defaultValue: "Co n\u00e1s \u017eene k" },
    heroAccent: { type: ControlType.String, title: "Hero \u00b7 Accent slovo", defaultValue: "v\u00fdsledk\u016fm" },
    heroText: { type: ControlType.String, title: "Hero \u00b7 Popis", defaultValue: "Jsme t\u00fdm specialist\u016f na v\u00fdkonnostn\u00ed marketing, akvizici u\u017eivatel\u016f a\u00A0webov\u00fd v\u00fdvoj. Nehon\u00edme trendy. Stav\u00edme syst\u00e9my, kter\u00e9 p\u0159in\u00e1\u0161ej\u00ed m\u011b\u0159itelnou n\u00e1vratnost." },

    // ── Hodnoty ──
    val1Title: { type: ControlType.String, title: "Hodnota 1 \u00b7 Nadpis", defaultValue: "Data nad dojmy" },
    val1Text: { type: ControlType.String, title: "Hodnota 1 \u00b7 Text", defaultValue: "Ka\u017edou kampa\u0148 \u0159\u00edd\u00edme podle re\u00e1ln\u00fdch \u010d\u00edsel. Neexistuje u\u00A0n\u00e1s mysl\u00edme si, jen data ukazuj\u00ed." },
    val2Title: { type: ControlType.String, title: "Hodnota 2 \u00b7 Nadpis", defaultValue: "Partnerstv\u00ed, ne\u00A0dod\u00e1vka" },
    val2Text: { type: ControlType.String, title: "Hodnota 2 \u00b7 Text", defaultValue: "Nebereme se jako extern\u00ed agentura. Fungujeme jako sou\u010d\u00e1st va\u0161eho t\u00fdmu se\u00A0stejn\u00fdm c\u00edlem i\u00A0odpov\u011bdnost\u00ed za\u00A0v\u00fdsledek." },
    val3Title: { type: ControlType.String, title: "Hodnota 3 \u00b7 Nadpis", defaultValue: "V\u0161e pod jednou st\u0159echou" },
    val3Text: { type: ControlType.String, title: "Hodnota 3 \u00b7 Text", defaultValue: "Od PPC kampan\u00ed p\u0159es grafiku reklam a\u017e po\u00A0v\u00fdvoj web\u016f. \u017d\u00e1dn\u00e9 p\u0159ehazov\u00e1n\u00ed mezi dodavateli." },

    // ── Zakladatel ──
    founderBadge: { type: ControlType.String, title: "Zakladatel \u00b7 \u0160t\u00edtek", defaultValue: "Zakladatel" },
    founderName: { type: ControlType.String, title: "Zakladatel \u00b7 Jm\u00e9no", defaultValue: "Michal R." },
    founderInitials: { type: ControlType.String, title: "Zakladatel \u00b7 Inici\u00e1ly", defaultValue: "MR" },
    founderBio: { type: ControlType.String, title: "Zakladatel \u00b7 Bio", defaultValue: "MRGrowth jsem zalo\u017eil s\u00A0jedn\u00edm c\u00edlem. P\u0159in\u00e9st do\u00A0\u010desk\u00e9ho marketingu p\u0159\u00edstup zalo\u017een\u00fd na\u00A0datech a\u00A0re\u00e1ln\u00e9 n\u00e1vratnosti." },
    stat1Val: { type: ControlType.Number, title: "Stat 1 \u00b7 \u010c\u00edslo", defaultValue: 3 },
    stat1Suffix: { type: ControlType.String, title: "Stat 1 \u00b7 Suffix", defaultValue: " mil. K\u010d+" },
    stat1Label: { type: ControlType.String, title: "Stat 1 \u00b7 Label", defaultValue: "M\u011bs\u00ed\u010dn\u00ed rozpo\u010det" },
    stat2Val: { type: ControlType.Number, title: "Stat 2 \u00b7 \u010c\u00edslo", defaultValue: 41 },
    stat2Suffix: { type: ControlType.String, title: "Stat 2 \u00b7 Suffix", defaultValue: "+" },
    stat2Label: { type: ControlType.String, title: "Stat 2 \u00b7 Label", defaultValue: "Aktivn\u00edch trh\u016f" },
    stat3Val: { type: ControlType.Number, title: "Stat 3 \u00b7 \u010c\u00edslo", defaultValue: 20 },
    stat3Suffix: { type: ControlType.String, title: "Stat 3 \u00b7 Suffix", defaultValue: "+" },
    stat3Label: { type: ControlType.String, title: "Stat 3 \u00b7 Label", defaultValue: "Vyvinut\u00fdch web\u016f" },

    // ── \u010clen 2 ──
    member2Badge: { type: ControlType.String, title: "\u010clen 2 \u00b7 \u0160t\u00edtek", defaultValue: "Mark\u00e9t\u00e9rka" },
    member2Name: { type: ControlType.String, title: "\u010clen 2 \u00b7 Jm\u00e9no", defaultValue: "Vla\u010fka" },
    member2Initials: { type: ControlType.String, title: "\u010clen 2 \u00b7 Inici\u00e1ly", defaultValue: "VL" },
    member2Bio: { type: ControlType.String, title: "\u010clen 2 \u00b7 Bio", defaultValue: "Vla\u010fka m\u00e1 na starosti v\u00fdkonnostn\u00ed marketing a\u00A0strategii kampan\u00ed. Zam\u011b\u0159uje se na maxim\u00e1ln\u00ed efektivitu ka\u017ed\u00e9 investovan\u00e9 koruny." },

    // ── \u010clen 3 ──
    member3Badge: { type: ControlType.String, title: "\u010clen 3 \u00b7 \u0160t\u00edtek", defaultValue: "Web Developer" },
    member3Name: { type: ControlType.String, title: "\u010clen 3 \u00b7 Jm\u00e9no", defaultValue: "David" },
    member3Initials: { type: ControlType.String, title: "\u010clen 3 \u00b7 Inici\u00e1ly", defaultValue: "DA" },
    member3Bio: { type: ControlType.String, title: "\u010clen 3 \u00b7 Bio", defaultValue: "David stoj\u00ed za tvorbou a\u00A0v\u00fdvojem v\u0161ech klientsk\u00fdch web\u016f. Stav\u00ed modern\u00ed, rychl\u00e9 a\u00A0konverzn\u011b optimalizovan\u00e9 str\u00e1nky." },

    // ── Proces ──
    processBadge: { type: ControlType.String, title: "Proces \u00b7 \u0160t\u00edtek", defaultValue: "N\u00e1\u0161 p\u0159\u00edstup" },
    processTitle: { type: ControlType.String, title: "Proces \u00b7 Nadpis", defaultValue: "Jak pracujeme" },
    step1Title: { type: ControlType.String, title: "Krok 1 \u00b7 Nadpis", defaultValue: "Audit a\u00A0anal\u00fdza" },
    step1Text: { type: ControlType.String, title: "Krok 1 \u00b7 Text", defaultValue: "Projdeme va\u0161e sou\u010dasn\u00e9 kan\u00e1ly, data a\u00A0c\u00edle. \u0158ekneme v\u00e1m, kde vid\u00edme nejv\u011bt\u0161\u00ed potenci\u00e1l." },
    step2Title: { type: ControlType.String, title: "Krok 2 \u00b7 Nadpis", defaultValue: "Strategie a\u00A0nasazen\u00ed" },
    step2Text: { type: ControlType.String, title: "Krok 2 \u00b7 Text", defaultValue: "Postav\u00edme pl\u00e1n na m\u00edru a\u00A0spust\u00edme prvn\u00ed kampan\u011b. V\u0161e m\u011b\u0159\u00edme od\u00A0prvn\u00edho dne." },
    step3Title: { type: ControlType.String, title: "Krok 3 \u00b7 Nadpis", defaultValue: "Optimalizace a\u00A0\u0161k\u00e1lov\u00e1n\u00ed" },
    step3Text: { type: ControlType.String, title: "Krok 3 \u00b7 Text", defaultValue: "Pr\u016fb\u011b\u017en\u011b lad\u00edme, \u0161k\u00e1lujeme co funguje, zastavujeme co\u00A0ne. Transparentn\u00ed reporting ka\u017ed\u00fd t\u00fdden." },
})

export default AboutPage
