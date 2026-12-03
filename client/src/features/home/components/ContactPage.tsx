import React, { useState } from "react";
import {
  PhoneCall,
  MessageCircle,
  Copy,
  Check,
  MapPin,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { Card, CardContent } from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";
import { HomeNavbar } from "./HomeNavbar";
import { HomeFooter } from "./HomeFooter";

// Replace these with your real phone & WhatsApp numbers
const CONTACT_DISPLAY_PHONE = "061 189 2231";
const CONTACT_TEL_LINK = "tel:+27611892231";
const CONTACT_WHATSAPP_LINK =
  "https://wa.me/27611892231?text=Hi%2C%20I%27d%20like%20to%20book%20a%20quick%20demo%20of%20Amehlo%20Queue%20for%20my%20driving%20school.";

export const ContactPage: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DISPLAY_PHONE);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback if clipboard API is unavailable
    }
  };

  return (
    <div className="min-h-screen bg-white text-zinc-950 font-sans selection:bg-orange-500 selection:text-white flex flex-col">
      <HomeNavbar />

      <main className="flex-1 py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-4 md:px-8">
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-4">
            <Badge
              variant="secondary"
              className="rounded-full bg-orange-50 border border-orange-200 text-orange-700 font-bold text-[11px] uppercase tracking-widest px-3.5 py-1"
            >
              Book a Live Walkthrough
            </Badge>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-950 leading-[1.1]">
              Talk directly to us. See{" "}
              <span className="text-emerald-600">Amehlo Queue</span> in action.
            </h1>

            <p className="text-base sm:text-lg text-zinc-600 leading-relaxed">
              No long forms or waiting days for a reply. Give us a call right
              now or send a quick WhatsApp message to schedule a 10-minute live
              demo at your branch.
            </p>
          </div>

          {/* Primary Call & WhatsApp Action Cards */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Direct Phone Call Card (Orange Primary) */}
            <Card className="bg-white border-2 border-orange-500 rounded-3xl shadow-md shadow-orange-500/5">
              <CardContent className="p-7 sm:p-9 flex flex-col justify-between h-full space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="h-12 w-12 rounded-2xl bg-orange-50 border border-orange-100 text-orange-600 flex items-center justify-center">
                      <PhoneCall className="h-6 w-6" />
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                      <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                      Available Now
                    </span>
                  </div>

                  <div>
                    <h2 className="text-xl font-extrabold text-zinc-950">
                      Call Us Directly
                    </h2>
                    <p className="text-sm text-zinc-600 mt-1">
                      Speak straight to our team about your branches,
                      instructors, and daily student flow.
                    </p>
                  </div>

                  {/* Phone Number Display + Copy Button */}
                  <div className="flex items-center justify-between bg-zinc-50 border border-zinc-200 rounded-2xl px-4 py-3">
                    <span className="text-xl sm:text-2xl font-black tracking-tight text-zinc-950 font-mono">
                      {CONTACT_DISPLAY_PHONE}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyNumber}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-600 hover:text-zinc-950 bg-white border border-zinc-200 px-3 py-1.5 rounded-xl transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                          <span className="text-emerald-600">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <a
                  href={CONTACT_TEL_LINK}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-bold h-12 text-sm sm:text-base shadow-md shadow-orange-500/20 transition-all"
                >
                  <PhoneCall className="h-4 w-4" />
                  <span>Call Now</span>
                </a>
              </CardContent>
            </Card>

            {/* WhatsApp Direct Chat Card (Emerald Accent) */}
            <Card className="bg-white border-2 border-emerald-500 rounded-3xl shadow-md shadow-emerald-500/5">
              <CardContent className="p-7 sm:p-9 flex flex-col justify-between h-full space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="h-12 w-12 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-600 flex items-center justify-center">
                      <MessageCircle className="h-6 w-6" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-500">
                      Fastest Response
                    </span>
                  </div>

                  <div>
                    <h2 className="text-xl font-extrabold text-zinc-950">
                      Chat on WhatsApp
                    </h2>
                    <p className="text-sm text-zinc-600 mt-1">
                      Send us your driving school name and branch
                      location—we&apos;ll arrange a morning yard walkthrough.
                    </p>
                  </div>

                  <div className="bg-zinc-50 border border-zinc-100 rounded-2xl p-4 space-y-2 text-xs text-zinc-600">
                    <div className="flex items-center gap-2 font-semibold text-zinc-800">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>On-site demos across Empangeni &amp; KZN</span>
                    </div>
                    <div className="flex items-center gap-2 font-semibold text-zinc-800">
                      <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                      <span>Same-day branch &amp; QR poster setup</span>
                    </div>
                  </div>
                </div>

                <a
                  href={CONTACT_WHATSAPP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold h-12 text-sm sm:text-base shadow-md shadow-emerald-600/20 transition-all"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Message on WhatsApp</span>
                </a>
              </CardContent>
            </Card>
          </div>

          {/* Bottom Local Trust Strip */}
          <div className="mt-10 bg-zinc-50 border border-zinc-200/80 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-zinc-600">
            <div className="flex items-center gap-2.5">
              <MapPin className="h-4 w-4 text-orange-500 shrink-0" />
              <span>
                Based in{" "}
                <strong className="text-zinc-900">
                  Empangeni, KwaZulu-Natal
                </strong>{" "}
                • Serving driving schools nationwide
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>Mon – Sat: 06:30 AM – 06:00 PM</span>
            </div>
          </div>
        </div>
      </main>

      <HomeFooter />
    </div>
  );
};
