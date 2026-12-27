import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { GuideLayout } from "@/components/ui/GuideLayout";

import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  path: "/solutions/amc-support/amc-checklist",
  title: "Definitive IT AMC Checklist 2027 | Lalani Computers",
  description:
    "Evaluate corporate IT AMC contracts in India: SLA response targets, spare-parts coverage, preventative checks, escalation paths & asset registers.",
  type: "article",
});

export default function GuidePage() {
  return (
    <GuideLayout
      canonicalPath="/solutions/amc-support/amc-checklist"
      breadcrumbParent={{ name: "AMC Support", href: "/solutions/amc-support" }}
      datePublished="2026-12-26"
      dateModified="2026-12-27"
      reviewedLabel="27 Dec 2026"
      breadcrumbTopic="AMC Checklist"
      title="Definitive AMC Checklist for 2027"
      description="Compare proactive Annual Maintenance Contracts (AMCs) before signing so your team avoids reactive break-fix downtime."
      introTitle="The Problem with 'Break-Fix' IT"
      introParagraphs={[
        "Under a reactive break-fix model, you wait until a server crashes, a network drops, or a laptop stops booting before calling a technician. By the time help arrives, your team has already lost hours of billable work.",
        "A practical corporate AMC in 2027 pairs scheduled preventative maintenance with clear on-site response expectations across Mumbai."
      ]}
      sections={[
        {
          title: "Proactive Health Monitoring",
          intro: "Your AMC provider shouldn't be blind to your network health.",
          bullets: [
            {
              title: "Remote Monitoring & Management (RMM)",
              desc: "The contract must include software agents installed on your servers and endpoints. These agents detect failing hard drives, overheating CPUs, and out-of-date antivirus definitions before the user even notices a problem."
            },
            {
              title: "Automated Patching",
              desc: "Cyber threats evolve daily. Your AMC must cover automated, scheduled deployment of OS updates and security patches across your entire fleet to close vulnerabilities."
            }
          ]
        },
        {
          title: "SLA-Backed Response Times",
          intro: "'We'll send someone over soon' is not an acceptable business response.",
          bullets: [
            {
              title: "Guaranteed Turnaround",
              desc: "Look for strict Service Level Agreements (SLAs). For critical server down scenarios, you need guaranteed 2-hour or 4-hour on-site response times."
            },
            {
              title: "Dedicated Account Managers",
              desc: "You shouldn't have to explain your network topology to a new junior technician every time you call. You need a dedicated technical manager who understands your exact infrastructure history."
            }
          ]
        },
        {
          title: "Comprehensive Hardware Coverage",
          intro: "Read the fine print. Many cheap AMCs cover 'service only,' meaning you still pay full retail price for replacement parts.",
          bullets: [
            {
              title: "Comprehensive AMCs",
              desc: "Opt for a contract that covers both service and replacement parts for major components like motherboards, power supplies, and RAM."
            },
            {
              title: "Standby Equipment",
              desc: "If a critical firewall or switch dies and needs to be sent to the OEM for warranty repair (which can take weeks), your AMC provider must supply a temporary standby unit to keep your office online."
            }
          ]
        }
      ]}
      conclusionTitle="Shift from Reactive to Proactive"
      conclusionParagraphs={[
        "A clear AMC keeps office systems maintained on schedule so staff do not lose hours waiting for ad-hoc repairs.",
        (
          <span key="amc-checklist-links">
            Map your laptops, servers, switches, and Mumbai response zone inside our{" "}
            <Link href="/solutions/amc-support#amc-planner" className="text-primary font-semibold underline underline-offset-2 hover:opacity-80">
              IT AMC Scope &amp; SLA Planner
            </Link>
            , or book a one-off fix via{" "}
            <Link href="/repair" className="text-primary font-semibold underline underline-offset-2 hover:opacity-80">
              Doorstep IT Hardware Repair
            </Link>.
          </span>
        )
      ]}
      ctaTitle="Upgrade Your IT Support"
      ctaDescription="Tired of waiting hours for IT help? Share your team size and hardware count, and we'll provide a transparent AMC proposal today."
      ctaButtonText="Request an AMC Quote"
      ctaWhatsAppMessage="Hi Lalani Computers, I'm interested in an AMC for our office. Can we discuss a quote?"
    />
  );
}
