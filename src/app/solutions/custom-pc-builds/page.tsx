import React from "react";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { FadeIn } from "@/components/ui/FadeIn";
import { buttonClasses } from "@/components/ui/Button";
import { CheckCircle2, Monitor, Zap, Shield } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { WorkstationSpecBuilder } from "@/components/tools/WorkstationSpecBuilder";

export const metadata: Metadata = buildPageMetadata({
  path: "/solutions/custom-pc-builds",
  title: "Custom PC & Workstation Build Mumbai | CAD, AI & Gaming",
  description:
    "Custom PC & workstation builds in Mumbai for CAD, 3D rendering, AI GPU workloads & gaming. Genuine OEM parts, BOM quote & 24-hour stress testing.",
});

const deliverables = [
  "High-End Gaming Rigs (RTX 40-series)",
  "Corporate Workstations (ECC RAM)",
  "Budget Office Desktops (BPO/KPO)",
  "Custom Liquid Cooling Loops",
  "24-hour stress testing before delivery"
];

const buildTiers = [
  {
    tier: "Office & Accounting PC",
    specs: "Intel Core i3/i5 or Ryzen 5, 16GB DDR4/DDR5, 512GB NVMe SSD, 80+ Bronze PSU",
    workloads: "ERP, Excel, browser-heavy corporate workflows, BPO/KPO seats",
    timeline: "1 to 2 days",
  },
  {
    tier: "CAD / 3D Rendering Workstation",
    specs: "Core i7/i9, Ryzen 9 or Xeon, 32GB to 128GB RAM (ECC option), RTX / RTX Ada GPU, Dual NVMe",
    workloads: "AutoCAD, Revit, Blender, SolidWorks, Premiere Pro, After Effects",
    timeline: "2 to 4 days",
  },
  {
    tier: "AI / Deep Learning GPU Rig",
    specs: "Threadripper / Xeon / Ryzen 9, 64GB to 256GB RAM, High-VRAM NVIDIA RTX GPU(s), 1000W+ Gold/Platinum PSU",
    workloads: "Local LLM inference, PyTorch/TensorFlow training, computer vision, simulation",
    timeline: "3 to 5 days",
  },
  {
    tier: "Performance Gaming PC",
    specs: "Ryzen 7/9 X3D or Core i5/i7/i9, 32GB DDR5, RTX 40-Series GPU, Airflow Chassis, AIO / Air Cooling",
    workloads: "1440p/4K competitive gaming, live streaming, content creation",
    timeline: "2 to 3 days",
  },
];

const qaChecklist = [
  { title: "OEM Component Verification", desc: "Sealed genuine parts logged by serial number for individual manufacturer warranty registration." },
  { title: "BIOS, XMP/EXPO & Firmware Tuning", desc: "Updated motherboard BIOS, verified memory profiles, resizable BAR, and clean fan curves." },
  { title: "Precision Cable Management", desc: "Routed power and data cabling for unobstructed front-to-back airflow and easy future upgrades." },
  { title: "24-Hour CPU & GPU Load Test", desc: "Continuous multi-core and GPU thermal stability checks before handoff to catch early faults." },
  { title: "Memory & NVMe Health Check", desc: "RAM stability pass and SSD SMART/read-write verification under active OS load." },
  { title: "Clean OS & Driver Handover", desc: "Genuine Windows Pro/Linux setup on request with chipset, GPU, and LAN drivers installed." },
];

export default function CustomPCBuildsPage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Custom PC & Workstation Builds in Mumbai",
    "serviceType": "Custom Desktop Assembly, CAD/3D Workstations, AI GPU Rigs & Gaming PCs",
    "provider": {
      "@id": "https://www.lalanicomputers.com/#localbusiness"
    },
    "areaServed": ["Mumbai", "Navi Mumbai", "Thane", "India"],
    "url": "https://www.lalanicomputers.com/solutions/custom-pc-builds",
    "description": "Custom-assembled PCs and workstations in Mumbai using genuine OEM components, transparent BOM quotes, and 24-hour stress testing before delivery."
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.lalanicomputers.com" },
      { "@type": "ListItem", "position": 2, "name": "Solutions", "item": "https://www.lalanicomputers.com/solutions" },
      { "@type": "ListItem", "position": 3, "name": "Custom PC Builds", "item": "https://www.lalanicomputers.com/solutions/custom-pc-builds" }
    ]
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Why buy a custom PC from Lalani Computers instead of standard shops?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "With over 30 years of corporate IT experience, we guarantee 100% genuine components, transparent Bill of Materials (BOM) pricing, and enterprise-grade reliability."
        }
      },
      {
        "@type": "Question",
        "name": "Should my office use pre-built desktops or custom-built PCs?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "While branded desktops are great for standard use, power users (like 3D animators or financial analysts) require custom workstations."
        }
      },
      {
        "@type": "Question",
        "name": "Do custom assembled PCs come with a warranty?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. Every individual component carries its official OEM warranty. Furthermore, we run a strict 24-hour stress test on every rig before delivery."
        }
      }
    ]
  };

  const faqItems = [
    {
      question: "Why buy a custom PC from Lalani Computers instead of standard shops?",
      answer: "With over 30 years of corporate IT experience, we guarantee 100% genuine components, transparent Bill of Materials (BOM) pricing, and enterprise-grade reliability."
    },
    {
      question: "Should my office use pre-built desktops or custom-built PCs?",
      answer: "While branded desktops are great for standard use, power users (like 3D animators or financial analysts) require custom workstations."
    },
    {
      question: "Do custom assembled PCs come with a warranty?",
      answer: "Absolutely. Every individual component carries its official OEM warranty. Furthermore, we run a strict 24-hour stress test on every rig before delivery."
    }
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="bg-warm-bg1 border-b border-primary/10">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-4 flex flex-wrap items-center gap-2 text-sm text-text-dark/60 font-medium">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link href="/solutions" className="hover:text-primary transition-colors">Solutions</Link>
          <span>/</span>
          <span className="text-primary truncate max-w-[200px] md:max-w-none">Custom PC Builds</span>
        </div>
      </div>

      <Section variant="light" className="pt-16 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <Typography variant="h1" className="mb-6">Best PC Builder in Mumbai</Typography>
            <Typography variant="lead">
              Don't settle for pre-built compromises. We design, assemble, and stress-test custom workstations for gamers, 3D animators, and heavy-duty corporate environments.
            </Typography>
            <div className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-4">
              <a href="#workstation-builder" className={buttonClasses({ size: "lg" })}>Build Spec Sheet</a>
              <Link href="/contact" className={buttonClasses({ variant: "secondary", size: "lg", className: "bg-white" })}>Consult Our PC Builders</Link>
            </div>
          </FadeIn>
        </div>
      </Section>

      <section className="bg-warm-bg1/60 py-8 border-t border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <p className="text-sm md:text-base text-text-dark/90 leading-relaxed font-medium">
            Lalani Computers designs and assembles custom PCs and workstations in Fort, Mumbai for CAD, 3D rendering, AI GPU workloads, multi-monitor stock trading, and 4K video editing. Every build uses sealed OEM components logged by serial number, passes 24-hour thermal stress testing, and ships pan-India with GST HSN 8471 invoicing.
          </p>
        </div>
      </section>

      <section id="workstation-builder" className="scroll-mt-24 py-16 bg-warm-bg1/40 border-b border-primary/10">
        <div className="max-w-6xl mx-auto px-4 md:px-6">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "SoftwareApplication",
                name: "Workstation Spec-Sheet Builder",
                applicationCategory: "UtilitiesApplication",
                operatingSystem: "Web",
                offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
                provider: { "@id": "https://www.lalanicomputers.com/#organization" },
                url: "https://www.lalanicomputers.com/solutions/custom-pc-builds#workstation-builder",
              }),
            }}
          />
          <WorkstationSpecBuilder />
        </div>
      </section>

      <Section variant="white" className="border-t border-primary/10">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1">
            <FadeIn direction="left">
              <Typography variant="h2" className="mb-6">Maximum Performance</Typography>
              <Typography variant="body" className="mb-8 text-text-dark/80">
                Whether you are a hardcore gamer or a financial analyst, a custom-built PC gives you maximum performance for every rupee spent. We use only 100% genuine components.
              </Typography>
              <ul className="space-y-4">
                {deliverables.map((item, i) => (
                  <li key={i} className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-success mr-3 flex-shrink-0 mt-0.5" />
                    <Typography variant="body" className="font-medium">{item}</Typography>
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>
          <div className="flex-1 w-full bg-warm-bg1 p-8 rounded-3xl border border-primary/10 shadow-lg relative overflow-hidden group">
            <div className="absolute inset-0 bg-primary/5 group-hover:bg-primary/10 transition-colors"></div>
            <FadeIn direction="right" className="relative z-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm text-primary">
                  <Monitor className="w-8 h-8" />
                </div>
                <div>
                  <Typography variant="h3">Gaming Rigs</Typography>
                  <Typography variant="small" className="text-text-dark/70">RTX GPUs & High Refresh Rates.</Typography>
                </div>
              </div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm text-primary">
                  <Zap className="w-8 h-8" />
                </div>
                <div>
                  <Typography variant="h3">Workstations</Typography>
                  <Typography variant="small" className="text-text-dark/70">Massive RAM for CAD & 3D.</Typography>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm text-primary">
                  <Shield className="w-8 h-8" />
                </div>
                <div>
                  <Typography variant="h3">Reliable Builds</Typography>
                  <Typography variant="small" className="text-text-dark/70">24-hour stress tested.</Typography>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </Section>

      <Section variant="light" className="border-t border-primary/10">
        <div className="max-w-6xl mx-auto">
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto mb-10">
              <Typography variant="h2" className="mb-4">Custom PC & Workstation Build Tiers</Typography>
              <Typography variant="lead">
                Representative build configurations assembled at our Fort, Mumbai facility. Share your workload or target budget for a live parts list and GST invoice quote.
              </Typography>
            </div>
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="overflow-x-auto bg-white rounded-2xl border border-primary/10 shadow-sm">
              <table className="w-full text-left border-collapse min-w-[740px]">
                <thead>
                  <tr className="bg-primary text-white text-sm">
                    <th className="py-4 px-5 font-semibold">Build Tier</th>
                    <th className="py-4 px-5 font-semibold">Typical Hardware Profile</th>
                    <th className="py-4 px-5 font-semibold">Ideal Workloads</th>
                    <th className="py-4 px-5 font-semibold">Build Time</th>
                    <th className="py-4 px-5 font-semibold">Quote</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/10 text-sm text-text-dark/85">
                  {buildTiers.map((row) => (
                    <tr key={row.tier} className="hover:bg-warm-bg1/60 transition-colors">
                      <td className="py-4 px-5 font-semibold text-primary whitespace-nowrap">{row.tier}</td>
                      <td className="py-4 px-5">{row.specs}</td>
                      <td className="py-4 px-5">{row.workloads}</td>
                      <td className="py-4 px-5 font-medium whitespace-nowrap">{row.timeline}</td>
                      <td className="py-4 px-5 whitespace-nowrap">
                        <Link href="/contact" className="text-primary font-semibold hover:underline">Get BOM</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-text-dark/65 mt-4 mb-12 text-center">
              Prefer OEM-branded mobile or tower workstations? Compare Dell Precision, HP Z-Series, and Lenovo ThinkStation options on our{" "}
              <Link href="/products/computing" className="text-primary font-medium hover:underline">Corporate Computing &amp; Workstations page</Link>.
            </p>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="text-center max-w-3xl mx-auto mb-8">
              <Typography variant="h2" className="mb-3">6-Point QA & 24-Hour Stress-Test Checklist</Typography>
              <Typography variant="body" className="text-text-dark/75">
                Every desktop and workstation goes through our bench validation process before dispatch in Mumbai.
              </Typography>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {qaChecklist.map((step, i) => (
                <div key={step.title} className="bg-white p-6 rounded-2xl border border-primary/10 shadow-sm">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0">
                      {i + 1}
                    </span>
                    <Typography variant="h3" className="text-base">{step.title}</Typography>
                  </div>
                  <Typography variant="small" className="text-text-dark/75 leading-relaxed">{step.desc}</Typography>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </Section>

      <Section variant="white" className="border-t border-primary/10">
        <div className="max-w-4xl mx-auto mb-12 text-center">
          <FadeIn>
            <Typography variant="h2" className="mb-4">Frequently Asked Questions</Typography>
            <Typography variant="lead">Common questions about custom PC building.</Typography>
          </FadeIn>
        </div>
        <FadeIn delay={0.2} direction="up">
          <FAQAccordion items={faqItems} />
        </FadeIn>
      </Section>

      <Section variant="light" className="border-t border-primary/10">
        <div className="max-w-4xl mx-auto">
          <FadeIn delay={0.2}>
            <div className="p-8 md:p-12 bg-white border border-primary/10 shadow-lg rounded-2xl flex flex-col items-center text-center max-w-3xl mx-auto">
              <Typography variant="h2" className="mb-4">Ready to Build Your Dream PC?</Typography>
              <Typography variant="body" className="text-text-dark/80 mb-8 max-w-xl">
                Send us your required specifications or budget, and our engineers will reply with a custom parts list and quote within hours.
              </Typography>
              <a 
                href={`https://wa.me/919323332850?text=${encodeURIComponent(`Hi, I am looking for a custom PC build. Can you help me draft a parts list and quote?`)}`} 
                target="_blank" 
                rel="noopener noreferrer" className={buttonClasses({ variant: "whatsapp", size: "lg", className: "flex items-center gap-2 text-lg" })}>
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
                  Get a Custom BOM & Quote
                </a>
            </div>
          </FadeIn>
        </div>
      </Section>

      <Section variant="light" className="border-t border-primary/10">
        <div className="max-w-4xl mx-auto">
          <FadeIn>
            <Typography variant="h2" className="text-center mb-4">Related Guides</Typography>
            <Typography variant="lead" className="text-center mb-12 max-w-2xl mx-auto">
              Read our expert advice on IT infrastructure.
            </Typography>
          </FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "CAD & 3D Rendering Workstations", url: "/solutions/custom-pc-builds/cad-3d-rendering-workstations" },
              { title: "AI, ML & Local LLM GPU Workstations", url: "/solutions/custom-pc-builds/ai-ml-gpu-workstations" },
              { title: "Multi-Monitor Stock Trading PCs", url: "/solutions/custom-pc-builds/trading-desk-pcs" },
              { title: "4K Video Editing Workstations", url: "/solutions/custom-pc-builds/video-editing-workstations" },
              { title: "2027 IT Hardware Buying Guide", url: "/solutions/custom-pc-builds/hardware-buying-guide" },
              { title: "Corporate Workstation & Dock Guide 2027", url: "/products/peripherals-power/workstation-buying-guide" },
            ].map((guide, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <Link href={guide.url} className="block group bg-white rounded-xl p-6 border border-primary/10 hover:shadow-md hover:border-primary/30 transition-all">
                  <div className="flex items-center justify-between">
                    <Typography variant="h3" className="text-lg group-hover:text-primary transition-colors">{guide.title}</Typography>
                    <svg className="w-5 h-5 text-primary/50 group-hover:text-primary transform group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
