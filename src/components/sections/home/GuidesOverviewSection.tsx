import React from "react";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { FadeIn } from "@/components/ui/FadeIn";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const guides = [
  {
    tag: "Repairs · Individual & Corporate",
    title: "IT Hardware: Repair vs. Replace Guide 2027",
    desc: "When is it worth fixing? Our hardware specialists explain how to evaluate aging laptops and desktops before approving a replacement budget.",
    url: "/solutions/repairs/repair-vs-replace-guide",
    tagColor: "bg-orange-100 text-orange-700",
  },
  {
    tag: "Accessories · Individual & Corporate",
    title: "The Complete Corporate Workstation & Accessories Guide 2027",
    desc: "OEM docking stations, dual monitors, ergonomic peripherals, and UPS sizing for consistent corporate desk setups.",
    url: "/products/peripherals-power/workstation-buying-guide",
    tagColor: "bg-blue-100 text-blue-700",
  },
  {
    tag: "Servers · Corporate",
    title: "Enterprise Server Buying Guide 2027",
    desc: "Cloud vs. on-premise sizing for virtualization, ERP, and database servers without overbuying capacity.",
    url: "/solutions/enterprise-servers-mumbai/server-buying-guide",
    tagColor: "bg-indigo-100 text-indigo-700",
  },
  {
    tag: "Custom PCs · Individual & Corporate",
    title: "2027 IT Hardware Buying Guide",
    desc: "Choose balanced CPU, GPU, RAM, storage, and cooling specs for CAD workstations, AI rigs, gaming PCs, and office desktops.",
    url: "/solutions/custom-pc-builds/hardware-buying-guide",
    tagColor: "bg-purple-100 text-purple-700",
  },
];

export function GuidesOverviewSection() {
  return (
    <Section variant="light" className="border-t border-primary/10">
      <div className="max-w-5xl mx-auto">
        <FadeIn className="text-center mb-12">
          <Typography variant="h2" className="mb-4">
            Read Before You Buy
          </Typography>
          <Typography variant="lead" className="max-w-2xl mx-auto text-text-dark/70">
            Free expert guides from our experienced hardware specialists to help individuals and corporate IT teams make smarter procurement decisions.
          </Typography>
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {guides.map((guide, i) => (
            <FadeIn key={i} delay={i * 0.1} direction="up">
              <Link
                href={guide.url}
                className="group flex flex-col h-full bg-white rounded-2xl border border-primary/10 p-7 hover:shadow-lg hover:border-primary/30 transition-all duration-300"
              >
                <Typography variant="h3" className="text-lg mb-3 group-hover:text-primary transition-colors leading-snug">
                  {guide.title}
                </Typography>
                <Typography variant="small" className="text-text-dark/65 leading-relaxed flex-grow">
                  {guide.desc}
                </Typography>
                <div className="flex items-center gap-1 mt-5 text-primary text-sm font-semibold">
                  Read Guide
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </Section>
  );
}

