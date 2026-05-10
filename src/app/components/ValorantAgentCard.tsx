import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
} from "motion/react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import valorantLogo from "figma:asset/f65c9334a40c56396ed62b6e470ea6c9ff48cf1b.png";
import jettImage from "figma:asset/599a4dae5d954d64e9abc13f6e5f98a7106d9b9f.png";
import reynaImage from "figma:asset/1486e466fff1c4a3eca7ceefb8babdb99e1b1e93.png";

/* ─────────────────────── Agent data ─────────────────────── */
const AGENTS = [
  {
    id: "jett",
    name: "JETT",
    role: "Duelist",
    origin: "South Korea",
    description:
      "Representing her home country of South Korea, Jett's agile and evasive fighting style lets her take risks no other agent can. She runs circles around every skirmish, cutting enemies before they even know she's there.",
    abilities: ["Cloudburst", "Updraft", "Tailwind", "Blade Storm"],
    accent: "#FF4655",
    image: jettImage,
    tag: "ACT III • EPISODE 9",
    stats: [
      { label: "ABILITY", value: "WIND" },
      { label: "RANK",    value: "#001" },
      { label: "WIN RATE", value: "62%" },
    ],
    leftBg: "#f0f0f0",
    nameColor: "#FF4655",
    roleColor: "#FF4655",
    textSecondary: "rgba(0,0,0,0.65)",
    textMuted: "rgba(0,0,0,0.38)",
    textDesc: "rgba(0,0,0,0.52)",
    borderColor: "rgba(0,0,0,0.12)",
    socialColor: "rgba(0,0,0,0.38)",
    watermarkColor: "rgba(0,0,0,0.04)",
    tagBorder: "rgba(0,0,0,0.12)",
    tagColor: "rgba(0,0,0,0.32)",
    darkPanelBg: "linear-gradient(135deg,#08080f 0%,#0f0d1a 45%,#0d0010 100%)",
    panelGlow: "radial-gradient(ellipse at 65% 40%,rgba(0,180,255,.07) 0%,transparent 55%),radial-gradient(ellipse at 75% 72%,rgba(255,70,84,.09) 0%,transparent 50%)",
    wedgeColor: "#FF4655",
    charGlow: "radial-gradient(ellipse at 50% 62%,rgba(0,200,255,.2) 0%,rgba(255,70,84,.08) 42%,transparent 68%)",
    groundGlow: "radial-gradient(ellipse at center,rgba(0,200,255,.32) 0%,transparent 70%)",
    charShadow: "drop-shadow(-14px 0 28px rgba(0,200,255,.28)) drop-shadow(0 18px 38px rgba(0,0,0,.38))",
    charShadowHover: "drop-shadow(-20px 0 40px rgba(0,200,255,.55)) drop-shadow(0 28px 48px rgba(0,0,0,.48)) brightness(1.08) contrast(1.04)",
    boundaryGlow: "linear-gradient(180deg,transparent 5%,rgba(255,70,84,.45) 30%,rgba(0,200,255,.38) 70%,transparent 95%)",
    particleA: "rgba(0,210,255,.75)",
    particleB: "rgba(255,70,84,.65)",
    glowA: "0 0 5px rgba(0,210,255,.95)",
    glowB: "0 0 5px rgba(255,70,84,.85)",
    logoFilter: "brightness(0) saturate(100%)",
  },
  {
    id: "reyna",
    name: "REYNA",
    role: "Duelist",
    origin: "Mexico",
    description:
      "Forged in the ancient darkness, Reyna dominates single-combat, popping off with each kill. She devours the life essence of her prey, healing from kills and phasing out to become invincible. Her power grows stronger with every soul consumed.",
    abilities: ["Leer", "Devour", "Dismiss", "Empress"],
    accent: "#C840FF",
    image: reynaImage,
    tag: "ACT I • EPISODE 1",
    stats: [
      { label: "ABILITY", value: "SOUL" },
      { label: "RANK",    value: "#002" },
      { label: "WIN RATE", value: "58%" },
    ],
    leftBg: "#0a0010",
    nameColor: "#D060FF",
    roleColor: "#C840FF",
    textSecondary: "rgba(255,255,255,0.82)",
    textMuted: "rgba(255,255,255,0.32)",
    textDesc: "rgba(255,255,255,0.52)",
    borderColor: "rgba(255,255,255,0.10)",
    socialColor: "rgba(255,255,255,0.32)",
    watermarkColor: "rgba(255,255,255,0.03)",
    tagBorder: "rgba(255,255,255,0.10)",
    tagColor: "rgba(255,255,255,0.28)",
    darkPanelBg: "linear-gradient(135deg,#0d0012 0%,#1a0d22 45%,#0e0016 100%)",
    panelGlow: "radial-gradient(ellipse at 65% 40%,rgba(180,0,255,.13) 0%,transparent 55%),radial-gradient(ellipse at 75% 72%,rgba(255,40,160,.09) 0%,transparent 50%)",
    wedgeColor: "#C840FF",
    charGlow: "radial-gradient(ellipse at 50% 62%,rgba(200,64,255,.24) 0%,rgba(255,40,160,.1) 42%,transparent 68%)",
    groundGlow: "radial-gradient(ellipse at center,rgba(200,64,255,.38) 0%,transparent 70%)",
    charShadow: "drop-shadow(-14px 0 28px rgba(180,0,255,.35)) drop-shadow(0 18px 38px rgba(0,0,0,.25))",
    charShadowHover: "drop-shadow(-20px 0 42px rgba(180,0,255,.62)) drop-shadow(0 28px 48px rgba(0,0,0,.35)) brightness(1.1) contrast(1.05) saturate(1.08)",
    boundaryGlow: "linear-gradient(180deg,transparent 5%,rgba(200,64,255,.55) 30%,rgba(255,40,160,.38) 70%,transparent 95%)",
    particleA: "rgba(200,64,255,.82)",
    particleB: "rgba(255,40,160,.72)",
    glowA: "0 0 5px rgba(200,64,255,.95)",
    glowB: "0 0 5px rgba(255,40,160,.9)",
    logoFilter: "brightness(0) invert(1) opacity(.7)",
  },
];

/* ─────────────────────── Stable particles ─────────────────────── */
const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  id: i,
  left: 5 + (i * 6.5) % 90,
  top:  3 + (i * 7.1) % 92,
  size: 1.2 + (i % 3) * 0.7,
  dur:  3.2 + (i % 4) * 0.9,
  delay: (i % 5) * 0.65,
}));

const socialIcons = [
  { label: "Facebook",  path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" },
  { label: "Instagram", path: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9A5.5 5.5 0 0 1 16.5 22h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2z" },
  { label: "X",         path: "M4 4l16 16M20 4L4 20" },
  { label: "YouTube",   path: "M22.54 6.42a2.78 2.78 0 0 0-1.95-1.97C18.88 4 12 4 12 4s-6.88 0-8.59.45A2.78 2.78 0 0 0 1.46 6.42 29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.95 1.97C5.12 20 12 20 12 20s6.88 0 8.59-.45a2.78 2.78 0 0 0 1.95-1.97A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z" },
];

/* ─────────────────────── Component ─────────────────────── */
export function ValorantAgentCard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted]       = useState(false);
  const [activeAgent, setActiveAgent] = useState(0);
  const [hoveredId, setHoveredId]   = useState<string | null>(null);

  useEffect(() => { setMounted(true); }, []);

  /* ── Scroll tracking ── */
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  /* ── Raw transforms ── */
  // Jett exits diagonally bottom-left: scroll 0.18 → 0.54
  const jettOpacity      = useTransform(scrollYProgress, [0.18, 0.50], [1, 0]);
  const jettCharXRaw     = useTransform(scrollYProgress, [0.18, 0.54], [0, -300]);
  const jettCharYRaw     = useTransform(scrollYProgress, [0.18, 0.54], [0,  130]);
  const jettCharScaleRaw = useTransform(scrollYProgress, [0.18, 0.54], [1, 0.95]);
  const jettContentXRaw  = useTransform(scrollYProgress, [0.22, 0.52], [0, -140]);
  const jettContentYRaw  = useTransform(scrollYProgress, [0.22, 0.52], [0,   70]);

  // Reyna enters right→center (no diagonal — clean contrast with Jett's exit)
  const reynaOpacity     = useTransform(scrollYProgress, [0.46, 0.75], [0, 1]);
  const reynaCharXRaw    = useTransform(scrollYProgress, [0.44, 0.74], [280, 0]);
  const reynaCharYRaw    = useTransform(scrollYProgress, [0.44, 0.74], [0, 0]);   // neutral
  const reynaCharScaleRaw= useTransform(scrollYProgress, [0.44, 0.74], [1, 1]);   // neutral
  const reynaContentXRaw = useTransform(scrollYProgress, [0.49, 0.76], [130, 0]);
  const reynaContentYRaw = useTransform(scrollYProgress, [0.49, 0.76], [0, 0]);   // neutral

  /* ── Spring smoothing — Y uses softer spring for a gravity-like drop feel ── */
  const SPRING   = { stiffness: 52, damping: 16, restDelta: 0.001 } as const;
  const SPRING_Y = { stiffness: 44, damping: 15, restDelta: 0.001 } as const; // softer → heavier drop
  const SPRING_C = { ...SPRING, stiffness: 62, damping: 18 }; // content (slightly snappier)

  const jettCharX    = useSpring(jettCharXRaw,     SPRING);
  const jettCharY    = useSpring(jettCharYRaw,     SPRING_Y);
  const jettCharScale= useSpring(jettCharScaleRaw, { stiffness: 48, damping: 16 });
  const jettContentX = useSpring(jettContentXRaw,  SPRING_C);
  const jettContentY = useSpring(jettContentYRaw,  { ...SPRING_Y, stiffness: 50 });

  const reynaCharX    = useSpring(reynaCharXRaw,    SPRING);
  const reynaCharY    = useSpring(reynaCharYRaw,    SPRING_Y);
  const reynaCharScale= useSpring(reynaCharScaleRaw,{ stiffness: 48, damping: 16 });
  const reynaContentX = useSpring(reynaContentXRaw, SPRING_C);
  const reynaContentY = useSpring(reynaContentYRaw, { ...SPRING_Y, stiffness: 50 });

  /* ── Scroll hint opacity (fades away early) ── */
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);

  /* ── Active agent tracker ── */
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActiveAgent(v >= 0.5 ? 1 : 0);
  });

  /* ── Dot click → smooth scroll ── */
  const scrollToAgent = (index: number) => {
    const el = containerRef.current;
    if (!el) return;
    const scrollable = el.offsetHeight - window.innerHeight;
    const target = index === 0 ? scrollable * 0.05 : scrollable * 0.88;
    window.scrollTo({ top: el.offsetTop + target, behavior: "smooth" });
  };

  /* ── Render one agent's complete visual layer ── */
  const renderLayer = (
    agentIndex: number,
    opacity: ReturnType<typeof useTransform>,
    charX: ReturnType<typeof useSpring>,
    charY: ReturnType<typeof useSpring>,
    charScale: ReturnType<typeof useSpring>,
    contentX: ReturnType<typeof useSpring>,
    contentY: ReturnType<typeof useSpring>,
  ) => {
    const ag     = AGENTS[agentIndex];
    const isHovered = hoveredId === ag.id;

    return (
      <motion.div
        key={ag.id}
        className="absolute inset-0"
        style={{ opacity, pointerEvents: agentIndex === activeAgent ? "auto" : "none" }}
      >
        {/* Left background */}
        <div className="absolute inset-0" style={{ background: ag.leftBg }} />

        {/* Watermark name */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: "50%", left: "2%",
            transform: "translateY(-52%)",
            fontFamily: "'Orbitron', sans-serif",
            fontSize: "clamp(80px,14vw,180px)",
            fontWeight: 900,
            color: ag.watermarkColor,
            letterSpacing: "0.04em",
            lineHeight: 1,
            userSelect: "none",
            whiteSpace: "nowrap",
            zIndex: 1,
          }}
        >
          {ag.name}
        </div>

        {/* Dark right panel */}
        <div
          className="absolute top-0 right-0 h-full"
          style={{
            width: "72%", zIndex: 10,
            background: ag.darkPanelBg,
            clipPath: "polygon(14% 0%,100% 0%,100% 100%,0% 100%)",
          }}
        >
          <div className="absolute inset-0 pointer-events-none" style={{ background: ag.panelGlow }} />
          <div
            className="absolute inset-0 pointer-events-none opacity-20"
            style={{ backgroundImage: "repeating-linear-gradient(45deg,transparent,transparent 60px,rgba(255,255,255,.012) 60px,rgba(255,255,255,.012) 61px)" }}
          />
        </div>

        {/* Accent wedge */}
        <div
          className="absolute top-0 right-0 h-full"
          style={{
            width: "8%", zIndex: 20,
            background: ag.wedgeColor,
            clipPath: "polygon(40% 0%,100% 0%,100% 100%,0% 100%)",
          }}
        >
          <div className="absolute inset-0" style={{ background: "linear-gradient(180deg,rgba(255,255,255,.1) 0%,transparent 50%,rgba(0,0,0,.22) 100%)" }} />
        </div>

        {/* Particles */}
        <div className="absolute pointer-events-none" style={{ left: "35%", right: "8%", top: 0, bottom: 0, overflow: "hidden", zIndex: 22 }}>
          {PARTICLES.map((p) => (
            <motion.div
              key={p.id}
              className="absolute rounded-full"
              style={{
                width: p.size, height: p.size,
                left: `${p.left}%`, top: `${p.top}%`,
                background: p.id % 2 === 0 ? ag.particleA : ag.particleB,
                boxShadow: p.id % 2 === 0 ? ag.glowA : ag.glowB,
              }}
              animate={{ y: [0, -26, 0], opacity: [0.18, 0.82, 0.18] }}
              transition={{ duration: p.dur, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
            />
          ))}
        </div>

        {/* Boundary glow line */}
        <div
          className="absolute pointer-events-none"
          style={{
            top: 0, left: "28.5%", width: 2, height: "100%",
            background: ag.boundaryGlow,
            transform: "skewX(-8deg)", filter: "blur(1px)", zIndex: 25,
          }}
        />

        {/* ── CHARACTER (deep spring-driven X + opacity) ── */}
        <motion.div
          className="absolute"
          style={{
            bottom: 0, left: "28%",
            width: "clamp(380px,46vw,700px)",
            height: "clamp(400px,90vh,820px)",
            x: charX, y: charY, scale: charScale, zIndex: 40,
          }}
          onHoverStart={() => setHoveredId(ag.id)}
          onHoverEnd={() => setHoveredId(null)}
        >
          {/* Glow halo */}
          <motion.div
            className="absolute inset-0 pointer-events-none"
            style={{ background: ag.charGlow, filter: "blur(32px)" }}
            animate={isHovered ? { opacity: [0.8,1,0.8], scale: 1.06 } : { opacity: [0.45,0.72,0.45], scale: 1 }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          />
          {/* Image */}
          <ImageWithFallback
            src={ag.image}
            alt={ag.name}
            className="relative w-full h-full"
            style={{
              objectFit: "contain",
              objectPosition: "center bottom",
              filter: isHovered ? ag.charShadowHover : ag.charShadow,
              transition: "filter 0.5s ease",
            }}
          />
          {/* Ground glow */}
          <motion.div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none"
            style={{ width: "70%", height: 60, background: ag.groundGlow, filter: "blur(18px)" }}
            animate={isHovered ? { opacity: [0.7,1,0.7], scaleX: 1.18 } : { opacity: [0.28,0.55,0.28], scaleX: 1 }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>

        {/* ── LEFT CONTENT (slightly delayed X for parallax depth) ── */}
        <motion.div
          className="absolute flex flex-col justify-between"
          style={{
            top: 0, left: 0, width: "38%", height: "100%",
            padding: "80px 0 32px 36px",
            x: contentX, y: contentY, zIndex: 30,
          }}
        >
          <div />
          {/* Main content */}
          <div>
            {/* Breadcrumb */}
            <div className="flex items-center gap-1 mb-5">
              <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 12, color: ag.textMuted, letterSpacing: "0.03em" }}>Home</span>
              <span style={{ color: ag.textMuted, fontSize: 12 }}> / </span>
              <span style={{ fontFamily: "'Inter',sans-serif", fontSize: 12, color: ag.textSecondary, fontWeight: 600, letterSpacing: "0.03em" }}>Characters</span>
            </div>
            {/* Role */}
            <div className="flex items-center gap-2 mb-3">
              <div style={{ width: 24, height: 3, borderRadius: 2, background: ag.roleColor }} />
              <span style={{ fontFamily: "'Barlow Condensed',sans-serif", fontSize: 11, letterSpacing: "0.3em", fontWeight: 700, color: ag.roleColor, textTransform: "uppercase" }}>
                {ag.role} · {ag.origin}
              </span>
            </div>
            {/* Name */}
            <h1 style={{
              fontFamily: "'Barlow Condensed',sans-serif",
              fontSize: "clamp(42px,6vw,76px)", fontWeight: 900,
              color: ag.nameColor, lineHeight: 0.92,
              letterSpacing: "-0.01em", textTransform: "uppercase",
              textShadow: ag.id === "reyna" ? "0 0 40px rgba(200,64,255,.35)" : "none",
              marginBottom: 18,
            }}>
              {ag.name}
            </h1>
            {/* Tag */}
            <div className="flex items-center gap-2 mb-5">
              <span style={{
                fontFamily: "'Barlow Condensed',sans-serif", fontSize: 10,
                letterSpacing: "0.25em", fontWeight: 600,
                color: ag.tagColor, textTransform: "uppercase",
                padding: "3px 10px", border: `1px solid ${ag.tagBorder}`, borderRadius: 100,
              }}>
                {ag.tag}
              </span>
            </div>
            {/* Description */}
            <p style={{ fontFamily: "'Inter',sans-serif", fontSize: 13, color: ag.textDesc, lineHeight: 1.72, maxWidth: 320, marginBottom: 24 }}>
              {ag.description}
            </p>
            {/* Abilities */}
            <div className="flex flex-wrap gap-2">
              {ag.abilities.map((ab, i) => (
                <motion.span
                  key={ab}
                  whileHover={{ scale: 1.06 }}
                  style={{
                    fontFamily: "'Barlow Condensed',sans-serif",
                    fontSize: 10, letterSpacing: "0.18em", fontWeight: 700,
                    textTransform: "uppercase",
                    color: i === ag.abilities.length - 1 ? ag.accent : ag.textMuted,
                    padding: "4px 12px", borderRadius: 6,
                    border: i === ag.abilities.length - 1 ? `1px solid ${ag.accent}66` : `1px solid ${ag.borderColor}`,
                    background: i === ag.abilities.length - 1 ? `${ag.accent}12` : "transparent",
                    cursor: "default", transition: "all 0.2s ease",
                  }}
                >
                  {ab}
                </motion.span>
              ))}
            </div>
          </div>
          {/* Social icons */}
          <div className="flex items-center gap-5">
            {socialIcons.map((icon) => (
              <motion.button
                key={icon.label}
                whileHover={{ scale: 1.18, color: ag.accent }}
                style={{ background: "none", border: "none", cursor: "pointer", color: ag.socialColor, padding: 0, display: "flex", alignItems: "center", transition: "color .25s ease" }}
                aria-label={icon.label}
              >
                <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                  <path d={icon.path} />
                </svg>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* ── STATS ── */}
        <div
          className="absolute flex gap-8"
          style={{ bottom: 32, left: "42%", zIndex: 30 }}
        >
          {ag.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span style={{ fontFamily: "'Barlow Condensed',sans-serif", fontSize: 9, letterSpacing: "0.25em", color: "rgba(255,255,255,.3)", fontWeight: 600, textTransform: "uppercase" }}>
                {stat.label}
              </span>
              <span style={{ fontFamily: "'Barlow Condensed',sans-serif", fontSize: 18, fontWeight: 800, color: "rgba(255,255,255,.85)", letterSpacing: "0.04em" }}>
                {stat.value}
              </span>
            </div>
          ))}
        </div>

        {/* ── VIEW ABILITIES ── */}
        <div className="absolute" style={{ top: 28, right: "11%", zIndex: 30 }}>
          <motion.button
            whileHover={{ boxShadow: `0 0 26px ${ag.accent}99`, background: `${ag.accent}22` }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: "9px 22px", borderRadius: 6,
              border: `1px solid ${ag.accent}80`, background: `${ag.accent}10`,
              cursor: "pointer",
              fontFamily: "'Barlow Condensed',sans-serif",
              fontSize: 11, fontWeight: 700, letterSpacing: "0.25em",
              textTransform: "uppercase", color: ag.accent,
              transition: "all .3s ease",
            }}
          >
            VIEW ABILITIES
          </motion.button>
        </div>
      </motion.div>
    );
  };

  /* ─────────────────────── JSX ─────────────────────── */
  return (
    /* Outer scroll container — 300 vh gives ~200 vh of scroll travel */
    <div ref={containerRef} style={{ height: "300vh", position: "relative" }}>

      {/* Sticky viewport */}
      <div
        className="select-none"
        style={{
          position: "sticky", top: 0,
          height: "100vh", minHeight: 600,
          overflow: "hidden",
          fontFamily: "'Barlow Condensed',sans-serif",
        }}
      >
        {/* ── Agent layers (Reyna below Jett so Jett exits on top) ── */}
        {renderLayer(1, reynaOpacity, reynaCharX, reynaCharY, reynaCharScale, reynaContentX, reynaContentY)}
        {renderLayer(0, jettOpacity,  jettCharX,  jettCharY,  jettCharScale,  jettContentX,  jettContentY)}

        {/* ── SHARED UI (always on top) ── */}

        {/* Valorant logo */}
        <motion.div
          className="absolute z-50"
          style={{ top: 28, left: 36 }}
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: mounted ? 1 : 0, y: mounted ? 0 : -16 }}
          transition={{ duration: 0.7 }}
        >
          {/* Black logo for Jett */}
          <motion.img
            src={valorantLogo} alt="Valorant"
            style={{
              height: 36, objectFit: "contain", position: "absolute",
              filter: "brightness(0) saturate(100%)",
            }}
            animate={{ opacity: activeAgent === 0 ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          />
          {/* Light logo for Reyna */}
          <motion.img
            src={valorantLogo} alt="Valorant"
            style={{
              height: 36, objectFit: "contain",
              filter: "brightness(0) invert(1) opacity(.75)",
            }}
            animate={{ opacity: activeAgent === 1 ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          />
        </motion.div>

        {/* Navigation dots */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
          {AGENTS.map((ag, i) => (
            <motion.div
              key={ag.id}
              className="cursor-pointer"
              whileHover={{ scale: 1.4 }}
              onClick={() => scrollToAgent(i)}
              animate={{
                width: i === activeAgent ? 20 : 6,
                background: i === activeAgent ? "#ffffff" : "rgba(255,255,255,0.3)",
              }}
              transition={{ duration: 0.35 }}
              style={{ height: 3, borderRadius: 2 }}
            />
          ))}
        </div>

        {/* ── Scroll indicator (fades on first scroll) ── */}
        <motion.div
          className="absolute z-50 flex flex-col items-center gap-2"
          style={{
            bottom: 28,
            left: "50%",
            translateX: "-50%",
            opacity: scrollHintOpacity,
            pointerEvents: "none",
          }}
        >
          <span style={{
            fontFamily: "'Barlow Condensed',sans-serif",
            fontSize: 9, letterSpacing: "0.35em", fontWeight: 700,
            color: "rgba(255,255,255,.45)", textTransform: "uppercase",
          }}>
            SCROLL
          </span>
          <motion.div
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          >
            <svg width={18} height={18} viewBox="0 0 24 24" fill="none"
              stroke="rgba(255,255,255,.45)" strokeWidth={1.8}
              strokeLinecap="round" strokeLinejoin="round">
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </motion.div>
        </motion.div>

      </div>
    </div>
  );
}