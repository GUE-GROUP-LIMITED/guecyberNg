import { Link } from "react-router-dom";
import { ShieldAlert, ShieldCheck } from "lucide-react";
import HeroSection from "../components/HeroSection";
import InfoSection from "../components/InfoSection";
import Seo from "../components/Seo";
import ServiceGrid from "../components/ServiceGrid";

const cybersecurityServices = [
    {
        Icon: ShieldCheck,
        title: "Cybersecurity Awareness Training",
        description:
            "Half-day or full-day sessions for staff, organisations, and schools. Participants learn to spot phishing and social engineering, protect accounts and data, and report incidents.",
    },
    {
        Icon: ShieldAlert,
        title: "Phishing Awareness & Simulation",
        description:
            "We run a tailored phishing campaign, review team responses, then deliver a debrief with practical recommendations and follow-up options.",
    },
    {
        Icon: ShieldCheck,
        title: "Antivirus & Malware Protection",
        description:
            "Deployment, configuration, and maintenance of antivirus and endpoint protection for small businesses and organisations.",
    },
    {
        Icon: ShieldCheck,
        title: "Digital Safety & Computer Basics",
        description:
            "Multi-week sessions for students and community members covering computer basics, safer browsing, account security, email, privacy, and productivity tools.",
    },
    {
        Icon: ShieldCheck,
        title: "Graphics Design Training",
        description:
            "Hands-on multi-week training in design principles, typography, digital and print design, and professional design tools.",
    },
];

function CybersecurityPage() {
    return (
        <>
            <Seo
                title="Cybersecurity Services | Gue Cyber Limited"
                description="Cybersecurity awareness, phishing simulations, malware protection, and security training for organisations in Benue State, Nigeria."
            />

            <HeroSection
                eyebrow="Cybersecurity Services"
                title="Protect Your"
                titleAccent="People & Systems"
                subtitle="Practical cybersecurity protection and training to help organisations, schools, and individuals stay safer online."
                actions={
                    <Link className="btn btn-primary" to="/contact">Talk to Us</Link>
                }
            />

            <main>
                <InfoSection
                    id="cybersecurity-training"
                    eyebrow="01 — Our Services"
                    title="Cybersecurity"
                    accent="Services & Training"
                    sub="Security protection and practical training programmes to strengthen digital safety for organisations, schools, and individuals."
                >
                    <ServiceGrid services={cybersecurityServices} />
                </InfoSection>
            </main>
        </>
    );
}

export default CybersecurityPage;
