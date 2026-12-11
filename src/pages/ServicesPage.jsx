import {
    Monitor,
    Wrench,
    Globe,
    HardDrive,
    Printer,
    Palette,
    FileText,
} from "lucide-react";

/* ── Cyber Cafe services ── */
const itServices = [
    {
        Icon: Monitor,
        title: "Computer & Internet Access",
        description:
            "Convenient access to computers and the internet for browsing, email, online applications, and everyday digital tasks.",
    },
    {
        Icon: Wrench,
        title: "IT Support & Maintenance",
        description:
            "Frontline technical support — networking, system installation, hardware troubleshooting, and software maintenance for businesses and individuals.",
    },
    {
        Icon: Globe,
        title: "Network Setup",
        description:
            "LAN/WiFi installation, router configuration, internet setup, and network troubleshooting for offices and small businesses.",
    },
    {
        Icon: HardDrive,
        title: "System Installation & Recovery",
        description: "Operating system installation, data backup, recovery, and migration services.",
    },
];

/* ── Printing services ── */
const printingServices = [
    {
        Icon: Printer,
        title: "Large Format Printing",
        description: "Banners, posters, flex prints, and display materials at professional quality.",
    },
    {
        Icon: Palette,
        title: "Graphics Design",
        description:
            "Logos, flyers, branding materials, and marketing collateral designed for print and digital.",
    },
    {
        Icon: Palette,
        title: "Graphics Design Training",
        description:
            "Hands-on multi-week training in design principles, typography, digital and print design, and professional design tools.",
    },
    {
        Icon: FileText,
        title: "Document Printing",
        description:
            "Standard document printing, binding, and reproduction for offices and individuals.",
    },
];

import { Link } from "react-router-dom";
import HeroSection from "../components/HeroSection";
import InfoSection from "../components/InfoSection";
import Seo from "../components/Seo";

const ICON_CLASSES = ["icon-purple", "icon-blue", "icon-orange", "icon-green", "icon-red", "icon-teal"];

function SimpleCardGrid({ items }) {
    return (
        <div className="cards" style={{ marginTop: "1.8rem" }}>
            {items.map(({ Icon, title, description }, i) => (
                <div
                    className={`card reveal reveal-delay-${Math.min(i + 1, 5)}`}
                    key={title}
                >
                    <div
                        className={`service-card-icon-wrap ${ICON_CLASSES[i % ICON_CLASSES.length]}`}
                        style={{ marginBottom: "0.8rem" }}
                        aria-hidden="true"
                    >
                        <Icon size={22} strokeWidth={1.8} color="#fff" />
                    </div>
                    <h3>{title}</h3>
                    <p style={{ fontSize: "0.875rem", color: "var(--ink-muted)", marginTop: "0.3rem" }}>
                        {description}
                    </p>
                </div>
            ))}
        </div>
    );
}

function ServicesPage() {
    return (
        <>
            <Seo
                title="Cyber Cafe, Printing & Graphics | Gue Cyber Limited"
                description="Visit Gue Cyber Limited for computer and internet access, IT support, printing, and graphics services in Benue State, Nigeria."
            />

            {/* HERO */}
            <HeroSection
                eyebrow="Cyber Cafe · Wannune, Benue State"
                title="Cyber Cafe"
                titleAccent="& Digital Services"
                subtitle="Walk in for computer and internet access, technical support, printing, and graphics services in Wannune."
                actions={
                    <>
                        <Link className="btn btn-primary" to="/contact">Talk to Us</Link>
                    </>
                }
            />

            <main>
                <InfoSection
                    eyebrow="01 — Cyber Cafe"
                    title="Computer & Internet"
                    accent="Services"
                    sub="Visit our Wannune cafe for computer and internet access, technical support, printing, graphics, and everyday technology services."
                >
                    <SimpleCardGrid items={itServices} />
                    <h3 className="reveal" style={{ marginTop: "2rem" }}>Printing & Graphics</h3>
                    <SimpleCardGrid items={printingServices} />
                </InfoSection>

                <InfoSection
                    eyebrow="02 — Get Started"
                    title="Need Cyber Cafe"
                    accent="Services?"
                    center
                >
                    <p className="section-sub reveal" style={{ marginInline: "auto" }}>
                        Contact us to discuss your requirements. We serve organisations, schools, businesses,
                        and individuals across Benue State.
                    </p>
                    <div className="section-actions reveal" style={{ justifyContent: "center" }}>
                        <Link className="btn btn-dark" to="/contact">Contact Us</Link>
                    </div>
                </InfoSection>
            </main>
        </>
    );
}

export default ServicesPage;
