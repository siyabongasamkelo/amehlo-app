import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Button } from "../../../components/ui/button";

export const HomeFooter: React.FC = () => {
  const navigate = useNavigate();

  const handleSmoothScroll = (href: string) => {
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="w-full bg-white">
      {/* Closing High-Contrast CTA Banner */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 pt-20 pb-16">
        <div className="rounded-3xl bg-zinc-950 text-white p-8 sm:p-12 md:p-16 relative overflow-hidden">
          {/* Subtle Orange & Emerald Glow Accents */}
          <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span className="text-[11px] font-bold tracking-[0.18em] text-zinc-200 uppercase">
                  Ready When You Are
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.1]">
                Stop making people wait. Run every branch with{" "}
                <span className="text-emerald-400">total visibility</span>.
              </h2>

              <p className="text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed">
                Set up your branches, print your yard QR poster, and start
                managing queues in minutes—no complex hardware required.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full lg:w-auto shrink-0">
              <Button
                type="button"
                onClick={() => navigate("/contact")}
                className="w-full sm:w-auto justify-center rounded-full bg-orange-500 text-white hover:bg-orange-600 px-7 h-12 text-sm sm:text-base font-semibold shadow-lg shadow-orange-500/25 transition-all cursor-pointer"
              >
                <span>Book a demo</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={() => navigate("/login")}
                className="w-full sm:w-auto justify-center rounded-full border-zinc-700 bg-transparent text-white hover:bg-zinc-900 hover:text-white px-7 h-12 text-sm sm:text-base font-semibold transition-all cursor-pointer"
              >
                <span>Terminal Login</span>
                <ArrowUpRight className="ml-1.5 h-4 w-4 text-emerald-400" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer Links & Copyright */}
      <div className="border-t border-zinc-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Brand Lockup */}
          <div className="flex flex-col">
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-lg font-extrabold tracking-tight text-zinc-950 flex items-center gap-1.5"
            >
              Amehlo <span className="text-emerald-600">Queue</span>
              <span className="h-2 w-2 rounded-full bg-orange-500 inline-block" />
            </Link>
            <span className="text-[11px] text-zinc-500 mt-1">
              Smart queue &amp; branch operations • Built in South Africa
            </span>
          </div>

          {/* Navigation & Legal Links */}
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-xs sm:text-sm font-medium text-zinc-600">
            <button
              type="button"
              onClick={() => handleSmoothScroll("#how-it-works")}
              className="hover:text-orange-600 transition-colors cursor-pointer"
            >
              How it works
            </button>
            <button
              type="button"
              onClick={() => handleSmoothScroll("#for-owners")}
              className="hover:text-orange-600 transition-colors cursor-pointer"
            >
              For owners
            </button>
            <button
              type="button"
              onClick={() => handleSmoothScroll("#faqs")}
              className="hover:text-orange-600 transition-colors cursor-pointer"
            >
              FAQs
            </button>
            <Link to="/terms" className="hover:text-zinc-950 transition-colors">
              Terms
            </Link>
            <Link
              to="/privacy"
              className="hover:text-zinc-950 transition-colors"
            >
              Privacy
            </Link>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 pb-8 text-xs text-zinc-400 flex flex-col sm:flex-row justify-between gap-2">
          <span>
            &copy; {new Date().getFullYear()} Amehlo Queue. All rights reserved.
          </span>
          <span>Zero Leaks • Zero Chaos</span>
        </div>
      </div>
    </footer>
  );
};
