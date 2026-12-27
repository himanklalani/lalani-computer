import React from "react";
import { GuideLayout } from "@/components/ui/GuideLayout";
import { RepairDecisionHelper } from "@/components/tools/RepairDecisionHelper";
import { Metadata } from "next";
import Link from "next/link";

import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/solutions/repairs/repair-vs-replace-guide",
  title: "IT Hardware Repair vs Replace Guide Mumbai (2027)",
  description:
    "Decide when to upgrade RAM/SSD, repair a motherboard, or replace aging office laptops with GST-invoiced fleets across Mumbai. Honest decision matrix.",
  type: "article",
});

export default function RepairVsReplaceGuide() {
  const sections = [
    {
      title: "1. The 5-Year Rule for IT Hardware",
      intro: "Generally, corporate laptops and desktops have an optimal lifespan of 4 to 5 years. However, this isn't a hard limit.",
      bullets: [
        {
          title: "When to Repair/Upgrade:",
          desc: "If the machine is under 4 years old but feels sluggish, it is almost always more cost-effective to upgrade the RAM and swap the old HDD for a high-speed SSD."
        },
        {
          title: "When to Replace:",
          desc: "If the machine is over 5 years old and the processor itself is bottlenecking modern software (for example, running 2027 rendering software on a 6th Gen Intel Core processor), upgrading RAM will not fix the CPU bottleneck."
        }
      ]
    },
    {
      title: "2. Cost vs. Value Analysis",
      intro: "A major factor for corporate IT managers is capital expenditure (CapEx) vs. operational expenditure (OpEx).",
      bullets: [
        {
          title: "The Upgrade Advantage:",
          desc: "A massive fleet upgrade (e.g., adding 16GB RAM and 512GB NVMe SSDs to 50 laptops) costs a fraction of buying 50 new machines, instantly extending fleet life by 2-3 years."
        },
        {
          title: "The Replacement Advantage:",
          desc: "New machines come with fresh 3-year manufacturer warranties, modern security protocols (like TPM 2.0 for Windows 11), and significantly better battery life for hybrid workforces."
        }
      ]
    },
    {
      title: "3. Common Hardware Failures",
      intro: "Not all hardware failures mean the machine is dead. Let's look at common issues:",
      bullets: [
        {
          title: "Motherboard Failure (Dead Laptop):",
          desc: (
            <>
              Often caused by blown MOSFETs, shorted capacitors, or power rail faults. Our chip-level technicians restore circuits via{" "}
              <Link href="/repair/motherboard-component-repair" className="text-primary font-semibold underline underline-offset-2 hover:opacity-80">
                motherboard &amp; micro-soldering repairs
              </Link>{" "}
              with a 30-day service warranty, saving you from a costly replacement.
            </>
          )
        },
        {
          title: "Swollen Batteries & Broken Hinges:",
          desc: (
            <>
              These are standard wear-and-tear items. Replacing a battery or screen hinge is routine and affordable through our{" "}
              <Link href="/repair/laptop-desktop-repairs" className="text-primary font-semibold underline underline-offset-2 hover:opacity-80">
                laptop &amp; desktop repair services
              </Link>{" "}
              with convenient doorstep pickup across Mumbai.
            </>
          )
        },
        {
          title: "Liquid Spills & Unfixable Damage:",
          desc: (
            <>
              If water or coffee is spilled on a laptop, immediately disconnect the power and schedule a doorstep collection. If severe corrosion destroys multi-layer circuitry, replace it cleanly via our{" "}
              <Link href="/products/computing" className="text-primary font-semibold underline underline-offset-2 hover:opacity-80">
                corporate laptop procurement desk
              </Link>{" "}
              with GST invoicing and data transfer support.
            </>
          )
        }
      ]
    },
    {
      title: "4. The Security Factor",
      intro: "For enterprise clients in Mumbai, security dictates hardware lifecycles.",
      bullets: [
        {
          title: "Data Destruction vs. Data Migration:",
          desc: (
            <>
              When decommissioning aging machines, Lalani Computers provides tamper-proof NIST 800-88 compliant data wiping with itemized serial audit logs as part of our corporate IT asset retirement process.
            </>
          )
        },
        {
          title: "TPM 2.0 and Windows 11:",
          desc: "Many older machines do not support Windows 11 natively due to missing TPM 2.0 chips. If your corporate compliance requires Windows 11, you may be forced to replace the hardware."
        }
      ]
    }
  ];

  const decisionMatrix = [
    { age: "Under 3 years", symptom: "Slow boot, laggy Excel or browser", bestPath: "Upgrade to NVMe SSD + 16GB RAM", why: "Extends useful life by 2 to 3 years for far less than a new chassis." },
    { age: "Under 4 years", symptom: "Cracked screen, swollen battery, loose hinge", bestPath: "Targeted OEM part repair", why: "CPU and motherboard remain current; repair keeps original Windows license." },
    { age: "3 to 4 years", symptom: "Dead board, shorted 19V rail or BIOS fault", bestPath: "Component-level board diagnosis", why: "Cost-effective if CPU meets Windows 11 & app specs and board is uncorroded." },
    { age: "4 to 5 years", symptom: "Multiple faults plus battery & screen wear", bestPath: "Repair only if budget is tight; plan refresh", why: "Compare cumulative repair quote against a new 3-year OEM warranty unit." },
    { age: "5+ years or no TPM 2.0", symptom: "Heavy corrosion, obsolete CPU, OS compliance block", bestPath: "Replace with new commercial laptop", why: "Avoids repeat downtime and restores Windows 11 security and battery life." },
  ];

  const helperSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Repair vs. Upgrade vs. Replace Helper",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: "https://www.lalanicomputers.com/solutions/repairs/repair-vs-replace-guide#repair-decision-helper",
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    provider: { "@id": "https://www.lalanicomputers.com/#organization" },
    description: "Free decision helper to check whether upgrading RAM/SSD, repairing a fault, or replacing an aging office laptop or desktop makes practical sense.",
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(helperSchema) }} />
      <GuideLayout
      canonicalPath="/solutions/repairs/repair-vs-replace-guide"
      breadcrumbParent={{ name: "IT Repairs", href: "/repair" }}
      datePublished="2026-12-26"
      dateModified="2026-12-27"
      reviewedLabel="27 Dec 2026"
      breadcrumbTopic="Repair vs Replace Guide"
      title="IT Hardware: Repair vs. Replace Guide 2027"
      description="Decide whether upgrading RAM/SSD, repairing a motherboard, or replacing aging laptops makes better financial sense for Mumbai teams."
      introTitle="Making the Right IT Investment Decision"
      introParagraphs={[
        "Quick rule: if a business laptop is under 4 years old with a capable CPU, an NVMe SSD, RAM upgrade, or component repair usually extends life by 2 to 3 years for a fraction of replacement cost. If it is over 5 years old, lacks TPM 2.0 for Windows 11, or faces major corrosion, replacing it with a new OEM unit makes more sense.",
        "In this guide, our Fort, Mumbai hardware engineers break down the exact checkpoints we use before recommending repair, upgrade, or replacement."
      ]}
      afterIntro={
        <div className="space-y-8 mt-8">
          <div id="repair-decision-helper" className="scroll-mt-24">
            <RepairDecisionHelper />
          </div>
          <div className="overflow-x-auto bg-white rounded-2xl border border-primary/10 shadow-sm">
            <table className="w-full text-left border-collapse min-w-[640px] text-sm">
              <thead>
                <tr className="bg-primary text-white">
                  <th className="py-3.5 px-4 font-semibold">Device Age</th>
                  <th className="py-3.5 px-4 font-semibold">Observed Symptom</th>
                  <th className="py-3.5 px-4 font-semibold">Recommended Path</th>
                  <th className="py-3.5 px-4 font-semibold">Why</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-primary/10 text-text-dark/85">
                {decisionMatrix.map((row) => (
                  <tr key={row.age + row.symptom} className="hover:bg-warm-bg1/50 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-primary whitespace-nowrap">{row.age}</td>
                    <td className="py-3.5 px-4">{row.symptom}</td>
                    <td className="py-3.5 px-4 font-medium">{row.bestPath}</td>
                    <td className="py-3.5 px-4">{row.why}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      }
      sections={sections}
      conclusionTitle="Final Verdict"
      conclusionParagraphs={[
        "Before approving a full fleet replacement, get a quick diagnostic on your existing machines. A clean OS reload and NVMe SSD upgrade often solves day-to-day slowdowns.",
        (
          <span key="conclusion-bridge">
            Lalani Computers supports{" "}
            <Link href="/repair" className="text-primary font-semibold underline underline-offset-2 hover:opacity-80">
              doorstep hardware repair in Mumbai
            </Link>
            ,{" "}
            <Link href="/solutions/amc-support" className="text-primary font-semibold underline underline-offset-2 hover:opacity-80">
              preventative corporate IT AMC
            </Link>
            , and{" "}
            <Link href="/products/computing" className="text-primary font-semibold underline underline-offset-2 hover:opacity-80">
              new corporate laptop supply
            </Link>
            . For unrepairable retired fleets, we also offer{" "}
            <Link href="/buyback" className="text-primary font-semibold underline underline-offset-2 hover:opacity-80">
              corporate IT asset buyback
            </Link>.
          </span>
        )
      ]}
      ctaTitle="Need an Expert Opinion?"
      ctaDescription="Schedule a doorstep hardware diagnosis in Mumbai or book an on-site corporate fleet assessment. We will tell you honestly if it's worth repairing."
      ctaButtonText="Book Doorstep Diagnostic"
      ctaWhatsAppMessage="Hi, I would like to get a diagnostic assessment for my IT hardware to see if it should be repaired or replaced."
    />
    </>
  );
}
