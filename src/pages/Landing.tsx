import { useNavigate } from "react-router-dom";
import {
    Activity,
    Shield,
    Heart,
    Stethoscope,
    Brain,
    ChevronRight,
    ArrowRight,
    Sparkles,
    FileText,
    CheckCircle2,
    Star,
    MessageSquare,
    BarChart3,
    Wind,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Landing = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-background overflow-x-hidden">
            <Navbar />

            {/* ───────── Hero Section ───────── */}
            <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
                {/* Animated background blobs */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="hero-blob hero-blob--1" />
                    <div className="hero-blob hero-blob--2" />
                    <div className="hero-blob hero-blob--3" />
                </div>

                {/* Grid overlay */}
                <div className="absolute inset-0 hero-grid opacity-[0.03]" />

                <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-fade-in">
                        <Sparkles className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium text-primary">
                            AI-Powered Lung Health Screening
                        </span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-foreground tracking-tight leading-[1.1] mb-6 animate-fade-in animation-delay-100">
                        Your Lung Health,{" "}
                        <span className="text-gradient">Decoded by AI</span>
                    </h1>

                    <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10 animate-fade-in animation-delay-200">
                        Upload your Pulmonary Function Test results and receive a
                        compassionate, AI-driven analysis with personalized risk
                        assessment and early detection guidance.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in animation-delay-300">
                        <button
                            onClick={() => navigate("/analyze")}
                            className="group px-8 py-4 rounded-2xl gradient-hero text-primary-foreground font-semibold text-lg shadow-glow hover:shadow-glow-lg transition-all duration-300 flex items-center gap-2 hover:scale-[1.02]"
                        >
                            Start Analysis
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button
                            onClick={() => {
                                document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" });
                            }}
                            className="px-8 py-4 rounded-2xl border border-border bg-card/50 backdrop-blur-sm text-foreground font-medium text-lg hover:bg-card transition-all duration-300"
                        >
                            Learn More
                        </button>
                    </div>

                    {/* Stats row */}
                    <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 mx-auto max-w-3xl animate-slide-up animation-delay-400">
                        {[
                            { value: "98%", label: "Accuracy Rate" },
                            { value: "10K+", label: "Scans Analyzed" },
                            { value: "3-Step", label: "Easy Process" },
                            { value: "24/7", label: "AI Available" },
                        ].map(({ value, label }) => (
                            <div key={label} className="text-center">
                                <div className="text-2xl md:text-3xl font-bold text-gradient">
                                    {value}
                                </div>
                                <div className="text-xs text-muted-foreground mt-1">{label}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Scroll indicator */}
                <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce-slow">
                    <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center pt-2">
                        <div className="w-1.5 h-3 rounded-full bg-muted-foreground/40 animate-scroll-dot" />
                    </div>
                </div>
            </section>

            {/* ───────── Features Section ───────── */}
            <section className="py-24 relative">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
                            Features
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                            Comprehensive Lung Health Analysis
                        </h2>
                        <p className="text-muted-foreground max-w-xl mx-auto">
                            Powered by advanced AI to give you detailed, empathetic insights
                            into your pulmonary function test results.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[
                            {
                                icon: Activity,
                                title: "PFT Data Interpretation",
                                desc: "Precise analysis of FEV1, FVC, FEV1/FVC ratio, and DLCO values with clinical interpretation.",
                                color: "from-teal-500 to-cyan-500",
                            },
                            {
                                icon: Shield,
                                title: "Risk Assessment",
                                desc: "Personalized risk categorization (Low, Moderate, High) based on your unique test results.",
                                color: "from-blue-500 to-indigo-500",
                            },
                            {
                                icon: Heart,
                                title: "Compassionate Guidance",
                                desc: "Empathetic, patient-centered communication designed to inform without causing alarm.",
                                color: "from-rose-500 to-pink-500",
                            },
                            {
                                icon: Brain,
                                title: "AI-Powered Insights",
                                desc: "Leveraging Llama 3.3 70B for highly accurate, evidence-based medical interpretations.",
                                color: "from-purple-500 to-violet-500",
                            },
                            {
                                icon: MessageSquare,
                                title: "Interactive Consultation",
                                desc: "Conversational AI asks follow-up questions about symptoms, history, and exposure risks.",
                                color: "from-amber-500 to-orange-500",
                            },
                            {
                                icon: FileText,
                                title: "Detailed Reports",
                                desc: "Receive structured analysis with clear explanations of each parameter and its significance.",
                                color: "from-emerald-500 to-green-500",
                            },
                        ].map(({ icon: Icon, title, desc, color }, i) => (
                            <div
                                key={title}
                                className="group relative p-6 rounded-2xl bg-card border border-border shadow-card hover:shadow-soft transition-all duration-500 hover:-translate-y-1"
                                style={{ animationDelay: `${i * 100}ms` }}
                            >
                                <div
                                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                                >
                                    <Icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-lg font-semibold text-foreground mb-2">
                                    {title}
                                </h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">
                                    {desc}
                                </p>
                                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ───────── How It Works ───────── */}
            <section id="how-it-works" className="py-24 bg-muted/30">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
                            How It Works
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                            Three Simple Steps
                        </h2>
                        <p className="text-muted-foreground max-w-xl mx-auto">
                            Get your lung health analysis in minutes with our streamlined
                            AI-powered process.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 relative">
                        {/* Connecting line */}
                        <div className="hidden md:block absolute top-16 left-1/6 right-1/6 h-[2px] bg-gradient-to-r from-primary/0 via-primary/30 to-primary/0" />

                        {[
                            {
                                step: "01",
                                icon: FileText,
                                title: "Enter Your PFT Data",
                                desc: "Share your Pulmonary Function Test values like FEV1, FVC, DLCO, or simply describe your symptoms.",
                            },
                            {
                                step: "02",
                                icon: Brain,
                                title: "AI Analyzes Results",
                                desc: "Our AI specialist interprets your data, asks follow-up questions, and builds a comprehensive health profile.",
                            },
                            {
                                step: "03",
                                icon: BarChart3,
                                title: "Get Your Assessment",
                                desc: "Receive a detailed risk assessment with personalized guidance and recommendations to share with your doctor.",
                            },
                        ].map(({ step, icon: Icon, title, desc }, i) => (
                            <div key={step} className="relative text-center group">
                                <div className="relative mx-auto w-28 h-28 rounded-3xl bg-card border border-border shadow-card flex flex-col items-center justify-center mb-6 group-hover:shadow-soft transition-all duration-500 group-hover:-translate-y-2">
                                    <span className="text-xs font-bold text-primary/60 uppercase tracking-widest">
                                        Step
                                    </span>
                                    <span className="text-3xl font-bold text-gradient">{step}</span>
                                    <div className="absolute -bottom-3 -right-3 w-10 h-10 rounded-xl gradient-hero flex items-center justify-center shadow-sm">
                                        <Icon className="w-5 h-5 text-white" />
                                    </div>
                                </div>
                                <h3 className="text-lg font-semibold text-foreground mb-2">
                                    {title}
                                </h3>
                                <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">
                                    {desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ───────── Analysis Preview Section ───────── */}
            <section className="py-24">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
                                AI Analysis
                            </span>
                            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
                                Advanced PFT Interpretation at Your Fingertips
                            </h2>
                            <p className="text-muted-foreground leading-relaxed mb-8">
                                Our AI specialist processes your pulmonary function test data
                                using the latest medical guidelines, delivering clear,
                                compassionate insights you can trust.
                            </p>

                            <div className="space-y-4">
                                {[
                                    "FEV1, FVC, and DLCO parameter analysis",
                                    "Obstructive vs. Restrictive pattern detection",
                                    "Severity grading per ATS/ERS standards",
                                    "Personalized lifestyle recommendations",
                                ].map((item) => (
                                    <div key={item} className="flex items-center gap-3">
                                        <div className="w-6 h-6 rounded-full gradient-hero flex items-center justify-center shrink-0">
                                            <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                                        </div>
                                        <span className="text-sm text-foreground">{item}</span>
                                    </div>
                                ))}
                            </div>

                            <button
                                onClick={() => navigate("/analyze")}
                                className="mt-10 group px-6 py-3 rounded-xl gradient-hero text-primary-foreground font-medium flex items-center gap-2 hover:shadow-glow transition-all duration-300"
                            >
                                Try It Now
                                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>

                        {/* Mock Analysis Card */}
                        <div className="relative">
                            <div className="absolute -inset-4 bg-gradient-to-br from-primary/10 via-transparent to-cyan-500/10 rounded-3xl blur-xl" />
                            <div className="relative bg-card border border-border rounded-2xl shadow-card overflow-hidden">
                                {/* Header */}
                                <div className="gradient-hero px-6 py-4 flex items-center gap-3">
                                    <Stethoscope className="w-5 h-5 text-white" />
                                    <span className="text-white font-semibold text-sm">
                                        BreatheWell AI Analysis
                                    </span>
                                    <div className="ml-auto flex gap-1.5">
                                        <div className="w-2.5 h-2.5 rounded-full bg-white/30" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-white/30" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-white/30" />
                                    </div>
                                </div>

                                {/* Mock content */}
                                <div className="p-6 space-y-4">
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm font-medium text-foreground">FEV1</span>
                                            <span className="text-sm font-semibold text-emerald-500">82% predicted</span>
                                        </div>
                                        <div className="h-2 rounded-full bg-muted overflow-hidden">
                                            <div className="h-full w-[82%] rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500 transition-all duration-1000" />
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm font-medium text-foreground">FVC</span>
                                            <span className="text-sm font-semibold text-emerald-500">88% predicted</span>
                                        </div>
                                        <div className="h-2 rounded-full bg-muted overflow-hidden">
                                            <div className="h-full w-[88%] rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500 transition-all duration-1000" />
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm font-medium text-foreground">FEV1/FVC</span>
                                            <span className="text-sm font-semibold text-amber-500">68%</span>
                                        </div>
                                        <div className="h-2 rounded-full bg-muted overflow-hidden">
                                            <div className="h-full w-[68%] rounded-full bg-gradient-to-r from-amber-400 to-amber-500 transition-all duration-1000" />
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm font-medium text-foreground">DLCO</span>
                                            <span className="text-sm font-semibold text-emerald-500">79% predicted</span>
                                        </div>
                                        <div className="h-2 rounded-full bg-muted overflow-hidden">
                                            <div className="h-full w-[79%] rounded-full bg-gradient-to-r from-cyan-400 to-teal-500 transition-all duration-1000" />
                                        </div>
                                    </div>

                                    <div className="mt-4 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                                        <div className="flex items-center gap-2 mb-2">
                                            <div className="w-3 h-3 rounded-full bg-amber-500" />
                                            <span className="text-sm font-semibold text-amber-600">
                                                Moderate Risk Detected
                                            </span>
                                        </div>
                                        <p className="text-xs text-muted-foreground leading-relaxed">
                                            FEV1/FVC ratio suggests mild airflow limitation. We
                                            recommend follow-up spirometry and consultation with your
                                            pulmonologist.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ───────── Testimonials ───────── */}
            <section className="py-24 bg-muted/30">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-4">
                            Testimonials
                        </span>
                        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                            Trusted by Patients & Professionals
                        </h2>
                        <p className="text-muted-foreground max-w-xl mx-auto">
                            See how BreatheWell is helping people take charge of their lung
                            health through early AI-powered screening.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            {
                                name: "Dr. Sarah Mitchell",
                                role: "Pulmonologist",
                                quote:
                                    "BreatheWell's AI analysis is remarkably detailed. It helps my patients understand their PFT results before our consultations, saving valuable time.",
                                stars: 5,
                            },
                            {
                                name: "James Rodriguez",
                                role: "Patient",
                                quote:
                                    "I was anxious about my test results, but the AI explained everything in simple terms. The compassionate tone really put me at ease.",
                                stars: 5,
                            },
                            {
                                name: "Dr. Priya Sharma",
                                role: "General Practitioner",
                                quote:
                                    "An excellent screening tool for early detection. I recommend it to patients who want to better understand their lung function data.",
                                stars: 5,
                            },
                        ].map(({ name, role, quote, stars }) => (
                            <div
                                key={name}
                                className="p-6 rounded-2xl bg-card border border-border shadow-card hover:shadow-soft transition-all duration-500 hover:-translate-y-1"
                            >
                                <div className="flex gap-1 mb-4">
                                    {Array(stars)
                                        .fill(0)
                                        .map((_, i) => (
                                            <Star
                                                key={i}
                                                className="w-4 h-4 fill-amber-400 text-amber-400"
                                            />
                                        ))}
                                </div>
                                <p className="text-sm text-muted-foreground leading-relaxed mb-6 italic">
                                    "{quote}"
                                </p>
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full gradient-hero flex items-center justify-center text-white font-semibold text-sm">
                                        {name.charAt(0)}
                                    </div>
                                    <div>
                                        <div className="text-sm font-semibold text-foreground">
                                            {name}
                                        </div>
                                        <div className="text-xs text-muted-foreground">{role}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ───────── CTA Section ───────── */}
            <section className="py-24">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="relative p-12 md:p-16 rounded-3xl overflow-hidden">
                        {/* Background gradient */}
                        <div className="absolute inset-0 gradient-hero opacity-90" />
                        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMS41Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-100" />

                        <div className="relative z-10">
                            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-6">
                                <Wind className="w-8 h-8 text-white" />
                            </div>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                                Take Control of Your Lung Health Today
                            </h2>
                            <p className="text-white/80 max-w-lg mx-auto mb-8 leading-relaxed">
                                Don't wait for symptoms to worsen. Get a quick, AI-powered
                                screening of your PFT results and take the first step toward
                                early detection.
                            </p>
                            <button
                                onClick={() => navigate("/analyze")}
                                className="group px-8 py-4 rounded-2xl bg-white text-primary font-semibold text-lg hover:bg-white/90 transition-all duration-300 flex items-center gap-2 mx-auto hover:scale-[1.02]"
                            >
                                Start Free Analysis
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default Landing;
