import { Link } from "react-router-dom";
import AboutCluster from "../components/AboutCluster";
import HeroSection from "../components/HeroSection";
import InfoSection from "../components/InfoSection";
import Seo from "../components/Seo";
import ServiceGrid from "../components/ServiceGrid";
import { aboutParagraphs, milestones, services, stats } from "../data/siteContent";

function StatBar({ stats }) {
    return (
        <div className="stat-bar reveal">
            {stats.map((s) => (
                <div className="stat-item" key={s.label}>
                    <span className="stat-value">{s.value}</span>
                    <span className="stat-label">{s.label}</span>
                </div>
            ))}
        </div>
    );
}

function Timeline({ milestones }) {
    return (
        <div className="timeline">
            {milestones.map((m, i) => (
                <div
                    className={`timeline-item reveal reveal-delay-${Math.min(i + 1, 5)}`}
                    key={m.year}
                >
                    <div className="timeline-year">{m.year}</div>
                    <div className="timeline-body">
                        <h3>{m.title}</h3>
                        <p>{m.description}</p>
                    </div>
                </div>
            ))}
        </div>
    );
}

function HomePage() {
    return (
        <>
            <Seo
                title="Gue Cyber Limited | Cyber Cafe & Cybersecurity Services — Nigeria"
                description="Gue Cyber Limited provides Cyber Cafe services and cybersecurity protection and training in Benue State, Nigeria. Subsidiary of Gue Group Limited."
            />

            {/* HERO — peach gradient with blob & wave clip-path bottom */}
            <HeroSection
                eyebrow="Gue Cyber Limited · RC 8341363"
                title="Cyber Cafe"
                titleAccent="& Cybersecurity"
                subtitle="Visit our Wannune Cyber Cafe for computer and internet access, printing, and technology support. We also help organisations and individuals improve their cybersecurity."
                actions={
                    <>
                        <Link className="btn btn-primary" to="/contact">Get in Touch</Link>
                        <Link className="btn btn-ghost" to="/cyber-cafe">Cyber Cafe Services</Link>
                    </>
                }
            />

            <main>
                {/* STATS */}
                <div className="container">
                    <StatBar stats={stats} />
                </div>

                {/* ── ABOUT — centered heading + hex badge cluster ── */}
                <section id="about" className="about-cluster-section">
                    <div className="container">
                        {/* Eyebrow */}
                        <p className="section-eyebrow reveal" style={{ justifyContent: "center" }}>
                            <span className="section-eyebrow-line" aria-hidden="true" />
                            02 — About Us
                        </p>

                        {/* Large centered heading */}
                        <h2
                            className="section-heading reveal reveal-delay-1"
                            style={{ textAlign: "center", maxWidth: "800px", margin: "0 auto 0.8rem" }}
                        >
                            Your Local Cyber Cafe{" "}
                            <span className="section-heading-accent">& Cybersecurity Partner</span>
                        </h2>

                        {/* Subtitle */}
                        <p
                            className="section-sub reveal reveal-delay-2"
                            style={{ textAlign: "center", margin: "0 auto 0" }}
                        >
                            Everyday technology services for the community, backed by practical cybersecurity expertise.
                        </p>

                        {/* Hex cluster — the visual centrepiece */}
                        <AboutCluster />

                        {/* Text content below cluster */}
                        <div
                            className="reveal"
                            style={{
                                maxWidth: "72ch",
                                margin: "2.5rem auto 0",
                                textAlign: "center",
                            }}
                        >
                            {aboutParagraphs.map((paragraph) => (
                                <p key={paragraph} style={{ marginTop: "0.9rem", color: "var(--ink-muted)" }}>
                                    {paragraph}
                                </p>
                            ))}
                            <p style={{ marginTop: "0.9rem", color: "var(--ink-muted)" }}>
                                Gue Cyber Limited is a subsidiary of{" "}
                                <a
                                    href="https://www.guegroup.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ color: "var(--coral)", fontWeight: 700 }}
                                >
                                    Gue Group Limited
                                </a>
                                .
                            </p>
                            <div className="section-actions" style={{ justifyContent: "center", marginTop: "1.5rem" }}>
                                <Link className="btn-text" to="/contact">Contact Us →</Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── SERVICES — clip-path diagonal top ── */}
                <InfoSection
                    id="services"
                    eyebrow="01 — Our Services"
                    title="Cyber Cafe"
                    accent="& Cybersecurity"
                    alt
                >
                    <p className="reveal">
                        We bring together accessible Cyber Cafe services and trusted cybersecurity support, including practical security training.
                    </p>
                    <h3 className="reveal" style={{ marginTop: "1.5rem" }}>Cyber Cafe</h3>
                    <ServiceGrid services={services.filter((service) => service.category === "cyber-cafe")} />
                    <h3 className="reveal" style={{ marginTop: "2rem" }}>Cybersecurity & Training</h3>
                    <ServiceGrid services={services.filter((service) => service.category === "cybersecurity")} />
                    <div className="section-actions reveal">
                        <Link className="btn btn-dark" to="/cyber-cafe">Cyber Cafe Services</Link>
                        <Link className="btn-text" to="/cybersecurity">Cybersecurity Services →</Link>
                    </div>
                </InfoSection>

                {/* ── HISTORY — clip-path diagonal transitions ── */}
                {/* Top clip-path ramp INTO the alt section */}
                <div className="process-clip-wrap">
                    <InfoSection
                        id="history"
                        eyebrow="03 — Our History"
                        title="A Clear Path to"
                        accent="Our Journey"
                        alt
                        sub="From a single ICT shop in Makurdi to a formally incorporated company with group structure — 15 years of building technology services in Benue State."
                    >
                        <Timeline milestones={milestones} />
                    </InfoSection>
                </div>
            </main>
        </>
    );
}

export default HomePage;
