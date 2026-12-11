import { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const navItems = [
    { to: "/", label: "Home", end: true },
    { to: "/cyber-cafe", label: "Cyber Cafe" },
    { to: "/cybersecurity", label: "Cybersecurity" },
];

function NavBar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const navRef = useRef(null);
    const menuButtonRef = useRef(null);
    const location = useLocation();

    useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname]);

    useEffect(() => {
        if (!menuOpen) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const onKeyDown = (event) => {
            if (event.key === "Escape") {
                setMenuOpen(false);
                menuButtonRef.current?.focus();
            } else if (event.key === "Tab") {
                const focusable = [...navRef.current.querySelectorAll("a, button")]
                    .filter((element) => element.getClientRects().length > 0);
                const first = focusable[0];
                const last = focusable[focusable.length - 1];
                if (event.shiftKey && document.activeElement === first) {
                    event.preventDefault();
                    last.focus();
                } else if (!event.shiftKey && document.activeElement === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
        };
        document.addEventListener("keydown", onKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", onKeyDown);
        };
    }, [menuOpen]);

    // Close menu on route change / resize
    useEffect(() => {
        const onResize = () => { if (window.innerWidth > 900) setMenuOpen(false); };
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
    }, []);

    return (
        <nav ref={navRef} className="site-nav" aria-label="Primary">
            {/* Logo */}
            <div className="site-nav-left">
                <Link to="/" className="logo" aria-label="Gue Cyber home" onClick={() => setMenuOpen(false)}>
                    <img src="/Logo.png" alt="Gue Cyber logo" className="logo-mark" />
                    <span className="logo-wordmark">GUE <em>CYBER</em></span>
                </Link>
            </div>

            {/* Center nav links */}
            <div id="primary-menu" className={`site-nav-center${menuOpen ? " open" : ""}`}>
                <ul>
                    {navItems.map((item) => (
                        <li key={item.to}>
                            <NavLink
                                to={item.to}
                                end={item.end}
                                className={({ isActive }) => (isActive ? "is-active" : undefined)}
                                onClick={() => setMenuOpen(false)}
                            >
                                {item.label}
                            </NavLink>
                        </li>
                    ))}
                    <li className="nav-mobile-contact">
                        <NavLink to="/contact" onClick={() => setMenuOpen(false)}>Contact</NavLink>
                    </li>
                </ul>
            </div>

            {/* Right CTA */}
            <div className="site-nav-right">
                <Link to="/contact" className="nav-cta">
                    Discuss a Project <span aria-hidden="true">↗</span>
                </Link>

                {/* Burger — mobile only */}
                <button
                    ref={menuButtonRef}
                    type="button"
                    className={`nav-burger${menuOpen ? " open" : ""}`}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    aria-controls="primary-menu"
                    onClick={() => setMenuOpen((o) => !o)}
                >
                    <span />
                    <span />
                    <span />
                </button>
            </div>
        </nav>
    );
}

export default NavBar;
