import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, CheckCircle2, Cpu } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { FadeIn } from "@/components/ui/FadeIn";
import { buttonClasses } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { ArticleByline } from "@/components/ui/ArticleByline";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/solutions/custom-pc-builds/ai-ml-gpu-workstations",
  title: "AI, ML & Local LLM Workstations India | Lalani",
  description:
    "Custom AI, ML and local LLM GPU workstations with 16GB to multi-GPU VRAM planning, high-wattage Gold/Platinum PSUs, 24-hr testing & pan-India GST supply.",
});

const vramMatrix = [
  {
    tier: "Entry Inference & Prototyping",
    vram: "16GB VRAM (single GPU)",
    ram: "64GB DDR5",
    psu: "750W 80+ Gold",
    fit: "Small quantized models, notebooks, vision testing, light fine-tuning",
  },
  {
    tier: "Developer Single-GPU Rig",
    vram: "24GB VRAM (RTX 4090 / Ada 4500 class)",
    ram: "64GB to 128GB DDR5",
    psu: "1000W 80+ Gold/Platinum",
    fit: "Larger local LLMs, LoRA fine-tuning, PyTorch training, simulation",
  },
  {
    tier: "Dual-GPU Research Tower",
    vram: "48GB combined (2x 24GB spaced slots)",
    ram: "128GB to 256GB ECC DDR5",
    psu: "1600W 80+ Platinum (check 16A socket)",
    fit: "Parallel training runs, multi-user lab servers, bigger context models",
  },
];

const faqs = [
  {
    question: "Why does GPU VRAM matter more than raw CPU cores for local AI work?",
    answer:
      "Model weights and batch tensors must fit inside GPU memory for fast inference and training. Insufficient VRAM forces slow offloading to system RAM or fails outright, so sizing VRAM correctly prevents expensive early upgrades.",
  },
  {
    question: "What electrical checks should offices do before installing a 1600W dual-GPU workstation?",
    answer:
      "Confirm dedicated 16A wall power wiring, proper earthing, adequate room air conditioning, and an appropriately rated Online Double-Conversion UPS rather than plugging dual GPUs into a shared desk power strip.",
  },
  {
    question: "Do these rigs ship across India with GST invoicing?",
    answer:
      "Yes. All custom AI and GPU workstations are built and stress tested in Fort, Mumbai and shipped pan-India with sealed OEM serial logs and GST HSN 8471 invoicing. We supply hardware only; ML frameworks and model setup remain with your team.",
  },
];

export default function AiMlWorkstationsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "AI, ML & Local LLM GPU Workstations",
        serviceType: "Custom Multi-GPU AI Workstation Assembly",
        provider: { "@id": "https://www.lalanicomputers.com/#organization" },
        areaServed: ["Mumbai", "Thane", "Navi Mumbai", "India"],
        url: "https://www.lalanicomputers.com/solutions/custom-pc-builds/ai-ml-gpu-workstations",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lalanicomputers.com" },
          { "@type": "ListItem", position: 2, name: "Solutions", item: "https://www.lalanicomputers.com/solutions" },
          { "@type": "ListItem", position: 3, name: "Custom PC Builds", item: "https://www.lalanicomputers.com/solutions/custom-pc-builds" },
          { "@type": "ListItem", position: 4, name: "AI & ML GPU Workstations", item: "https://www.lalanicomputers.com/solutions/custom-pc-builds/ai-ml-gpu-workstations" },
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
          <span className="text-primary">AI &amp; ML GPU Workstations</span>
        </div>
      </div>

      <Section variant="light" className="pt-16 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <Typography variant="h1" className="mb-6">AI, ML &amp; Local LLM GPU Workstations</Typography>
            <Typography variant="lead" className="mb-5">
              High-VRAM single and dual-GPU towers built around PCIe lane bandwidth, thermal clearance, and clean power delivery for research teams and startups.
            </Typography>
            <ArticleByline reviewedDate="27 Dec 2026" scopeNote="Pan-India GST supply" />
          </FadeIn>
        </div>
      </Section>

      <section className="bg-warm-bg1/60 py-8 border-t border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm md:text-base text-text-dark/90 leading-relaxed font-medium">
            Sizing an AI workstation starts with total GPU VRAM, motherboard PCIe lane spacing, airflow clearance between cards, and Gold or Platinum PSU headroom. Lalani Computers supplies hardware only from Fort, Mumbai with 24-hour thermal load testing, sealed OEM serial logs, and insured pan-India GST dispatch.
          </p>
        </div>
      </section>

      <Section variant="white" className="py-16">
        <div className="max-w-6xl mx-auto space-y-12">
          <div>
            <Typography variant="h2" className="text-2xl md:text-3xl text-center mb-6">
              GPU VRAM &amp; Power Sizing Tiers
            </Typography>
            <div className="overflow-x-auto bg-white rounded-2xl border border-primary/10 shadow-sm">
              <table className="w-full text-left border-collapse min-w-[740px] text-sm">
                <thead>
                  <tr className="bg-primary text-white">
                    <th className="py-4 px-5 font-semibold">Build Tier</th>
                    <th className="py-4 px-5 font-semibold">GPU / VRAM</th>
                    <th className="py-4 px-5 font-semibold">System RAM</th>
                    <th className="py-4 px-5 font-semibold">PSU Class</th>
                    <th className="py-4 px-5 font-semibold">Typical Workload</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/10 text-text-dark/85">
                  {vramMatrix.map((row) => (
                    <tr key={row.tier} className="hover:bg-warm-bg1/50 transition-colors">
                      <td className="py-4 px-5 font-semibold text-primary">{row.tier}</td>
                      <td className="py-4 px-5">{row.vram}</td>
                      <td className="py-4 px-5">{row.ram}</td>
                      <td className="py-4 px-5">{row.psu}</td>
                      <td className="py-4 px-5 text-xs">{row.fit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="max-w-4xl mx-auto bg-warm-bg1/50 rounded-2xl p-6 md:p-8 border border-primary/10">
            <div className="flex items-center gap-3 mb-4">
              <Cpu className="w-6 h-6 text-primary flex-shrink-0" />
              <Typography variant="h2" className="text-xl">Thermal &amp; Power Checks for Multi-GPU Towers</Typography>
            </div>
            <ul className="space-y-3 text-sm text-text-dark/85">
              {[
                "Check slot thickness: triple-fan retail cards can choke the upper GPU unless motherboards offer wide PCIe spacing.",
                "Verify full-length GPU clearance inside the chassis and support brackets to prevent PCIe slot sag during shipping.",
                "Plan dedicated Online UPS capacity if continuous training runs cannot tolerate power blips.",
                "Keep room cooling and dust filters scheduled for offices running sustained overnight GPU loads.",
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
          <Typography variant="h2" className="text-2xl mb-3">Configure Your AI Workstation BOM</Typography>
          <Typography variant="body" className="text-text-dark/80 mb-6">
            Select GPU tier, RAM, and chassis airflow in our builder, or size UPS backup for your rack.
          </Typography>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/solutions/custom-pc-builds#workstation-builder" className={buttonClasses({ variant: "primary" })}>
              Open Spec-Sheet Builder
            </Link>
            <Link href="/products/peripherals-power#ups-estimator" className={buttonClasses({ variant: "secondary", className: "bg-white" })}>
              Size Online UPS
            </Link>
          </div>
          <div className="mt-6 pt-5 border-t border-primary/10 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-semibold">
            <Link href="/solutions/custom-pc-builds" className="text-primary hover:underline">All Custom Workstations</Link>
            <Link href="/solutions/custom-pc-builds/cad-3d-rendering-workstations" className="text-primary hover:underline">CAD &amp; 3D Builds</Link>
            <Link href="/solutions/custom-pc-builds/trading-desk-pcs" className="text-primary hover:underline">Trading Desk PCs</Link>
            <Link href="/solutions/custom-pc-builds/video-editing-workstations" className="text-primary hover:underline">4K Video Editing Builds</Link>
            <Link href="/contact" className="text-primary hover:underline">Request GST Quote</Link>
          </div>
        </div>
      </Section>
    </>
  );
}

