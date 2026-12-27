import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, CheckCircle2, Monitor } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { FadeIn } from "@/components/ui/FadeIn";
import { buttonClasses } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { ArticleByline } from "@/components/ui/ArticleByline";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/solutions/custom-pc-builds/trading-desk-pcs",
  title: "Multi-Monitor Stock Trading PCs Mumbai | Lalani",
  description:
    "Quiet, low-latency 4 to 8 monitor stock trading PCs built in Fort, Mumbai for BFSI desks, prop traders & brokers. Dual-NIC options, UPS sizing & GST.",
});

const tradingSetups = [
  {
    setup: "4-Monitor Desk Setup",
    gpu: "Single GPU with 4 native DP / HDMI outputs",
    cpuRam: "Core i5/i7 or Ryzen 5/7, 32GB DDR5",
    storage: "1TB NVMe Gen4 SSD",
    note: "Clean desk cabling with matched 24 or 27 inch IPS panels.",
  },
  {
    setup: "6-Monitor Prop Desk",
    gpu: "Workstation multi-output card or matched dual GPUs",
    cpuRam: "Core i7/i9 or Ryzen 7/9, 32GB to 64GB DDR5",
    storage: "1TB NVMe (OS) + 1TB NVMe backup drive",
    note: "Pair with dual-ISP router/firewall and pure sine-wave UPS.",
  },
  {
    setup: "8-Monitor Dealing Room Rig",
    gpu: "Dual multi-display workstation cards (8 native outputs)",
    cpuRam: "Core i9 or Ryzen 9, 64GB DDR5, dual 2.5G/1G NICs",
    storage: "Dual 1TB NVMe RAID-1 mirror option",
    note: "Quiet tuned chassis plus monitor-arm mounting verification.",
  },
];

const faqs = [
  {
    question: "Why avoid USB-to-HDMI dongles for 4 to 8 monitor trading desks?",
    answer:
      "USB display adapters rely on software compression, consume CPU cycles, and can drop frames or flicker during rapid chart updates. Native DisplayPort or HDMI outputs driven by dedicated GPUs stay stable across all screens.",
  },
  {
    question: "Can you supply matching monitors, monitor arms, and UPS backup together?",
    answer:
      "Yes. We supply commercial IPS displays, multi-screen desk mounts, dual-WAN routers, and Online UPS systems alongside custom trading PCs with consolidated GST invoicing pan-India.",
  },
  {
    question: "Are trading PCs built in Fort, Mumbai for Nariman Point and Lower Parel desks?",
    answer:
      "Yes. Our only office is in Kala Ghoda, Fort, Mumbai, right next to Nariman Point and South Mumbai broking desks, and we also dispatch insured builds pan-India.",
  },
];

export default function TradingDeskPcsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Multi-Monitor Stock Trading PCs",
        serviceType: "Custom Multi-Display Trading Workstation Assembly",
        provider: { "@id": "https://www.lalanicomputers.com/#organization" },
        areaServed: ["Fort", "Nariman Point", "BKC", "Lower Parel", "Mumbai", "India"],
        url: "https://www.lalanicomputers.com/solutions/custom-pc-builds/trading-desk-pcs",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lalanicomputers.com" },
          { "@type": "ListItem", position: 2, name: "Solutions", item: "https://www.lalanicomputers.com/solutions" },
          { "@type": "ListItem", position: 3, name: "Custom PC Builds", item: "https://www.lalanicomputers.com/solutions/custom-pc-builds" },
          { "@type": "ListItem", position: 4, name: "Trading Desk PCs", item: "https://www.lalanicomputers.com/solutions/custom-pc-builds/trading-desk-pcs" },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="bg-warm-bg1 border-b border-primary/10">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 flex flex-wrap items-center gap-2 text-sm text-text-dark/60 font-medium">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight className="w-4 h-4 flex-shrink-0" />
          <Link href="/solutions" className="hover:text-primary transition-colors">Solutions</Link>
          <ChevronRight className="w-4 h-4 flex-shrink-0" />
          <Link href="/solutions/custom-pc-builds" className="hover:text-primary transition-colors">Custom PC Builds</Link>
          <ChevronRight className="w-4 h-4 flex-shrink-0" />
          <span className="text-primary">Trading Desk PCs</span>
        </div>
      </div>

      <Section variant="light" className="pt-16 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <Typography variant="h1" className="mb-6">Multi-Monitor Stock Trading PCs</Typography>
            <Typography variant="lead" className="mb-5">
              Stable 4 to 8 screen desktop rigs assembled in Fort, Mumbai for broking offices, prop desks, and active traders needing quiet cooling and zero-drop display outputs.
            </Typography>
            <ArticleByline reviewedDate="27 Dec 2026" scopeNote="Pan-India GST supply" />
          </FadeIn>
        </div>
      </Section>

      <section className="bg-warm-bg1/60 py-8 border-t border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm md:text-base text-text-dark/90 leading-relaxed font-medium">
            Multi-monitor trading PCs prioritize native DisplayPort or HDMI GPU outputs, responsive single-core CPU speed, 32GB to 64GB RAM, fast NVMe storage, and dual-ISP network readiness over flashy RGB lighting. Built and tested in Fort, Mumbai near Nariman Point with GST invoicing and insured pan-India shipping.
          </p>
        </div>
      </section>

      <Section variant="white" className="py-16">
        <div className="max-w-6xl mx-auto space-y-12">
          <div>
            <Typography variant="h2" className="text-2xl md:text-3xl text-center mb-6">
              Multi-Display Desk Configurations
            </Typography>
            <div className="overflow-x-auto bg-white rounded-2xl border border-primary/10 shadow-sm">
              <table className="w-full text-left border-collapse min-w-[740px] text-sm">
                <thead>
                  <tr className="bg-primary text-white">
                    <th className="py-4 px-5 font-semibold">Desk Layout</th>
                    <th className="py-4 px-5 font-semibold">Display Output Hardware</th>
                    <th className="py-4 px-5 font-semibold">CPU &amp; Memory</th>
                    <th className="py-4 px-5 font-semibold">Storage</th>
                    <th className="py-4 px-5 font-semibold">Desk Note</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/10 text-text-dark/85">
                  {tradingSetups.map((row) => (
                    <tr key={row.setup} className="hover:bg-warm-bg1/50 transition-colors">
                      <td className="py-4 px-5 font-semibold text-primary whitespace-nowrap">{row.setup}</td>
                      <td className="py-4 px-5">{row.gpu}</td>
                      <td className="py-4 px-5">{row.cpuRam}</td>
                      <td className="py-4 px-5">{row.storage}</td>
                      <td className="py-4 px-5 text-xs">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="max-w-4xl mx-auto bg-warm-bg1/50 rounded-2xl p-6 md:p-8 border border-primary/10">
            <div className="flex items-center gap-3 mb-4">
              <Monitor className="w-6 h-6 text-primary flex-shrink-0" />
              <Typography variant="h2" className="text-xl">Dealing-Room Reliability Essentials</Typography>
            </div>
            <ul className="space-y-3 text-sm text-text-dark/85">
              {[
                "Use hardwired Cat6 ethernet ports rather than Wi-Fi on order-execution desks.",
                "Pair dealing PCs and ISP routers with a properly sized Online UPS to survive brief power dips.",
                "Specify matched monitor resolutions and refresh rates so cursor travel stays smooth across bezel edges.",
                "Plan quiet sound-damped chassis cooling and easy dust-filter access for market-hours uptime.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section variant="light" className="py-14 border-t border-primary/10">
        <div className="max-w-4xl mx-auto">
          <Typography variant="h2" className="text-center mb-8">Frequently Asked Questions</Typography>
          <FAQAccordion items={faqs} />
        </div>
      </Section>

      <Section variant="white" className="py-14 border-t border-primary/10">
        <div className="max-w-4xl mx-auto text-center bg-warm-bg1/60 p-8 rounded-3xl border border-primary/10">
          <Typography variant="h2" className="text-2xl mb-3">Plan Your Multi-Monitor Trading Desk</Typography>
          <Typography variant="body" className="text-text-dark/80 mb-6">
            Choose screen count in our builder and pair the desk with proper UPS runtime sizing.
          </Typography>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/solutions/custom-pc-builds#workstation-builder" className={buttonClasses({ variant: "primary" })}>
              Open Spec-Sheet Builder
            </Link>
            <Link href="/products/peripherals-power#ups-estimator" className={buttonClasses({ variant: "secondary", className: "bg-white" })}>
              Size Desk UPS
            </Link>
          </div>
          <div className="mt-6 pt-5 border-t border-primary/10 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-semibold">
            <Link href="/solutions/custom-pc-builds" className="text-primary hover:underline">All Custom Workstations</Link>
            <Link href="/solutions/custom-pc-builds/cad-3d-rendering-workstations" className="text-primary hover:underline">CAD &amp; 3D Builds</Link>
            <Link href="/solutions/custom-pc-builds/ai-ml-gpu-workstations" className="text-primary hover:underline">AI &amp; ML GPU Builds</Link>
            <Link href="/solutions/custom-pc-builds/video-editing-workstations" className="text-primary hover:underline">4K Video Editing Builds</Link>
            <Link href="/locations/fort-south-mumbai" className="text-primary hover:underline">Fort &amp; South Mumbai HQ</Link>
          </div>
        </div>
      </Section>
    </>
  );
}

