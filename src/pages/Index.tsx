import { Activity, Shield, Heart, Stethoscope, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import ChatInterface from "@/components/ChatInterface";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <header className="relative overflow-hidden pt-24">
        <div className="absolute inset-0 pointer-events-none">
          <div className="hero-blob hero-blob--1 opacity-50" />
          <div className="hero-blob hero-blob--2 opacity-50" />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 pt-8 pb-6 md:pt-12 md:pb-8">
          {/* Back link */}
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          <div className="flex items-center gap-3 mb-6 animate-fade-in">
            <div className="w-12 h-12 rounded-2xl gradient-hero flex items-center justify-center shadow-glow">
              <Stethoscope className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">
                Lung Health <span className="text-gradient">Analysis</span>
              </h1>
              <p className="text-xs text-muted-foreground">
                AI-Powered PFT Screening & Risk Assessment
              </p>
            </div>
          </div>

          <p className="text-muted-foreground max-w-xl text-base md:text-lg leading-relaxed animate-fade-in mb-8">
            Share your Pulmonary Function Test results with our AI specialist.
            Get detailed analysis, risk assessment, and compassionate guidance
            for early detection.
          </p>

          {/* Feature cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-10 animate-slide-up">
            {[
              {
                icon: Activity,
                title: "PFT Analysis",
                desc: "FEV1, FVC, DLCO interpretation",
                color: "from-teal-500 to-cyan-500",
              },
              {
                icon: Shield,
                title: "Risk Assessment",
                desc: "Personalized risk categorization",
                color: "from-blue-500 to-indigo-500",
              },
              {
                icon: Heart,
                title: "Compassionate Care",
                desc: "Empathetic, guided consultation",
                color: "from-rose-500 to-pink-500",
              },
            ].map(({ icon: Icon, title, desc, color }) => (
              <div
                key={title}
                className="flex items-start gap-3 p-4 rounded-xl bg-card/80 backdrop-blur-sm border border-border shadow-card hover:shadow-soft transition-all duration-300 hover:-translate-y-0.5"
              >
                <div
                  className={`w-9 h-9 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center shrink-0`}
                >
                  <Icon className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-foreground">
                    {title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Chat section */}
      <main className="max-w-3xl mx-auto px-4 pb-16">
        <ChatInterface />
        <p className="text-center text-xs text-muted-foreground mt-4 max-w-md mx-auto">
          ⚕️ This tool is for early screening only and does not replace
          professional medical advice. Always consult your physician.
        </p>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
