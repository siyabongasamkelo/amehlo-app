import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "../../../components/ui/accordion";

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: "Do students need to download an app to join the queue?",
    answer:
      "No downloads needed. Students simply scan your branch wall QR poster with their phone camera—or open their student link from home—and they are straight into the live queue.",
  },
  {
    question: "What if a walk-in student doesn't have a smartphone or data?",
    answer:
      "Your receptionist or desk operator can check them in within 5 seconds using the Desk Student Check-In bar on the Live Operations Cockpit, and they still appear on the yard screen and instructor queue.",
  },
  {
    question:
      "Can I see what is happening across multiple branches from my phone?",
    answer:
      "Yes. As the owner, you can switch between branches anytime from anywhere to see live queue headcounts, who is At Counter, which instructor is serving whom, and exact daily completions.",
  },
  {
    question:
      "How does the VIP R100 priority pass work without causing arguments?",
    answer:
      "When a student is in a rush and pays the VIP fast-track fee at reception, the operator logs it with one click. The system records the operator's ID, badges the ticket as VIP, and moves them cleanly to the front with full transparency.",
  },
  {
    question: "How does Amehlo Queue prevent unpaid or ghost lessons?",
    answer:
      "Every student has a Course Wallet that tracks their paid bundle and remaining lessons. If payment is pending or their lessons hit zero, the queue automatically locks until reception verifies payment.",
  },
];

export const FaqSection: React.FC = () => {
  return (
    <section
      id="faqs"
      className="w-full bg-white py-20 md:py-28 border-b border-zinc-100"
    >
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold tracking-[0.2em] text-orange-600 uppercase">
            Questions &amp; Answers
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 leading-[1.12]">
            Everything owners ask before getting started.
          </h2>
          <p className="mt-4 text-base text-zinc-600">
            Built for real South African driving school yards—simple for staff,
            effortless for students, and transparent for owners.
          </p>
        </div>

        {/* Shadcn Accordion */}
        <Accordion type="single" collapsible className="w-full space-y-3">
          {FAQS.map((faq, index) => (
            <AccordionItem
              key={faq.question}
              value={`item-${index}`}
              className="border border-zinc-200 rounded-2xl px-6 bg-zinc-50/40 data-[state=open]:bg-white data-[state=open]:border-emerald-500 transition-colors"
            >
              <AccordionTrigger className="text-left text-base sm:text-lg font-bold text-zinc-950 hover:no-underline py-5 cursor-pointer">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm sm:text-base text-zinc-600 leading-relaxed pb-5">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};
