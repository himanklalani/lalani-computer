import React from "react";
import { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { FadeIn } from "@/components/ui/FadeIn";
import { buttonClasses } from "@/components/ui/Button";
import Link from "next/link";
import { ArticleByline } from "@/components/ui/ArticleByline";

import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/products/peripherals-power/workstation-buying-guide",
  title: "Corporate Workstation & Dock Guide 2027 | Lalani",
  description:
    "Build consistent corporate desk setups with USB-C docks, dual monitors, ergonomic peripherals & sized UPS backup across Mumbai offices.",
  type: "article",
});

export default function GuidePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "datePublished": "2026-12-26",
        "dateModified": "2026-12-27",
        "headline": "The Complete Corporate Workstation & Accessories Guide 2027",
        "description": "Build consistent corporate desk setups with USB-C docks, dual monitors, ergonomic peripherals & sized UPS backup across Mumbai offices.",
        "url": "https://www.lalanicomputers.com/products/peripherals-power/workstation-buying-guide",
        "author": { "@id": "https://www.lalanicomputers.com/#organization" },
        "publisher": { "@id": "https://www.lalanicomputers.com/#organization" },
        "mainEntityOfPage": "https://www.lalanicomputers.com/products/peripherals-power/workstation-buying-guide"
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.lalanicomputers.com" },
          { "@type": "ListItem", "position": 2, "name": "Products", "item": "https://www.lalanicomputers.com/products" },
          { "@type": "ListItem", "position": 3, "name": "Peripherals & Power", "item": "https://www.lalanicomputers.com/products/peripherals-power" },
          { "@type": "ListItem", "position": 4, "name": "Corporate Workstation Guide 2027", "item": "https://www.lalanicomputers.com/products/peripherals-power/workstation-buying-guide" }
        ]
      }
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="bg-warm-bg1 border-b border-primary/10">
        <div className="max-w-4xl mx-auto px-4 md:px-6 py-4 flex flex-wrap items-center gap-2 text-sm text-text-dark/60 font-medium">
          <Link href="/" className="hover:text-primary transition-colors">Home</Link>
          <span>/</span>
          <Link href="/solutions" className="hover:text-primary transition-colors">Solutions</Link>
          <span>/</span>
          <span className="text-primary truncate max-w-[200px] md:max-w-none">Guides</span>
        </div>
      </div>

      <Section variant="light" className="pt-16 pb-12">
        <div className="max-w-3xl mx-auto text-center">
          <FadeIn>
            <Typography variant="h1" className="mb-6">The Complete Corporate Workstation &amp; Accessories Guide 2027</Typography>
            <Typography variant="lead">
              OEM docking stations, dual monitors, ergonomic peripherals: everything you need to build the perfect high-productivity desk setup.
            </Typography>
            <ArticleByline reviewedDate="27 Dec 2026" className="mt-4" />
          </FadeIn>
        </div>
      </Section>

      <Section variant="white" className="border-t border-primary/10">
        <div className="max-w-3xl mx-auto">
          <FadeIn delay={0.1}>
            <article className="prose prose-lg prose-headings:text-text-dark prose-headings:font-heading prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h2:text-primary prose-p:text-text-dark/80 prose-p:leading-relaxed prose-p:mb-6 prose-strong:text-text-dark prose-ul:list-disc prose-ul:pl-6 max-w-none">
              
              <h2>Plan Every Desk Setup in One Standard BOM</h2>
              <p>A consistent corporate desk cuts IT support tickets more than almost any other small upgrade. Standardize USB-C docking stations, monitor inputs, keyboards, and UPS capacity across departments so new hires plug in one cable and spares stay interchangeable.</p>

              <h2>Key Hardware Checkpoints</h2>
              <ul>
                <li><strong>USB-C &amp; Thunderbolt Docks:</strong> Match power delivery (65W, 90W, or 100W+) and dual-display output to your actual laptop lineup so employees do not lose charge under load.</li>
                <li><strong>Monitors:</strong> Pick 24-inch or 27-inch IPS panels with DisplayPort/HDMI inputs and height-adjustable stands for long finance, engineering, or analytics shifts.</li>
                <li><strong>Ergonomic Peripherals:</strong> Standardize wireless or wired keyboard-and-mouse kits with reliable warranty replacement across floors.</li>
                <li><strong>UPS Backup Sizing:</strong> Size APC or Vertiv UPS units for clean shutdown during Mumbai voltage dips, keeping desktops, routers, and NAS drives protected.</li>
              </ul>

              <h2>Rollout Steps for Office Floors</h2>
              <p><strong>1. Audit Existing Desks:</strong> Note laptop charging ports, monitor counts, wall power sockets, and network drops per bay.</p>
              <p><strong>2. Draft a Role-Wise BOM:</strong> Separate admin desks, dual-monitor finance desks, and high-wattage CAD or rendering bays before quoting.</p>
              <p><strong>3. Stage &amp; Deploy:</strong> Pair desk accessories with <Link href="/products/peripherals-power" className="text-primary font-semibold underline underline-offset-2 hover:opacity-80">UPS systems, docks, and monitors</Link>, <Link href="/products/computing" className="text-primary font-semibold underline underline-offset-2 hover:opacity-80">branded corporate laptops</Link>, or <Link href="/solutions/custom-pc-builds" className="text-primary font-semibold underline underline-offset-2 hover:opacity-80">custom workstation builds</Link>.</p>
              <p><strong>4. Keep Hardware Running:</strong> Cover deployed desks under <Link href="/solutions/amc-support" className="text-primary font-semibold underline underline-offset-2 hover:opacity-80">corporate IT AMC</Link> or schedule <Link href="/repair" className="text-primary font-semibold underline underline-offset-2 hover:opacity-80">doorstep hardware repairs</Link> across Mumbai.</p>

              <h2>Retiring Legacy Desk Hardware</h2>
              <p>When replacing full corporate floors, eligible bulk retired units can be evaluated separately under our <Link href="/buyback" className="text-primary font-semibold underline underline-offset-2 hover:opacity-80">corporate IT asset buyback program</Link>.</p>
            </article>
          </FadeIn>

          <FadeIn delay={0.2} className="mt-16">
            <div className="p-8 bg-warm-bg1 border border-primary/10 rounded-2xl flex flex-col items-center text-center">
              <Typography variant="h3" className="mb-3">Need Expert Assistance?</Typography>
              <p className="text-text-dark/80 mb-6 max-w-lg">
                Our engineers are ready to help you implement these strategies. Get a customized quote today.
              </p>
              <a
                href={`https://wa.me/919323332850?text=${encodeURIComponent(`Hi, I read your guide and I'm interested in discussing IT solutions.`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses({ variant: "whatsapp", size: "lg" })}
              >
                Chat with an Expert
              </a>
            </div>
          </FadeIn>
        </div>
      </Section>
    </>
  );
}
