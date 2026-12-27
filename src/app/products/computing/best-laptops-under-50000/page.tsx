import React from "react";
import { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { FadeIn } from "@/components/ui/FadeIn";
import { buttonClasses } from "@/components/ui/Button";
import Link from "next/link";
import { ArticleByline } from "@/components/ui/ArticleByline";
import Image from "next/image";

import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/products/computing/best-laptops-under-50000",
  title: "Best Business Laptops Under ₹50,000 (2027 Guide)",
  description:
    "Compare reliable office laptops under ₹50,000 from HP, Lenovo & Dell. See specs, RAM/SSD upgradeability, warranty notes & GST bulk quotes in Mumbai.",
  type: "article",
});

const comparisonRows = [
  { model: "HP 255 G10", bestFor: "Admin, sales & spreadsheet teams", highlights: "Anti-glare display, NVMe SSD boot speed, sturdy daily chassis" },
  { model: "Lenovo V14 (Ryzen 3)", bestFor: "Budget field & startup teams", highlights: "Spill-resistant keyboard, built-in TPM security, compact 14-inch body" },
  { model: "Dell DC15250", bestFor: "Accounting, Tally & finance desks", highlights: "15.6-inch screen, numeric keypad, ExpressCharge battery support" },
];

export default function BestLaptopsUnder50kPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "datePublished": "2026-12-26",
        "dateModified": "2026-12-27",
        "headline": "Best Business Laptops Under ₹50,000 in India (2027 Guide)",
        "description": "Compare reliable office laptops under ₹50,000 from HP, Lenovo & Dell. See specs, RAM/SSD upgradeability, warranty notes & GST bulk quotes in Mumbai.",
        "image": "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
        "author": { "@id": "https://www.lalanicomputers.com/#organization" },
        "publisher": { "@id": "https://www.lalanicomputers.com/#organization" }
      },
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.lalanicomputers.com" },
          { "@type": "ListItem", "position": 2, "name": "Products", "item": "https://www.lalanicomputers.com/products" },
          { "@type": "ListItem", "position": 3, "name": "Computing", "item": "https://www.lalanicomputers.com/products/computing" },
          { "@type": "ListItem", "position": 4, "name": "Best Laptops Under ₹50,000", "item": "https://www.lalanicomputers.com/products/computing/best-laptops-under-50000" }
        ]
      },
      {
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Can I order 5 to 50 laptops under ₹50,000 with GST invoicing?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. Lalani Computers supplies single units and bulk office orders with GST tax invoices from our Fort, Mumbai office, subject to live model availability."
            }
          },
          {
            "@type": "Question",
            "name": "Can RAM or SSD be upgraded before delivery?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Yes. On models with open upgrade slots, we can expand RAM or NVMe SSD capacity before dispatch so teams receive ready-to-use machines."
            }
          }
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
          <Link href="/products" className="hover:text-primary transition-colors">Products</Link>
          <span>/</span>
          <Link href="/products/computing" className="hover:text-primary transition-colors">Computing</Link>
          <span>/</span>
          <span className="text-primary truncate max-w-[200px] md:max-w-none">Best Laptops Under 50,000</span>
        </div>
      </div>

      <article className="pb-16 pt-8 md:pt-12">
        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <FadeIn>
            <div className="mb-8">
              <Typography variant="h1" className="mb-6 leading-tight text-3xl md:text-4xl lg:text-5xl">
                Best Business Laptops Under ₹50,000 in India (2027 Guide)
              </Typography>
              <Typography variant="lead" className="text-text-dark/80 text-xl">
                For office teams under ₹50,000 per seat, prioritize anti-glare displays, fast NVMe SSD boot drives, TPM security, and easy RAM/SSD upgradeability over flashy consumer builds. Here are three practical HP, Lenovo, and Dell models we regularly supply for daily accounting, sales, and startup work.
              </Typography>
            <ArticleByline reviewedDate="27 Dec 2026" className="mt-4" />
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={0.1}>
          <div className="max-w-5xl mx-auto px-4 md:px-6 mb-12">
            <div className="relative w-full aspect-[21/9] md:aspect-[2.5/1] rounded-3xl overflow-hidden shadow-xl border border-primary/10">
              <Image 
                src="https://images.unsplash.com/photo-1496181133206-80ce9b88a853?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" 
                alt="Corporate laptops under 50000"
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        </FadeIn>

        <div className="max-w-3xl mx-auto px-4 md:px-6">
          <FadeIn delay={0.2}>
            <div className="overflow-x-auto bg-white rounded-2xl border border-primary/10 shadow-sm mb-10">
              <table className="w-full text-left border-collapse min-w-[600px]">
                <thead>
                  <tr className="bg-primary text-white text-sm">
                    <th className="py-3.5 px-4 font-semibold">Model</th>
                    <th className="py-3.5 px-4 font-semibold">Best For</th>
                    <th className="py-3.5 px-4 font-semibold">Business Highlights</th>
                    <th className="py-3.5 px-4 font-semibold">Quote</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-primary/10 text-sm text-text-dark/85">
                  {comparisonRows.map((row) => (
                    <tr key={row.model} className="hover:bg-warm-bg1/50 transition-colors">
                      <td className="py-3.5 px-4 font-semibold text-primary whitespace-nowrap">{row.model}</td>
                      <td className="py-3.5 px-4">{row.bestFor}</td>
                      <td className="py-3.5 px-4">{row.highlights}</td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <Link href="/contact" className="text-primary font-semibold hover:underline">Get GST Quote</Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="prose prose-lg prose-headings:text-text-dark prose-headings:font-heading prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h2:text-primary prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3 prose-p:text-text-dark/80 prose-p:leading-relaxed prose-p:mb-6 prose-strong:text-text-dark prose-ul:list-disc prose-ul:pl-6 prose-li:mb-2 prose-li:text-text-dark/80 max-w-none">
              
              <h2>1. HP 255 G10</h2>
              <p>The <strong>HP 255 G10</strong> is a practical entry-level corporate machine. It features a sturdy chassis designed for daily office bumps and an anti-glare display that helps during long working hours. With NVMe storage and expandable RAM, it boots quickly and handles heavy Excel sheets reliably.</p>

              <h2>2. Lenovo V14 (Ryzen 3)</h2>
              <p>Lenovo's V-series is legendary for business durability. The <strong>Lenovo V14 powered by AMD Ryzen 3</strong> brings incredible multi-tasking performance at this price point. The spill-resistant keyboard and built-in TPM (Trusted Platform Module) make it a secure choice for businesses looking to outfit their sales teams on a budget.</p>

              <h2>3. Dell DC15250</h2>
              <p>If you want brand reliability and excellent after-sales support, the <strong>Dell DC15250</strong> is a workhorse. It offers a large 15.6-inch display, a full numeric keypad for accounting tasks, and Dell's express charge technology which gets you back to 80% battery in just an hour.</p>

              <h2>Why Buy from Lalani Computers?</h2>
              <p>E-commerce sites might offer discounts, but they don't offer <strong>B2B corporate billing, custom RAM upgrades before delivery, or dedicated AMC support</strong>. If you are looking to buy 5, 10, or 50 laptops for your new office, contact us for massive bulk discounts.</p>
              
            </div>
            
            <div className="mt-12 p-8 bg-warm-bg1 border border-primary/10 rounded-2xl flex flex-col items-center text-center">
              <Typography variant="h3" className="mb-3">Need These Laptops for Your Office?</Typography>
              <p className="text-text-dark/80 mb-6 max-w-lg">
                Whether you need a single machine or a bulk order for your corporate office, our team at Lalani Computers guarantees the best pricing in Mumbai.
              </p>
              <a 
                href={`https://wa.me/919323332850?text=${encodeURIComponent(`Hi, I am interested in laptops under 50,000. I need a quote.`)}`} 
                target="_blank" 
                rel="noopener noreferrer" className={buttonClasses({ variant: "whatsapp", size: "lg", className: "flex items-center gap-2" })}>
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
                  Get Corporate Quote
                </a>
            </div>
            <div className="mt-10 pt-8 border-t border-primary/10">
              <Typography variant="h3" className="text-lg mb-4">Related Laptop Guides &amp; Services</Typography>
              <div className="flex flex-wrap gap-3 text-sm font-medium">
                <Link href="/products/computing" className="text-primary hover:underline">Corporate Laptops &amp; Desktops</Link>
                <span className="text-text-dark/30">|</span>
                <Link href="/products/computing/best-laptops-under-60000" className="text-primary hover:underline">Under ₹60,000 Picks</Link>
                <span className="text-text-dark/30">|</span>
                <Link href="/products/computing/best-laptops-under-75000" className="text-primary hover:underline">Under ₹75,000 Picks</Link>
                <span className="text-text-dark/30">|</span>
                <Link href="/products/computing/laptop-buying-guide" className="text-primary hover:underline">Top 10 Buying Guide 2027</Link>
                <span className="text-text-dark/30">|</span>
                <Link href="/products/computing/commercial-vs-consumer-laptops" className="text-primary hover:underline">Commercial vs Consumer</Link>
                <span className="text-text-dark/30">|</span>
                <Link href="/repair" className="text-primary hover:underline">SSD/RAM Upgrades &amp; Repair</Link>
                <span className="text-text-dark/30">|</span>
                <Link href="/solutions/amc-support" className="text-primary hover:underline">Corporate IT AMC</Link>
              </div>
            </div>
          </FadeIn>
        </div>
      </article>
    </>
  );
}
