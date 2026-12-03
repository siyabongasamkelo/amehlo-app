import React from "react";
import { useNavigate } from "react-router-dom";
import {
  Activity,
  Award,
  Banknote,
  CheckCircle2,
  ShieldCheck,
  Timer,
  MapPin,
  Truck,
  Crown,
  Briefcase,
  Calendar,
  User,
  ArrowRight,
} from "lucide-react";
import { Card, CardContent } from "../../../components/ui/card";
import { Badge } from "../../../components/ui/badge";
import { Button } from "../../../components/ui/button";

interface OwnerPillar {
  title: string;
  description: string;
  metricTag: string;
  icon: React.ElementType;
  accent: "emerald" | "orange";
}

const OWNER_PILLARS: OwnerPillar[] = [
  {
    title: "Live Patron Radar across every branch",
    description:
      "Know immediately who is already At Yard (In Store) and who is still in App Transit—so instructors never waste time calling an empty yard.",
    metricTag: "Real-Time Floor Pulse",
    icon: Activity,
    accent: "emerald",
  },
  {
    title: "Know which worker is working hardest",
    description:
      "Every completed session logs the exact instructor, student, branch, and timestamp—giving you total accountability without hovering over staff.",
    metricTag: "Staff Accountability",
    icon: Award,
    accent: "orange",
  },
  {
    title: "Track every rand & VIP R100 pass",
    description:
      "See how much revenue was collected, when VIP priority passes were issued, and which branch is generating the highest daily output.",
    metricTag: "Zero Financial Leaks",
    icon: Banknote,
    accent: "emerald",
  },
  {
    title: "Stop ghost lessons & waiting room chaos",
    description:
      "Course wallets lock automatically until payment is verified at reception, and absent students are flagged cleanly without holding up the line.",
    metricTag: "Owner Peace of Mind",
    icon: ShieldCheck,
    accent: "orange",
  },
];

export const OwnerBenefitsSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section
      id="for-owners"
      className="w-full bg-white py-20 md:py-28 border-b border-zinc-100"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 space-y-24">
        {/* PART 1: Customer Freedom + Authentic Student Portal Preview */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center bg-zinc-50/70 border border-zinc-200/80 rounded-3xl p-6 sm:p-10 md:p-12">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-5">
            <Badge
              variant="secondary"
              className="rounded-full bg-orange-50 border border-orange-200 text-orange-700 font-bold text-[11px] uppercase tracking-widest px-3.5 py-1"
            >
              Student Freedom &amp; Transparency
            </Badge>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 leading-[1.12]">
              No angry crowds. Students get their day back.
            </h2>

            <p className="text-base text-zinc-600 leading-relaxed">
              Standing in a line for hours drains people and creates tension at
              your desk. Students join remotely while In Transit, track their
              live ticket position, and view every completed lesson and
              remaining bundle balance in one place.
            </p>

            <ul className="space-y-3 pt-2">
              {[
                "Live Queue Ticket updates automatically from In Transit to Your Turn",
                "Course Wallet tracks Paid & Active status and remaining lessons",
                "Completed Lesson Log shows date, instructor, and branch history",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm sm:text-base font-medium text-zinc-800"
                >
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          {/* Right: Real App UI Replica (ActiveTicketCard + CourseWallet + LessonLog) */}
          <div className="lg:col-span-6 space-y-4">
            {/* Replica of ActiveTicketCard */}
            <div className="bg-white border-2 border-orange-500 rounded-3xl p-5 sm:p-6 shadow-md space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-xl bg-orange-50 border border-orange-100 text-orange-600 flex items-center justify-center">
                    <Timer className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-black text-zinc-900 uppercase tracking-wider">
                      Live Queue Ticket
                    </h3>
                    <p className="text-[11px] text-zinc-400 font-medium">
                      Updates automatically in real time
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase px-2.5 py-1 rounded-full border bg-amber-50 text-amber-700 border-amber-200">
                  <MapPin className="h-3 w-3" /> In Transit
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-zinc-50 border border-zinc-100 rounded-2xl p-3.5 text-center">
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">
                    Ticket Number
                  </span>
                  <span className="text-2xl font-black text-zinc-900 mt-0.5 block">
                    #268
                  </span>
                </div>

                <div className="bg-orange-50/60 border border-orange-100 rounded-2xl p-3.5 text-center">
                  <span className="text-[10px] font-bold text-orange-700 uppercase tracking-wider block">
                    Queue Position
                  </span>
                  <span className="text-2xl font-black text-orange-600 mt-0.5 block">
                    Your Turn!
                  </span>
                </div>
              </div>
            </div>

            {/* Replica of CourseWalletCard + Completed Lesson Log */}
            <div className="bg-white border border-zinc-200 rounded-3xl p-5 sm:p-6 shadow-sm space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-2xl bg-orange-50 border border-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                    <Truck className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                      Full Driver&apos;s License
                    </span>
                    <h4 className="text-base font-black text-zinc-900 leading-tight">
                      Code 10 (Heavy Vehicle)
                    </h4>
                  </div>
                </div>

                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <CheckCircle2 className="h-3 w-3" /> Paid &amp; Active
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div className="bg-zinc-50 border border-zinc-100 rounded-2xl p-2.5 text-center">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-zinc-400 block">
                    Remaining
                  </span>
                  <span className="text-xl font-black text-orange-600">14</span>
                </div>
                <div className="bg-zinc-50 border border-zinc-100 rounded-2xl p-2.5 text-center">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-zinc-400 block">
                    Completed
                  </span>
                  <span className="text-xl font-black text-zinc-900">6</span>
                </div>
                <div className="bg-zinc-50 border border-zinc-100 rounded-2xl p-2.5 text-center">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-zinc-400 block">
                    Total Bundle
                  </span>
                  <span className="text-xl font-black text-zinc-500">20</span>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[11px] font-bold text-zinc-500">
                  <span>Course Progress</span>
                  <span>30% Completed</span>
                </div>
                <div className="h-2 w-full bg-zinc-100 rounded-full overflow-hidden">
                  <div className="h-full bg-orange-600 rounded-full w-[30%]" />
                </div>
              </div>

              <div className="pt-2 border-t border-zinc-100">
                <div className="p-3 rounded-2xl bg-zinc-50 border border-zinc-100 flex items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-zinc-900">
                      <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                      <span>Alley Docking &amp; Yard Control</span>
                    </div>
                    <div className="flex items-center gap-3 text-[11px] text-zinc-500 font-medium">
                      <span className="inline-flex items-center gap-1">
                        <User className="h-3 w-3 text-zinc-400" />
                        Instructor Sipho
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-zinc-400" />
                        Empangeni Rail
                      </span>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-zinc-400">
                    <Calendar className="h-3 w-3" />
                    03 Dec
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* PART 2: Full Owner Visibility + Real QueueTicketCard Showcase */}
        <div className="space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="text-xs font-bold tracking-[0.2em] text-emerald-600 uppercase">
                Total Owner Visibility
              </span>
              <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-zinc-950 leading-[1.1]">
                See everything happening across your branches.
              </h2>
            </div>

            <Button
              type="button"
              onClick={() => navigate("/contact")}
              className="w-full sm:w-auto justify-center rounded-full bg-orange-500 text-white hover:bg-orange-600 px-6 h-11 text-sm font-semibold shadow-sm shadow-orange-500/20 cursor-pointer"
            >
              <span>See live owner cockpit</span>
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          {/* Authentic Owner Cockpit Ticket Cards Preview Strip */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-zinc-50/70 border border-zinc-200/80 rounded-3xl p-6 sm:p-8">
            {/* Ticket #268 - At Counter (Emerald Border) */}
            <div className="rounded-2xl border-2 border-emerald-500 bg-white p-5 shadow-md shadow-emerald-50 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-wider block">
                    TICKET ID
                  </span>
                  <h3 className="font-black text-xl text-zinc-900 tracking-tight leading-none mt-0.5">
                    #268
                  </h3>
                </div>
                <span className="text-[10px] px-2.5 py-0.5 rounded-md font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 border border-emerald-200">
                  At Counter
                </span>
              </div>

              <div className="bg-zinc-50 rounded-xl p-3.5 border border-zinc-100 text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Student:</span>
                  <span className="font-bold text-zinc-800">Sanele Zondo</span>
                </div>
                <div className="flex justify-between items-center pt-1 border-t border-dashed border-zinc-200">
                  <span className="text-zinc-400 flex items-center gap-1">
                    <Briefcase className="h-3 w-3" /> Task Lane:
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-orange-50 border border-orange-100 text-orange-700 font-black uppercase tracking-wider text-[9px]">
                    Code 8 Full Course
                  </span>
                </div>
                <div className="flex justify-between items-center pt-1 border-t border-dashed border-zinc-200">
                  <span className="text-zinc-400 flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> Patron Radar:
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-700 font-black uppercase tracking-wider text-[9px] flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    In Store
                  </span>
                </div>
              </div>
            </div>

            {/* Ticket #733 - VIP R100 Priority (Amber/Orange Border) */}
            <div className="rounded-2xl border-2 border-amber-400 bg-amber-50/20 p-5 shadow-md shadow-amber-50 space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] font-mono font-bold text-zinc-400 uppercase tracking-wider">
                      TICKET ID
                    </span>
                    <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-amber-100 border border-amber-300 text-amber-800 font-black uppercase tracking-wider text-[8px]">
                      <Crown className="h-2.5 w-2.5 text-amber-600" />
                      VIP R100
                    </span>
                  </div>
                  <h3 className="font-black text-xl text-zinc-900 tracking-tight leading-none mt-0.5">
                    #733
                  </h3>
                </div>
                <span className="text-[10px] px-2.5 py-0.5 rounded-md font-bold uppercase tracking-wider bg-amber-100 text-amber-800 border border-amber-200">
                  Pos #2
                </span>
              </div>

              <div className="bg-white/80 rounded-xl p-3.5 border border-amber-100 text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Student:</span>
                  <span className="font-bold text-zinc-800">Amahle Khoza</span>
                </div>
                <div className="flex justify-between items-center pt-1 border-t border-dashed border-zinc-200">
                  <span className="text-zinc-400 flex items-center gap-1">
                    <Briefcase className="h-3 w-3" /> Task Lane:
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-orange-50 border border-orange-100 text-orange-700 font-black uppercase tracking-wider text-[9px]">
                    Code 10 Half Course
                  </span>
                </div>
                <div className="flex justify-between items-center pt-1 border-t border-dashed border-zinc-200">
                  <span className="text-zinc-400 flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> Patron Radar:
                  </span>
                  <span className="px-1.5 py-0.5 rounded bg-amber-50 border border-amber-200 text-amber-700 font-black uppercase tracking-wider text-[9px] flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-ping" />
                    App Transit
                  </span>
                </div>
              </div>
            </div>
          </div>
          {/* 4 Owner Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {OWNER_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              const isEmerald = pillar.accent === "emerald";

              return (
                <Card
                  key={pillar.title}
                  className={`bg-white border-zinc-200 transition-colors duration-200 rounded-2xl shadow-none ${
                    isEmerald
                      ? "hover:border-emerald-500"
                      : "hover:border-orange-500"
                  }`}
                >
                  <CardContent className="p-7 sm:p-8 flex flex-col justify-between h-full space-y-6">
                    <div className="flex items-center justify-between">
                      <div
                        className={`h-11 w-11 rounded-xl border flex items-center justify-center ${
                          isEmerald
                            ? "bg-emerald-50 border-emerald-200 text-emerald-600"
                            : "bg-orange-50 border-orange-200 text-orange-600"
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className={`text-[11px] font-bold uppercase tracking-widest ${
                          isEmerald ? "text-emerald-700" : "text-orange-700"
                        }`}
                      >
                        {pillar.metricTag}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold tracking-tight text-zinc-950">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-base text-zinc-600 leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
