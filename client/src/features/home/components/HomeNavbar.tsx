import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowUpRight, Menu } from "lucide-react";
import { Button } from "../../../components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../../../components/ui/sheet";

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "How it works", href: "#how-it-works" },
  { label: "For owners", href: "#for-owners" },
  { label: "FAQs", href: "#faqs" },
];

export const HomeNavbar: React.FC = () => {
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    if (href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      } else {
        navigate(`/${href}`);
      }
    } else {
      navigate(href);
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/95 backdrop-blur-sm border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        {/* Left: Stacked Brand Lockup */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex flex-col group focus:outline-none"
        >
          <span className="text-xl font-extrabold tracking-tight text-zinc-950 flex items-center gap-1.5">
            Amehlo <span className="text-emerald-600">Queue</span>
            <span className="h-2 w-2 rounded-full bg-orange-500 inline-block" />
          </span>
          <span className="text-[10px] font-semibold tracking-[0.2em] text-zinc-500 uppercase mt-0.5">
            Smart Queue Operations
          </span>
        </Link>

        {/* Center: Minimal Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNavClick(item.href)}
              className="text-sm font-medium text-zinc-600 hover:text-orange-600 transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Right: Actions & Orange Pill CTA */}
        <div className="flex items-center gap-3 md:gap-5">
          <Link
            to="/login"
            className="hidden sm:inline-block text-sm font-medium text-zinc-700 hover:text-emerald-600 transition-colors"
          >
            Terminal Login
          </Link>

          <Button
            type="button"
            onClick={() => navigate("/contact")}
            className="rounded-full bg-orange-500 text-white hover:bg-orange-600 px-5 md:px-6 h-10 text-sm font-semibold shadow-sm shadow-orange-500/20 transition-all cursor-pointer"
          >
            <span>Book a demo</span>
            <ArrowUpRight className="ml-1.5 h-4 w-4" />
          </Button>

          {/* Mobile Hamburger Menu */}
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Open menu"
                    className="text-zinc-950 hover:bg-orange-50 rounded-full"
                  />
                }
              >
                <Menu className="h-5 w-5" />
              </SheetTrigger>

              <SheetContent side="right" className="w-[280px] bg-white">
                <SheetHeader className="text-left border-b border-zinc-100 pb-4">
                  <SheetTitle className="text-lg font-extrabold tracking-tight text-zinc-950">
                    Amehlo <span className="text-emerald-600">Queue</span>
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-4 mt-6">
                  {NAV_ITEMS.map((item) => (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => handleNavClick(item.href)}
                      className="text-left text-base font-medium text-zinc-700 hover:text-orange-600 py-1"
                    >
                      {item.label}
                    </button>
                  ))}
                  <hr className="border-zinc-100 my-2" />
                  <Link
                    to="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-base font-medium text-zinc-700 hover:text-emerald-600 py-1"
                  >
                    Terminal Login
                  </Link>
                  <Button
                    type="button"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      navigate("/contact");
                    }}
                    className="rounded-full bg-orange-500 text-white hover:bg-orange-600 w-full mt-2 font-semibold"
                  >
                    Book a demo
                    <ArrowUpRight className="ml-1.5 h-4 w-4" />
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};
