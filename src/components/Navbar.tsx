import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Stethoscope, Menu, X } from "lucide-react";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    const isLanding = location.pathname === "/";

    const navLinks = [
        { label: "Home", href: "/" },
        { label: "Analyze", href: "/analyze" },
        { label: "Features", href: "/#features", scroll: true },
        { label: "How It Works", href: "/#how-it-works", scroll: true },
    ];

    const handleNavClick = (href: string, scroll?: boolean) => {
        if (scroll && isLanding) {
            const id = href.split("#")[1];
            document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
            setMobileOpen(false);
            return;
        }
        setMobileOpen(false);
    };

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? "bg-card/80 backdrop-blur-xl border-b border-border shadow-sm"
                    : "bg-transparent"
                }`}
        >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 md:h-18">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2.5 group">
                        <div className="w-9 h-9 rounded-xl gradient-hero flex items-center justify-center shadow-sm group-hover:shadow-glow transition-shadow duration-300">
                            <Stethoscope className="w-4.5 h-4.5 text-white" />
                        </div>
                        <span className="text-lg font-bold text-foreground tracking-tight">
                            Breathe<span className="text-primary">Well</span>
                        </span>
                    </Link>

                    {/* Desktop */}
                    <div className="hidden md:flex items-center gap-1">
                        {navLinks.map(({ label, href, scroll: s }) => (
                            <Link
                                key={label}
                                to={href}
                                onClick={() => handleNavClick(href, s)}
                                className={`px-4 py-2 rounded-xl text-sm font-medium transition-colors duration-200 ${location.pathname === href
                                        ? "text-primary bg-primary/10"
                                        : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                                    }`}
                            >
                                {label}
                            </Link>
                        ))}
                        <Link
                            to="/analyze"
                            className="ml-3 px-5 py-2.5 rounded-xl gradient-hero text-primary-foreground text-sm font-semibold hover:shadow-glow transition-all duration-300"
                        >
                            Start Analysis
                        </Link>
                    </div>

                    {/* Mobile toggle */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="md:hidden p-2 rounded-xl hover:bg-muted/50 transition-colors"
                    >
                        {mobileOpen ? (
                            <X className="w-5 h-5 text-foreground" />
                        ) : (
                            <Menu className="w-5 h-5 text-foreground" />
                        )}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            <div
                className={`md:hidden transition-all duration-300 overflow-hidden ${mobileOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
                    }`}
            >
                <div className="bg-card/95 backdrop-blur-xl border-t border-border px-4 py-3 space-y-1">
                    {navLinks.map(({ label, href, scroll: s }) => (
                        <Link
                            key={label}
                            to={href}
                            onClick={() => handleNavClick(href, s)}
                            className="block px-4 py-3 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
                        >
                            {label}
                        </Link>
                    ))}
                    <Link
                        to="/analyze"
                        onClick={() => setMobileOpen(false)}
                        className="block text-center px-4 py-3 rounded-xl gradient-hero text-primary-foreground text-sm font-semibold mt-2"
                    >
                        Start Analysis
                    </Link>
                </div>
            </div>
        </nav>
    );
}
