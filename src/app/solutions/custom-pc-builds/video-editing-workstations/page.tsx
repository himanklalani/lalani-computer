import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, CheckCircle2, Film } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { FadeIn } from "@/components/ui/FadeIn";
import { buttonClasses } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { ArticleByline } from "@/components/ui/ArticleByline";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/solutions/custom-pc-builds/video-editing-workstations",
  title: "4K Video Editing Workstations India | Custom PC",
  description:
    "Custom 4K & 6K video editing workstations for Premiere Pro, DaVinci Resolve & After Effects. Fast NVMe scratch layouts, 10GbE NAS readiness & GST.",
});

const editingTiers = [
  {
    profile: "YouTube & Corporate 4K Editing",
    cpu: "Intel Core i7 (QuickSync decode) or Ryzen 7",
    gpu: "RTX 4060 Ti 16GB / 4070 class (NVENC)",
    ram: "32GB to 64GB DDR5",
    storage: "1TB NVMe (OS) + 2TB NVMe (active footage)",
  },
  {
    profile: "Agency / Studio 4K to 6K Resolve",
    cpu: "Intel Core i9 / Ryzen 9 + 2.5G or 10GbE NIC",
    gpu: "RTX 4080 / 4090 class (16GB to 24GB VRAM)",
    ram: "64GB to 128GB DDR5",
    storage: "1TB NVMe (OS) + 2TB NVMe (media) + 2TB NVMe (cache)",
  },
  {
    profile: "VFX, Motion & Heavy Compositing",
    cpu: "Ryzen 9 / Threadripper + 10GbE dual-port NIC",
    gpu: "24GB VRAM RTX / Ada GPU (or dual GPU)",
    ram: "128GB to 256GB DDR5",
    storage: "2TB NVMe (OS) + 4TB NVMe scratch + 10GbE NAS link",
  },
];

const faqs = [
  {
    question: "Why use three separate drives on a video editing workstation?",
    answer:
      "Splitting OS and apps, active media footage, and render/proxy cache onto dedicated NVMe drives stops read and write contention when scrubbing multi-layer 4K timelines.",
  },
  {
    question: "Should post-production teams connect editing PCs directly to a 10GbE NAS?",
    answer:
      "When two or more editors share raw footage, pairing 10GbE workstation NICs with a properly sized RAID NAS cuts external drive copying and keeps project backups centralized.",
  },
  {
    question: "Do you assemble and ship video editing workstations across India?",
    answer:
      "Yes. Every workstation is built, wired, and stress tested for 24 hours in Fort, Mumbai and shipped pan-India with insured packaging and GST HSN 8471 invoicing.",
  },
];

export default function VideoEditingWorkstationsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "4K Video Editing Workstations",
        serviceType: "Custom Video Editing & Post-Production Workstation Assembly",
        provider: { "@id": "https://www.lalanicomputers.com/#organization" },
        areaServed: ["Andheri", "Lower Parel", "Mumbai", "India"],
        url: "https://www.lalanicomputers.com/solutions/custom-pc-builds/video-editing-workstations",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lalanicomputers.com" },
          { "@type": "ListItem", position: 2, name: "Solutions", item: "https://www.lalanicomputers.com/solutions" },
          { "@type": "ListItem", position: 3, name: "Custom PC Builds", item: "https://www.lalanicomputers.com/solutions/custom-pc-builds" },
          { "@type": "ListItem", position: 4, name: "4K Video Editing Workstations", item: "https://www.lalanicomputers.com/solutions/custom-pc-builds/video-editing-workstations" },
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
          <span className="text-primary">4K Video Editing</span>
        </div>
      </div>

      <Section variant="light" className="pt-16 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <Typography variant="h1" className="mb-6">4K Video Editing &amp; Post-Production Builds</Typography>
            <Typography variant="lead" className="mb-5">
              Workstations configured for smooth timeline playback, hardware codec decoding, dedicated NVMe scratch arrays, and shared 10GbE NAS editing.
            </Typography>
            <ArticleByline reviewedDate="27 Dec 2026" scopeNote="Pan-India GST supply" />
          </FadeIn>
        </div>
      </Section>

      <section className="bg-warm-bg1/60 py-8 border-t border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm md:text-base text-text-dark/90 leading-relaxed font-medium">
            Smooth 4K and 6K editing depends on hardware media encoders, high-VRAM GPUs, 64GB to 128GB RAM for After Effects previews, and fast separate NVMe cache drives. Lalani Computers builds and tests each rig for 24 hours in Fort, Mumbai with genuine OEM warranties and insured pan-India GST dispatch.
          </p>
        </div>
      </section>

      <Section variant="white" className="py-16">
        <div className="max-w-6xl mx-auto space-y-12">
          <div>
            <Typography variant="h2" className="text-2xl md:text-3xl text-center mb-6">
              Post-Production Spec Tiers
            </Typography>
            <div className="overflow-x-auto bg-white rounded-2xl border border-primary/10 shadow-sm">
              <table className="w-full text-left border-collapse min-w-[740px] text-sm">
                <thead>
                  <tr className="bg-primary text-white">
                    <th className="py-4 px-5 font-semibold">Studio Tier</th>
                    <th className="py-4 px-5 font-semibold">CPU &amp; Network</th>
                    <th className="py-4 px-5 font-semibold">GPU / VRAM</th>
                    <th className="py-4 px-5 font-semibold">Memory</th>
                    <th className="py-4 px-5 font-semibold">Storage Layout</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/10 text-text-dark/85">
                  {editingTiers.map((row) => (
                    <tr key={row.profile} className="hover:bg-warm-bg1/50 transition-colors">
                      <td className="py-4 px-5 font-semibold text-primary">{row.profile}</td>
                      <td className="py-4 px-5">{row.cpu}</td>
                      <td className="py-4 px-5">{row.gpu}</td>
                      <td className="py-4 px-5">{row.ram}</td>
                      <td className="py-4 px-5">{row.storage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="max-w-4xl mx-auto bg-warm-bg1/50 rounded-2xl p-6 md:p-8 border border-primary/10">
            <div className="flex items-center gap-3 mb-4">
              <Film className="w-6 h-6 text-primary flex-shrink-0" />
              <Typography variant="h2" className="text-xl">Shared Storage &amp; Studio Pairing</Typography>
            </div>
            <ul className="space-y-3 text-sm text-text-dark/85">
              {[
                "Keep active project cache on fast local Gen4 NVMe even when editing raw footage off a central NAS.",
                "Plan Cat6A cabling and 10GbE switch ports when multiple edit bays pull 4K/6K streams together.",
                "Read our guide on NAS, SAN, and RAID planning before ordering raw bays for media archiving.",
                "Choose sound-damped workstation chassis when edit systems sit directly inside voice-over or grading rooms.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-text-dark/75 mt-4">
              Planning shared studio storage? Read our{" "}
              <Link href="/solutions/storage-server-supplier-mumbai/storage-buying-guide" className="text-primary font-semibold hover:underline">
                Storage &amp; NAS Setup Guide
              </Link>{" "}
              or compare{" "}
              <Link href="/solutions/office-network-setup-india/cat6-vs-cat6a-vs-fiber" className="text-primary font-semibold hover:underline">
                Cat6 vs Cat6A vs Fiber cabling
              </Link>.
            </p>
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
          <Typography variant="h2" className="text-2xl mb-3">Draft Your Editing Workstation BOM</Typography>
          <Typography variant="body" className="text-text-dark/80 mb-6">
            Size drives, GPU VRAM, and quiet chassis options before requesting a GST quote.
          </Typography>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/solutions/custom-pc-builds#workstation-builder" className={buttonClasses({ variant: "primary" })}>
              Open Spec-Sheet Builder
            </Link>
            <Link href="/contact" className={buttonClasses({ variant: "secondary", className: "bg-white" })}>
              Request GST Quote
            </Link>
          </div>
          <div className="mt-6 pt-5 border-t border-primary/10 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs font-semibold">
            <Link href="/solutions/custom-pc-builds" className="text-primary hover:underline">All Custom Workstations</Link>
            <Link href="/solutions/custom-pc-builds/cad-3d-rendering-workstations" className="text-primary hover:underline">CAD &amp; 3D Builds</Link>
            <Link href="/solutions/custom-pc-builds/ai-ml-gpu-workstations" className="text-primary hover:underline">AI &amp; ML GPU Builds</Link>
            <Link href="/solutions/custom-pc-builds/trading-desk-pcs" className="text-primary hover:underline">Trading Desk PCs</Link>
            <Link href="/locations/andheri-powai" className="text-primary hover:underline">Andheri &amp; Powai Corridors</Link>
          </div>
        </div>
      </Section>
    </>
  );
}
