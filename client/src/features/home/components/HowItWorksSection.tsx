import React from "react";
import { QrCode, Coffee, BellRing } from "lucide-react";
import { Card, CardContent } from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";

interface StepItem {
  number: string;
  tag: string;
  title: string;
  description: string;
  icon: React.ElementType;
  accent: "orange" | "emerald";
}

const STEPS: StepItem[] = [
  {
    number: "01",
    tag: "Remote or Yard QR Check-In",
    title: "Join the queue before you even reach the yard",
    description:
      "Students join remotely while In Transit or scan the branch wall QR poster on arrival—automatically placing them into the right Code 8 or Code 10 lane.",
    icon: QrCode,
    accent: "orange",
  },
  {
    number: "02",
    tag: "Time & Freedom Back",
    title: "Go handle your day while watching live position",
    description:
      "No standing around for hours in a crowded waiting area. Students track their live ticket position and remaining course lessons right from their phone.",
    icon: Coffee,
    accent: "emerald",
  },
  {
    number: "03",
    tag: "Zero Guesswork",
    title: "Return when your ticket hits Pos #1",
    description:
      "The moment your turn arrives, your pass turns active. Step straight into your lesson, and once finished, it logs automatically to your Completed Lesson Log.",
    icon: BellRing,
    accent: "orange",
  },
];

export const HowItWorksSection: React.FC = () => {
  return (
    <section
      id="how-it-works"
      className="w-full bg-white py-20 md:py-28 border-b border-zinc-100"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="max-w-2xl">
          <span className="text-xs font-bold tracking-[0.2em] text-orange-600 uppercase">
            How It Works
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-950 leading-[1.1]">
            Give people their time back. Keep your{" "}
            <span className="text-emerald-600">yard moving</span>.
          </h2>
          <p className="mt-4 text-base sm:text-lg text-zinc-600 leading-relaxed">
            No more crowded waiting areas or frustrated students asking how much
            longer. Three simple steps connect students, instructors, and owners
            in real time.
          </p>
        </div>

        {/* 3-Step Grid with Orange & Emerald Accents */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {STEPS.map((step) => {
            const Icon = step.icon;
            const isOrange = step.accent === "orange";

            return (
              <Card
                key={step.number}
                className={`group relative bg-white border-zinc-200 transition-all duration-200 rounded-2xl shadow-none ${
                  isOrange
                    ? "hover:border-orange-500"
                    : "hover:border-emerald-500"
                }`}
              >
                <CardContent className="p-7 sm:p-8 flex flex-col justify-between h-full">
                  <div>
                    {/* Top Row: Step Number & Colored Icon */}
                    <div className="flex items-center justify-between mb-8">
                      <span
                        className={`text-4xl font-extrabold tracking-tighter transition-colors ${
                          isOrange
                            ? "text-orange-200 group-hover:text-orange-500"
                            : "text-emerald-200 group-hover:text-emerald-600"
                        }`}
                      >
                        {step.number}
                      </span>
                      <div
                        className={`h-11 w-11 rounded-xl border flex items-center justify-center transition-colors ${
                          isOrange
                            ? "bg-orange-50 border-orange-100 text-orange-600 group-hover:bg-orange-500 group-hover:text-white"
                            : "bg-emerald-50 border-emerald-100 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>

                    {/* Tag Badge */}
                    <Badge
                      variant="secondary"
                      className={`rounded-full font-bold text-[10px] uppercase tracking-wider px-3 py-1 mb-4 border ${
                        isOrange
                          ? "bg-orange-50/70 text-orange-700 border-orange-200"
                          : "bg-emerald-50/70 text-emerald-700 border-emerald-200"
                      }`}
                    >
                      {step.tag}
                    </Badge>

                    {/* Title & Description */}
                    <h3 className="text-xl font-bold tracking-tight text-zinc-950 leading-snug">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm sm:text-base text-zinc-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
