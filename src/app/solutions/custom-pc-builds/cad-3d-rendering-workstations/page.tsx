import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, CheckCircle2, Layers } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { FadeIn } from "@/components/ui/FadeIn";
import { buttonClasses } from "@/components/ui/Button";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { ArticleByline } from "@/components/ui/ArticleByline";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/solutions/custom-pc-builds/cad-3d-rendering-workstations",
  title: "CAD & 3D Rendering Workstations India | Lalani",
  description:
    "Custom CAD, AutoCAD, Revit & 3D rendering workstations built in Fort, Mumbai with genuine OEM parts, 24-hour stress testing & pan-India GST dispatch.",
});

const specMatrix = [
  {
    profile: "2D Drafting & Light 3D (AutoCAD / SketchUp)",
    cpu: "Core i5/i7 or Ryzen 5/7 (high single-core boost)",
    gpu: "RTX 4060 / RTX A2000 class (8GB VRAM)",
    ram: "32GB DDR5",
    storage: "1TB NVMe Gen4 (OS + active files)",
  },
  {
    profile: "BIM & Structural (Revit / SolidWorks)",
    cpu: "Core i7/i9 or Ryzen 7/9",
    gpu: "RTX 4070 / RTX 2000 Ada class (12GB to 16GB VRAM)",
    ram: "64GB DDR5 (ECC option on workstation board)",
    storage: "1TB NVMe (OS) + 2TB NVMe (project models)",
  },
  {
    profile: "Heavy 3D Render (Blender / V-Ray / Lumion)",
    cpu: "Ryzen 9 / Threadripper class",
    gpu: "RTX 4080 / 4090 or RTX 4500 Ada (16GB to 24GB VRAM)",
    ram: "64GB to 128GB DDR5",
    storage: "1TB NVMe (OS) + 2TB to 4TB NVMe (textures & cache)",
  },
];

const faqs = [
  {
    question: "Should a CAD workstation prioritize CPU clock speed or core count?",
    answer:
      "AutoCAD, Revit viewport modeling, and SolidWorks feature rebuilds respond mainly to single-core clock speed. High core counts matter when running local CPU ray-trace renders or simulation batches.",
  },
  {
    question: "When should architecture studios pick RTX Ada cards over standard RTX GPUs?",
    answer:
      "Pick workstation RTX Ada cards when your firm needs ISV-certified drivers for SolidWorks, Siemens NX, or large Revit assemblies and long-term driver stability. Standard GeForce RTX cards give strong GPU render throughput for Blender, Lumion, and Enscape.",
  },
  {
    question: "Do you ship assembled CAD workstations outside Mumbai?",
    answer:
      "Yes. Systems are assembled, wired, and stress tested for 24 hours at our Fort, Mumbai office, packed with internal transit bracing, and shipped pan-India with GST HSN 8471 invoicing.",
  },
];

export default function Cad3dWorkstationsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "CAD & 3D Rendering Workstations",
        serviceType: "Custom CAD, BIM & 3D Workstation Assembly",
        provider: { "@id": "https://www.lalanicomputers.com/#organization" },
        areaServed: ["Mumbai", "Thane", "Navi Mumbai", "India"],
        url: "https://www.lalanicomputers.com/solutions/custom-pc-builds/cad-3d-rendering-workstations",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://www.lalanicomputers.com" },
          { "@type": "ListItem", position: 2, name: "Solutions", item: "https://www.lalanicomputers.com/solutions" },
          { "@type": "ListItem", position: 3, name: "Custom PC Builds", item: "https://www.lalanicomputers.com/solutions/custom-pc-builds" },
          { "@type": "ListItem", position: 4, name: "CAD & 3D Rendering Workstations", item: "https://www.lalanicomputers.com/solutions/custom-pc-builds/cad-3d-rendering-workstations" },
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
          <span className="text-primary">CAD &amp; 3D Rendering</span>
        </div>
      </div>

      <Section variant="light" className="pt-16 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <Typography variant="h1" className="mb-6">CAD, BIM &amp; 3D Rendering Workstations</Typography>
            <Typography variant="lead" className="mb-5">
              Custom desktop workstations sized around viewport speed, GPU VRAM, and sustained cooling for architecture, engineering, and 3D visualization teams.
            </Typography>
            <ArticleByline reviewedDate="27 Dec 2026" scopeNote="Pan-India GST supply" />
          </FadeIn>
        </div>
      </Section>

      <section className="bg-warm-bg1/60 py-8 border-t border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm md:text-base text-text-dark/90 leading-relaxed font-medium">
            CAD and 3D workstations need balanced single-core CPU clocks for modeling, adequate GPU VRAM for large scenes, 32GB to 128GB RAM, and dual NVMe storage. Lalani Computers assembles each system from sealed OEM components in Fort, Mumbai with a 24-hour stress test, GST HSN 8471 invoicing, and insured pan-India delivery.
          </p>
        </div>
      </section>

      <Section variant="white" className="py-16">
        <div className="max-w-6xl mx-auto space-y-12">
          <div>
            <Typography variant="h2" className="text-2xl md:text-3xl text-center mb-6">
              Workload Hardware Matrix
            </Typography>
            <div className="overflow-x-auto bg-white rounded-2xl border border-primary/10 shadow-sm">
              <table className="w-full text-left border-collapse min-w-[740px] text-sm">
                <thead>
                  <tr className="bg-primary text-white">
                    <th className="py-4 px-5 font-semibold">Studio Profile</th>
                    <th className="py-4 px-5 font-semibold">CPU Class</th>
                    <th className="py-4 px-5 font-semibold">GPU / VRAM</th>
                    <th className="py-4 px-5 font-semibold">Memory</th>
                    <th className="py-4 px-5 font-semibold">Storage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/10 text-text-dark/85">
                  {specMatrix.map((row) => (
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
              <Layers className="w-6 h-6 text-primary flex-shrink-0" />
              <Typography variant="h2" className="text-xl">Checks We Run Before Dispatch</Typography>
            </div>
            <ul className="space-y-3 text-sm text-text-dark/85">
              {[
                "Individual component serial logging so every OEM warranty remains trackable.",
                "Separate OS/application NVMe drive and active project drive to avoid scratch-disk bottlenecks.",
                "24-hour CPU and GPU thermal load verification with tuned airflow fan curves.",
                "PSU wattage headroom sized for sustained rendering rather than peak idle numbers.",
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
          <Typography variant="h2" className="text-2xl mb-3">Draft Your CAD Workstation BOM</Typography>
          <Typography variant="body" className="text-text-dark/80 mb-6">
            Use our interactive spec-sheet builder or share seat count and display setup for a GST quotation.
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
            <Link href="/solutions/custom-pc-builds/ai-ml-gpu-workstations" className="text-primary hover:underline">AI &amp; ML GPU Builds</Link>
            <Link href="/solutions/custom-pc-builds/trading-desk-pcs" className="text-primary hover:underline">Trading Desk PCs</Link>
            <Link href="/solutions/custom-pc-builds/video-editing-workstations" className="text-primary hover:underline">4K Video Editing Builds</Link>
            <Link href="/products/peripherals-power/workstation-buying-guide" className="text-primary hover:underline">Dock &amp; Monitor Guide</Link>
          </div>
        </div>
      </Section>
    </>
  );
}

