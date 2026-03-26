import { Link } from "react-router-dom";
import { Stethoscope, Github, Mail, Heart } from "lucide-react";

export default function Footer() {
    return (
        <footer className="border-t border-border bg-card/50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <Link to="/" className="flex items-center gap-2.5 mb-4">
                            <div className="w-9 h-9 rounded-xl gradient-hero flex items-center justify-center">
                                <Stethoscope className="w-4.5 h-4.5 text-white" />
                            </div>
                            <span className="text-lg font-bold text-foreground tracking-tight">
                                Breathe<span className="text-primary">Well</span>
                            </span>
                        </Link>
                        <p className="text-sm text-muted-foreground max-w-sm leading-relaxed mb-4">
                            AI-powered lung health screening tool for early detection.
                            Analyze your PFT results with compassionate, expert-level AI
                            guidance.
                        </p>
                        <p className="text-xs text-muted-foreground/70">
                            ⚕️ This tool is for screening purposes only and does not replace
                            professional medical advice.
                        </p>
                    </div>

                    {/* Quick links */}
                    <div>
                        <h4 className="text-sm font-semibold text-foreground mb-4">
                            Quick Links
                        </h4>
                        <ul className="space-y-2.5">
                            {[
                                { label: "Home", to: "/" },
                                { label: "Start Analysis", to: "/analyze" },
                                { label: "Features", to: "/#features" },
                                { label: "How It Works", to: "/#how-it-works" },
                            ].map(({ label, to }) => (
                                <li key={label}>
                                    <Link
                                        to={to}
                                        className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                                    >
                                        {label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="text-sm font-semibold text-foreground mb-4">
                            Resources
                        </h4>
                        <ul className="space-y-2.5">
                            {[
                                { label: "Understanding PFT", href: "#" },
                                { label: "Lung Health Tips", href: "#" },
                                { label: "About Spirometry", href: "#" },
                                { label: "Privacy Policy", href: "#" },
                            ].map(({ label, href }) => (
                                <li key={label}>
                                    <a
                                        href={href}
                                        className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200"
                                    >
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="border-t border-border mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-muted-foreground">
                        © {new Date().getFullYear()} BreatheWell. All rights reserved.
                    </p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                        Made with <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />{" "}
                        for better lung health
                    </p>
                </div>
            </div>
        </footer>
    );
}
