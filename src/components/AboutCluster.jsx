import {
    ShieldCheck,
    Clock,
    Globe,
    Monitor,
    TrendingUp,
    Building2,
} from "lucide-react";

/* ─────────────────────────────────────────────
   The hex badges that ring the centre piece
───────────────────────────────────────────── */
const HEX_ITEMS = [
    {
        id: "top",
        Icon: Clock,
        label: "15+ Years",
        sub: "In the Field",
        color: "#CC2020",
        bg: "rgba(204,32,32,0.1)",
        pos: { top: "0%", left: "50%", transform: "translateX(-50%)" },
    },
    {
        id: "left",
        Icon: TrendingUp,
        label: "RC 8341363",
        sub: "CAC Registered",
        color: "#102C5E",
        bg: "rgba(16,44,94,0.1)",
        pos: { top: "50%", left: "8%", transform: "translateY(-50%)" },
    },
    {
        id: "right",
        Icon: Globe,
        label: "Benue State",
        sub: "Base of Ops",
        color: "#102C5E",
        bg: "rgba(16,44,94,0.1)",
        pos: { top: "50%", right: "8%", transform: "translateY(-50%)" },
    },
    {
        id: "bottom",
        Icon: Monitor,
        label: "Cyber Cafe",
        sub: "Computer Services",
        color: "#CC2020",
        bg: "rgba(204,32,32,0.1)",
        pos: { bottom: "0%", left: "50%", transform: "translateX(-50%)" },
    },
];

/* SVG lines connecting the badges */
function ConnectingLines() {
    return (
        <svg
            viewBox="0 0 600 520"
            className="hex-cluster-lines"
            aria-hidden="true"
            preserveAspectRatio="xMidYMid meet"
        >
            {/* vertical top to center */}
            <line x1="300" y1="118" x2="300" y2="210" stroke="rgba(204,32,32,0.25)" strokeWidth="1" strokeDasharray="5 5" />
            {/* vertical center to bottom */}
            <line x1="300" y1="310" x2="300" y2="402" stroke="rgba(204,32,32,0.25)" strokeWidth="1" strokeDasharray="5 5" />
            {/* left to center */}
            <line x1="152" y1="260" x2="226" y2="260" stroke="rgba(16,44,94,0.25)" strokeWidth="1" strokeDasharray="5 5" />
            {/* center to right */}
            <line x1="374" y1="260" x2="448" y2="260" stroke="rgba(16,44,94,0.25)" strokeWidth="1" strokeDasharray="5 5" />
        </svg>
    );
}

function HexBadge({ Icon, label, sub, color, bg, pos, isCenter }) {
    const size = isCenter ? 170 : 150;
    return (
        <div
            className={`hex-badge${isCenter ? " hex-badge-center" : ""} reveal-scale`}
            style={{
                position: "absolute",
                width: size,
                height: Math.round(size * 1.155),
                ...pos,
            }}
            aria-label={`${label} — ${sub}`}
        >
            {/* hex clip wrapper */}
            <div
                className="hex-inner"
                style={{ background: isCenter ? "rgba(204,32,32,0.1)" : bg }}
            >
                <div className="hex-icon" style={{ color }}>
                    <Icon size={isCenter ? 28 : 22} strokeWidth={1.6} />
                </div>
                <p className="hex-label" style={{ color: isCenter ? "var(--coral)" : "var(--ink)" }}>
                    {label}
                </p>
                <p className="hex-sub">{sub}</p>
            </div>
        </div>
    );
}

function AboutCluster() {
    return (
        <div className="hex-cluster-wrap">
            {/* SVG connecting lines sit behind badges */}
            <ConnectingLines />

            {/* Surrounding badges */}
            {HEX_ITEMS.map((item) => (
                <HexBadge key={item.id} {...item} />
            ))}

            {/* Centre badge */}
            <HexBadge
                Icon={ShieldCheck}
                label="Gue Cyber"
                sub="Limited"
                color="var(--coral)"
                bg="rgba(204,32,32,0.1)"
                isCenter
                pos={{ top: "50%", left: "50%", transform: "translate(-50%,-50%)" }}
            />
        </div>
    );
}

export default AboutCluster;
