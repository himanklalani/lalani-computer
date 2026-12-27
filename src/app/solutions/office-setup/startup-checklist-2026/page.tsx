import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { GuideLayout } from "@/components/ui/GuideLayout";

import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/solutions/office-setup/startup-checklist-2026",
  title: "Startup Office IT Setup Checklist (2027) | Lalani",
  description:
    "Step-by-step IT setup checklist for new Indian startups and branch offices: laptops, Cat6 cabling, Wi-Fi 6, firewalls, UPS backup & AMC planning.",
  type: "article",
});

export default function GuidePage() {
  return (
    <GuideLayout
      canonicalPath="/solutions/office-setup/startup-checklist-2026"
      breadcrumbParent={{ name: "Office IT Setup", href: "/solutions/office-setup" }}
      datePublished="2026-12-26"
      dateModified="2026-12-27"
      reviewedLabel="27 Dec 2026"
      breadcrumbTopic="Startup Checklist"
      title="2027 Startup IT Checklist"
      description="Plan networking, business laptops, UPS backup, and security before move-in day so your team works smoothly from Day 1."
      introTitle="The 90-Day Trap for New Offices"
      introParagraphs={[
        "Many startups save upfront by installing consumer Wi-Fi routers and mismatched retail laptops. Within 90 days, video calls drop during client meetings, network printers disappear, and unmanaged laptops create security gaps.",
        "Setting up commercial-grade cabling, PoE switching, business laptops, and firewall rules during interiors prevents expensive rework later."
      ]}
      sections={[
        {
          title: "The Network Backbone",
          intro: "Your network is the nervous system of your startup. If it goes down, work stops. Don't skimp here.",
          bullets: [
            {
              title: "Enterprise Access Points",
              desc: "Ditch the consumer router. Use ceiling-mounted APs (like Ubiquiti UniFi or Aruba) that can handle 50+ simultaneous active connections per device without dropping packets."
            },
            {
              title: "Structured Cabling",
              desc: "Run CAT6 cables to every workstation. Wi-Fi is great for laptops, but VoIP phones, printers, and heavy workstations should always be hardwired for zero latency."
            },
            {
              title: "Dual-WAN Firewalls",
              desc: "Use a hardware firewall (like Fortinet or Sophos) that automatically switches to a backup internet line if your primary ISP goes down."
            }
          ]
        },
        {
          title: "End-User Hardware",
          intro: "Not all roles need the same machine. Avoid the trap of 'one size fits all.'",
          bullets: [
            {
              title: "Developers & Designers",
              desc: "High-performance custom rigs or enterprise-grade mobile workstations (Dell Precision/HP ZBook) with dedicated GPUs and 32GB+ RAM."
            },
            {
              title: "Sales & Management",
              desc: "Ultrabooks with extreme battery life, strong webcams, and MIL-SPEC durability for travel (Lenovo ThinkPad/Dell Latitude)."
            },
            {
              title: "Standard Desk Workers",
              desc: "Space-saving Tiny PCs or All-in-Ones (AIO) that keep the desk looking incredibly clean while offering reliable performance."
            }
          ]
        },
        {
          title: "Data & Security",
          intro: "Data loss isn't just a corporate problem; startups are the most vulnerable to ransomware.",
          bullets: [
            {
              title: "Centralized NAS",
              desc: "A local Network Attached Storage (NAS) drive acts as a rapid local backup for large design files or video projects that take too long to sync to the cloud."
            },
            {
              title: "Endpoint Security",
              desc: "Managed antivirus is non-negotiable. If a remote employee clicks a phishing link, you need software that isolates their machine instantly."
            }
          ]
        }
      ]}
      conclusionTitle="Stop Guessing. Start Building."
      conclusionParagraphs={[
        "You have a business to build. Do not waste move-in week troubleshooting subnet masks, missing patch panels, or mismatched laptop chargers.",
        (
          <span key="office-readiness-links">
            Moving into a commercial building in Mumbai? Read our{" "}
            <Link href="/solutions/office-setup/mumbai-office-it-readiness-guide" className="text-primary font-semibold underline underline-offset-2 hover:opacity-80">
              Mumbai Office Tower IT Readiness Guide
            </Link>{" "}
            for pre-ceiling cabling and night-work rules, size your hardware using our{" "}
            <Link href="/solutions/office-network-setup-india" className="text-primary font-semibold underline underline-offset-2 hover:opacity-80">
              Office Network BOM Estimator
            </Link>
            , or lock in post-handover{" "}
            <Link href="/solutions/amc-support" className="text-primary font-semibold underline underline-offset-2 hover:opacity-80">
              corporate IT AMC support
            </Link>.
          </span>
        )
      ]}
      ctaTitle="Launch Without the Tech Headaches"
      ctaDescription="Tell us your headcount and floor plan. We will map out your office IT setup and share an itemized Bill of Materials (BOM)."
      ctaButtonText="Get Your Free Setup Plan"
      ctaWhatsAppMessage="Hi Lalani Computers, we are setting up a new office/startup. Can you help us with an IT infrastructure quote?"
    />
  );
}
