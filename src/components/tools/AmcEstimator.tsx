"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Check, Copy, ArrowRight, ShieldCheck } from "lucide-react";
import { Button, buttonClasses } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";

type ZoneKey = "fort" | "bkc" | "andheri" | "thane";
type ContractType = "comprehensive" | "non-comprehensive";
type PmCadence = "monthly" | "quarterly" | "biannual";

const ZONES: Record<ZoneKey, { label: string; sla: string }> = {
  fort: { label: "Fort, Kala Ghoda & South Mumbai", sla: "2 to 4 business hours" },
  bkc: { label: "BKC, Worli & Lower Parel", sla: "Same business day" },
  andheri: { label: "Andheri, Goregaon & Powai", sla: "Same or next business day" },
  thane: { label: "Navi Mumbai & Thane", sla: "Next business day (on-site)" },
};

export function AmcEstimator() {
  const [zone, setZone] = useState<ZoneKey>("fort");
  const [endpoints, setEndpoints] = useState<number>(25);
  const [servers, setServers] = useState<number>(2);
  const [networkDevices, setNetworkDevices] = useState<number>(6);
  const [printers, setPrinters] = useState<number>(2);
  const [contractType, setContractType] = useState<ContractType>("comprehensive");
  const [pmCadence, setPmCadence] = useState<PmCadence>("quarterly");
  const [copied, setCopied] = useState<boolean>(false);

  const scope = useMemo(() => {
    const safeEndpoints = Math.max(0, Math.min(500, endpoints || 0));
    const safeServers = Math.max(0, Math.min(40, servers || 0));
    const safeNetwork = Math.max(0, Math.min(100, networkDevices || 0));
    const safePrinters = Math.max(0, Math.min(50, printers || 0));
    const totalAssets = safeEndpoints + safeServers + safeNetwork + safePrinters;

    const pmVisits =
      pmCadence === "monthly"
        ? "12 scheduled visits per year (monthly)"
        : pmCadence === "quarterly"
          ? "4 scheduled visits per year (quarterly)"
          : "2 scheduled visits per year (bi-annual)";

    const slaInfo = ZONES[zone];
    const partsPolicy =
      contractType === "comprehensive"
        ? "Standard wear parts included (RAM, SSD, PSU, cables per contract schedule); consumables and physical damage quoted separately."
        : "Labor, PM visits, diagnostics, and OEM warranty coordination included; replacement parts quoted separately with GST invoice.";

    const tierLabel =
      totalAssets >= 100
        ? "Enterprise Multi-Asset AMC (Dedicated Coordinator)"
        : totalAssets >= 35
          ? "Mid-Market Office AMC (Priority On-Site Desk)"
          : "SME Office AMC (Scheduled PM + On-Site Support)";

    const cadenceAdvice =
      safeServers >= 2 && pmCadence === "biannual"
        ? "Tip: Offices running 2+ local servers normally choose Quarterly or Monthly PM visits for RAID, UPS battery, and backup checks."
        : "Includes serial-number asset register onboarding, patch checks, antivirus verification, and dust/thermal servicing.";

    const lines = [
      `Corporate IT AMC Scope Draft`,
      `Service Zone: ${slaInfo.label}`,
      `Target On-Site Response: ${slaInfo.sla}`,
      `Contract Type: ${contractType === "comprehensive" ? "Comprehensive AMC" : "Non-Comprehensive AMC"}`,
      `Asset Count: ${safeEndpoints} laptops/desktops, ${safeServers} server(s)/NAS, ${safeNetwork} network device(s), ${safePrinters} printer(s)/MFD(s) (${totalAssets} total)`,
      `Preventative Maintenance: ${pmVisits}`,
      `Recommended Tier: ${tierLabel}`,
      `Parts Handling: ${partsPolicy}`,
      "Note: Scope draft only. Annual contract pricing is issued after confirming exact models, age, and warranty status.",
    ];

    return {
      totalAssets,
      slaInfo,
      pmVisits,
      partsPolicy,
      tierLabel,
      cadenceAdvice,
      summaryText: lines.join("\n"),
    };
  }, [zone, endpoints, servers, networkDevices, printers, contractType, pmCadence]);

  const handleCopy = async () => {
    trackEvent("amc_estimator_used", {
      action: "copy",
      zone,
      contract_type: contractType,
      total_assets: scope.totalAssets,
      pm_cadence: pmCadence,
    });
    try {
      await navigator.clipboard.writeText(scope.summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const whatsappHref = `https://wa.me/919323332850?text=${encodeURIComponent(
    `Hi Lalani Computers, please review this AMC scope draft and share an annual proposal:\n\n${scope.summaryText}`
  )}`;

  return (
    <div className="bg-white rounded-3xl border border-primary/15 shadow-lg overflow-hidden">
      <div className="bg-primary text-white px-6 py-5 md:px-8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
          <ShieldCheck className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="font-heading text-xl font-bold text-white leading-tight">
            IT AMC Scope &amp; SLA Planner
          </h3>
          <p className="text-xs text-white/80">
            Build your asset schedule and SLA tier before requesting a formal GST proposal.
          </p>
        </div>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Inputs */}
        <div className="lg:col-span-6 space-y-5">
          <div>
            <label htmlFor="amc-zone" className="text-sm font-semibold text-text-dark block mb-1.5">
              Office Zone (Dispatched from Fort, Mumbai HQ)
            </label>
            <select
              id="amc-zone"
              value={zone}
              onChange={(e) => setZone(e.target.value as ZoneKey)}
              className="w-full h-11 px-3.5 rounded-xl border border-primary/20 bg-white text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
            >
              {Object.entries(ZONES).map(([key, item]) => (
                <option key={key} value={key}>
                  {item.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="amc-endpoints" className="text-sm font-semibold text-text-dark block mb-1.5">
                Laptops &amp; Desktops
              </label>
              <input
                id="amc-endpoints"
                type="number"
                min={0}
                max={500}
                value={endpoints}
                onChange={(e) => setEndpoints(Number(e.target.value))}
                className="w-full h-11 px-3.5 rounded-xl border border-primary/20 bg-white text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
              />
            </div>

            <div>
              <label htmlFor="amc-servers" className="text-sm font-semibold text-text-dark block mb-1.5">
                Servers / NAS
              </label>
              <input
                id="amc-servers"
                type="number"
                min={0}
                max={40}
                value={servers}
                onChange={(e) => setServers(Number(e.target.value))}
                className="w-full h-11 px-3.5 rounded-xl border border-primary/20 bg-white text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
              />
            </div>

            <div>
              <label htmlFor="amc-network" className="text-sm font-semibold text-text-dark block mb-1.5">
                Switches, APs &amp; Firewalls
              </label>
              <input
                id="amc-network"
                type="number"
                min={0}
                max={100}
                value={networkDevices}
                onChange={(e) => setNetworkDevices(Number(e.target.value))}
                className="w-full h-11 px-3.5 rounded-xl border border-primary/20 bg-white text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
              />
            </div>

            <div>
              <label htmlFor="amc-printers" className="text-sm font-semibold text-text-dark block mb-1.5">
                Printers / MFDs
              </label>
              <input
                id="amc-printers"
                type="number"
                min={0}
                max={50}
                value={printers}
                onChange={(e) => setPrinters(Number(e.target.value))}
                className="w-full h-11 px-3.5 rounded-xl border border-primary/20 bg-white text-sm focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
              />
            </div>
          </div>

          <fieldset>
            <legend className="text-sm font-semibold text-text-dark mb-1.5">Contract Structure</legend>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setContractType("comprehensive")}
                className={`h-full min-h-[2.75rem] flex items-center justify-center text-center leading-snug py-2 px-3 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                  contractType === "comprehensive"
                    ? "bg-primary text-white border-primary"
                    : "bg-warm-bg1/40 text-text-dark border-primary/15 hover:border-primary/40"
                }`}
              >
                Comprehensive (With Parts)
              </button>
              <button
                type="button"
                onClick={() => setContractType("non-comprehensive")}
                className={`h-full min-h-[2.75rem] flex items-center justify-center text-center leading-snug py-2 px-3 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                  contractType === "non-comprehensive"
                    ? "bg-primary text-white border-primary"
                    : "bg-warm-bg1/40 text-text-dark border-primary/15 hover:border-primary/40"
                }`}
              >
                Non-Comprehensive (Service)
              </button>
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-sm font-semibold text-text-dark mb-1.5">PM Visit Cadence</legend>
            <div className="grid grid-cols-3 gap-2">
              {[
                { key: "monthly", label: "Monthly" },
                { key: "quarterly", label: "Quarterly" },
                { key: "biannual", label: "Bi-Annual" },
              ].map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setPmCadence(item.key as PmCadence)}
                  className={`h-full min-h-[2.75rem] flex items-center justify-center text-center leading-snug py-2 px-3 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                    pmCadence === item.key
                      ? "bg-primary text-white border-primary"
                      : "bg-warm-bg1/40 text-text-dark border-primary/15 hover:border-primary/40"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        {/* Scope Output */}
        <div className="lg:col-span-6 bg-warm-bg1/60 rounded-2xl border border-primary/10 p-5 md:p-6 flex flex-col justify-between">
          <div>
            <h4 className="font-heading font-bold text-lg text-primary mb-4">
              Recommended AMC Coverage Sheet
            </h4>
            <dl className="space-y-3 text-sm">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 border-b border-primary/10 pb-2.5">
                <dt className="font-semibold text-text-dark shrink-0 sm:max-w-[44%]">Service Tier</dt>
                <dd className="text-text-dark/85 sm:text-right min-w-0 break-words">{scope.tierLabel}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 border-b border-primary/10 pb-2.5">
                <dt className="font-semibold text-text-dark shrink-0 sm:max-w-[44%]">Total Assets Covered</dt>
                <dd className="text-text-dark/85 sm:text-right min-w-0 break-words">{scope.totalAssets} devices</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 border-b border-primary/10 pb-2.5">
                <dt className="font-semibold text-text-dark shrink-0 sm:max-w-[44%]">On-Site Response Target</dt>
                <dd className="font-semibold text-primary sm:text-right min-w-0 break-words">{scope.slaInfo.sla}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 border-b border-primary/10 pb-2.5">
                <dt className="font-semibold text-text-dark shrink-0 sm:max-w-[44%]">PM Schedule</dt>
                <dd className="text-text-dark/85 sm:text-right min-w-0 break-words">{scope.pmVisits}</dd>
              </div>
              <div className="border-b border-primary/10 pb-2.5">
                <dt className="font-semibold text-text-dark mb-1">Parts &amp; Warranty Policy</dt>
                <dd className="text-text-dark/80 text-xs leading-relaxed">{scope.partsPolicy}</dd>
              </div>
            </dl>
            <p className="text-xs text-text-dark/70 mt-4 leading-relaxed">{scope.cadenceAdvice}</p>
            <p className="text-xs text-text-dark/60 mt-2 leading-relaxed">
              No guessed pricing is shown here. Final annual GST quotes depend on exact device age, OEM warranty status, and standby requirements.
            </p>
          </div>

          <div className="mt-6 space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={handleCopy}
                className="w-full gap-2 bg-white"
              >
                {copied ? <Check className="w-4 h-4 text-success shrink-0" /> : <Copy className="w-4 h-4 shrink-0" />}
                {copied ? "Copied Scope" : "Copy AMC Scope"}
              </Button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("amc_estimator_used", {
                    action: "whatsapp",
                    zone,
                    contract_type: contractType,
                    total_assets: scope.totalAssets,
                    pm_cadence: pmCadence,
                  })
                }
                className={buttonClasses({ variant: "whatsapp", size: "sm", className: "w-full gap-2" })}
              >
                Send on WhatsApp
              </a>
            </div>
            <Link
              href="/contact"
              onClick={() =>
                trackEvent("amc_estimator_used", {
                  action: "contact",
                  zone,
                  contract_type: contractType,
                  total_assets: scope.totalAssets,
                  pm_cadence: pmCadence,
                })
              }
              className={buttonClasses({ variant: "primary", size: "sm", className: "w-full gap-1.5" })}
            >
              <span>Request AMC Proposal</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

