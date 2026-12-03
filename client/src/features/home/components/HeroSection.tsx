import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "../../../components/ui/button";
import HomeHeroImg from "../../../assets/HomeHero.png";

export const HeroSection: React.FC = () => {
  const navigate = useNavigate();

  const handleScrollToHowItWorks = () => {
    const target = document.querySelector("#how-it-works");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="w-full bg-white py-14 md:py-24 border-b border-zinc-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Copy & Pill CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Warm Orange Eyebrow Pill */}
            <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 border border-orange-200 px-3.5 py-1.5 mb-6">
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              <span className="text-[11px] font-bold tracking-[0.16em] text-orange-700 uppercase">
                Built for South African Driving Schools
              </span>
            </div>

            {/* Bold Stacked Headline with Emerald Highlight */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-zinc-950 leading-[1.08] max-w-2xl">
              Your busy driving school. A{" "}
              <span className="text-emerald-600">smarter way</span> to run it.
            </h1>

            {/* Concise Value Sub-headline */}
            <p className="mt-6 text-base sm:text-lg text-zinc-600 leading-relaxed max-w-xl">
              Eliminate front-desk chaos, track every student lesson, and gain
              complete visibility over your branches and daily takings—all from
              one live operations cockpit.
            </p>

            {/* Dual Pill CTA Buttons (Orange Primary + Emerald Tinted Secondary) */}
            {/* Dual Pill CTA Buttons */}
            <div className="mt-9 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto">
              <Button
                type="button"
                onClick={() => navigate("/contact")}
                className="w-full sm:w-auto justify-center rounded-full bg-orange-500 text-white hover:bg-orange-600 px-7 h-12 text-sm sm:text-base font-semibold shadow-md shadow-orange-500/20 transition-all cursor-pointer"
              >
                <span>Book a demo</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={handleScrollToHowItWorks}
                className="w-full sm:w-auto justify-center rounded-full border-emerald-200 bg-emerald-50/60 text-emerald-900 hover:bg-emerald-100 hover:text-emerald-950 px-7 h-12 text-sm sm:text-base font-semibold transition-all cursor-pointer"
              >
                <span>See how it works</span>
                <ArrowRight className="ml-2 h-4 w-4 text-emerald-600" />
              </Button>
            </div>

            {/* Bottom Status Footnote */}
            <div className="mt-8 flex items-center gap-2 text-xs font-medium text-zinc-500">
              <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block" />
              <span>
                Live in KwaZulu-Natal • Multi-branch tracking &amp; priority
                queues
              </span>
            </div>
          </div>

          {/* Right Column: Cartoon Queue Illustration */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="w-full max-w-md lg:max-w-full flex items-center justify-center">
              <img
                src={HomeHeroImg}
                alt="Students waiting in an organized queue using Amehlo Queue"
                className="w-full h-auto object-contain select-none"
              />
            </div>

            {/* Centered Micro-Caption Underneath Visual */}
            <div className="mt-6 text-center space-y-1">
              <p className="text-[11px] font-bold tracking-[0.2em] text-zinc-900 uppercase">
                Amehlo Queue.{" "}
                <span className="text-emerald-600">Zero Leaks</span>,{" "}
                <span className="text-orange-500">Zero Chaos</span>.
              </p>
              <p className="text-xs text-zinc-500">
                Real-time student check-in &amp; live lane routing
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
