"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Check, Copy, ArrowRight, Wrench } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";

type AgeBand = "under2" | "2to3" | "3to4" | "4to5" | "over5";
type DriveType = "hdd" | "sata_ssd" | "nvme";
type SymptomKey =
  | "slow"
  | "screen_battery_hinge"
  | "dead_board"
  | "liquid_corrosion"
  | "multi_fault";

const AGE_LABELS: Record<AgeBand, string> = {
  under2: "Under 2 years",
  "2to3": "2 to 3 years",
  "3to4": "3 to 4 years",
  "4to5": "4 to 5 years",
  over5: "5+ years",
};

const SYMPTOM_LABELS: Record<SymptomKey, string> = {
  slow: "Slow boot, laggy Excel or apps",
  screen_battery_hinge: "Cracked screen, swollen battery, or broken hinge",
  dead_board: "No power, short circuit, or BIOS fault",
  liquid_corrosion: "Water/coffee spill with corrosion or shutdown",
  multi_fault: "Multiple faults (battery + screen + slowness)",
};

export function RepairDecisionHelper() {
  const [age, setAge] = useState<AgeBand>("3to4");
  const [deviceType, setDeviceType] = useState<"laptop" | "desktop">("laptop");
  const [tpmSupported, setTpmSupported] = useState<"yes" | "no" | "unsure">("yes");
  const [drive, setDrive] = useState<DriveType>("hdd");
  const [ramGb, setRamGb] = useState<number>(8);
  const [symptom, setSymptom] = useState<SymptomKey>("slow");
  const [copied, setCopied] = useState<boolean>(false);

  const result = useMemo(() => {
    let verdict = "Targeted Part Repair (Mumbai MMR)";
    let actionHref = "/repair#service-booking";
    let actionLabel = "Book Repair Assessment";
    let reason =
      "The processor and platform still hold useful business life, so fixing the isolated fault preserves your Windows license and data without full replacement spend.";
    let nextSteps = [
      "Confirm whether an active OEM warranty still covers the machine before booking out-of-warranty repair.",
      "Schedule doorstep pickup or an office visit across Mumbai MMR for itemized diagnosis.",
    ];

    if (tpmSupported === "no" && (age === "4to5" || age === "over5")) {
      verdict = "Replace with New Commercial Hardware (Pan-India)";
      actionHref = "/products/computing";
      actionLabel = "Compare New Corporate Laptops";
      reason =
        "Hardware lacking Windows 11 / TPM 2.0 compliance at 4+ years creates security and OS support risk. Moving to a new commercial unit gives a fresh 3-year OEM warranty path.";
      nextSteps = [
        "Match specs to team role (admin, finance, dev, or CAD) on our Corporate Computing page.",
        "Request an HSN 8471 GST quote and optionally evaluate retired bulk units separately.",
      ];
    } else if (symptom === "liquid_corrosion" && (age === "4to5" || age === "over5")) {
      verdict = "Inspect First, Plan Replacement Budget (Pan-India)";
      actionHref = "/products/computing";
      actionLabel = "Browse Replacement Options";
      reason =
        "Severe liquid corrosion on aging multi-layer boards can trigger repeat failures after repair. Disconnect power right away and weigh diagnostic findings against a fresh warranty unit.";
      nextSteps = [
        "Keep the device powered off and unplugged to halt corrosion.",
        "Back up critical storage externally if removable before approving board repair or replacement.",
      ];
    } else if (age === "over5" && symptom !== "slow") {
      verdict = "Replace with New Commercial Hardware (Pan-India)";
      actionHref = "/products/computing";
      actionLabel = "Browse Replacement Options";
      reason =
        "Beyond 5 years, spending on major displays, batteries, or motherboard repairs rarely pays back versus a modern CPU, longer battery life, and active OEM warranty.";
      nextSteps = [
        "Export an asset serial list if refreshing multiple seats at once.",
        "Request a GST quotation with optional Windows Pro pre-imaging and dock matching.",
      ];
    } else if (symptom === "multi_fault" && (age === "4to5" || age === "over5")) {
      verdict = "Compare Repair Quote vs. New Fleet Unit";
      actionHref = "/products/computing";
      actionLabel = "Compare New Hardware";
      reason =
        "Stacking screen, battery, and motherboard repairs on a 4 to 5 year chassis often narrows the gap against a new commercial model with warranty.";
      nextSteps = [
        "Share model number and all symptoms for an honest Mumbai diagnostic estimate.",
        "If cumulative fixes exceed practical remaining life, shift budget to a new GST-invoiced unit.",
      ];
    } else if (symptom === "slow" && (drive === "hdd" || ramGb < 16) && age !== "over5") {
      verdict = "Upgrade to NVMe SSD + 16GB RAM (Mumbai MMR)";
      actionHref = "/repair#service-booking";
      actionLabel = "Book Upgrade Service";
      reason =
        "A mechanical HDD or under-sized RAM bottlenecks daily work far more than an aging CPU. Upgrading drive speed and memory normally extends usable life by 2 to 3 years.";
      nextSteps = [
        "Check open RAM/M.2 slots for your exact laptop or desktop model before dispatch.",
        "Pair hardware upgrades with clean OS formatting and user data backup across Mumbai MMR.",
      ];
    } else if (symptom === "dead_board" || symptom === "liquid_corrosion") {
      verdict = "Component-Level Board Diagnosis (Mumbai MMR)";
      actionHref = "/repair/motherboard-component-repair";
      actionLabel = "View Board Repair Details";
      reason =
        "Dead laptops and spill shutdowns often trace back to shorted 19V rails, power ICs, or corrupted BIOS chips rather than a totally lost machine.";
      nextSteps = [
        "Disconnect the charger immediately if liquid entered the chassis.",
        "Book doorstep collection in Mumbai MMR for circuit-rail diagnostics before quoting full board replacement.",
      ];
    }

    const lines = [
      `IT Hardware Repair vs. Replace Check (${deviceType === "laptop" ? "Laptop" : "Desktop"})`,
      `Age: ${AGE_LABELS[age]} | Win 11 / TPM 2.0: ${tpmSupported.toUpperCase()}`,
      `Storage: ${drive === "hdd" ? "HDD" : drive === "sata_ssd" ? "SATA SSD" : "NVMe SSD"} | RAM: ${ramGb}GB`,
      `Primary Symptom: ${SYMPTOM_LABELS[symptom]}`,
      `Recommended Path: ${verdict}`,
      `Why: ${reason}`,
      "Note: Diagnostic guidance only (no guessed pricing). Hardware repairs cover Mumbai MMR; new hardware supply ships pan-India.",
    ];

    return { verdict, actionHref, actionLabel, reason, nextSteps, summaryText: lines.join("\n") };
  }, [age, deviceType, tpmSupported, drive, ramGb, symptom]);

  const handleCopy = async () => {
    trackEvent("repair_decision_used", {
      action: "copy",
      verdict: result.verdict,
      age_band: age,
      symptom,
    });
    try {
      await navigator.clipboard.writeText(result.summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const whatsappHref = `https://wa.me/919323332850?text=${encodeURIComponent(
    `Hi Lalani Computers, please review my Repair vs. Replace check:\n\n${result.summaryText}`
  )}`;

  return (
    <div className="bg-white rounded-3xl border border-primary/15 shadow-lg overflow-hidden">
      <div className="bg-primary text-white px-6 py-5 md:px-8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
          <Wrench className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="font-heading text-xl font-bold text-white leading-tight">
            Repair vs. Upgrade vs. Replace Helper
          </h3>
          <p className="text-xs text-white/80">
            Recommendation logic only. Zero guessed repair or laptop pricing.
          </p>
        </div>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="rd-device" className="text-sm font-semibold text-text-dark block mb-1.5">
                Device Type
              </label>
              <select
                id="rd-device"
                value={deviceType}
                onChange={(e) => setDeviceType(e.target.value as "laptop" | "desktop")}
                className="w-full h-11 px-3.5 rounded-xl border border-primary/20 bg-white text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              >
                <option value="laptop">Business / Personal Laptop</option>
                <option value="desktop">Office Desktop / Workstation</option>
              </select>
            </div>
            <div>
              <label htmlFor="rd-age" className="text-sm font-semibold text-text-dark block mb-1.5">
                Device Age
              </label>
              <select
                id="rd-age"
                value={age}
                onChange={(e) => setAge(e.target.value as AgeBand)}
                className="w-full h-11 px-3.5 rounded-xl border border-primary/20 bg-white text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              >
                {Object.entries(AGE_LABELS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="rd-tpm" className="text-sm font-semibold text-text-dark block mb-1.5">
                Win 11 / TPM 2.0
              </label>
              <select
                id="rd-tpm"
                value={tpmSupported}
                onChange={(e) => setTpmSupported(e.target.value as "yes" | "no" | "unsure")}
                className="w-full h-11 px-3 rounded-xl border border-primary/20 bg-white text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              >
                <option value="yes">Supported</option>
                <option value="no">Not Supported</option>
                <option value="unsure">Not Sure</option>
              </select>
            </div>
            <div>
              <label htmlFor="rd-drive" className="text-sm font-semibold text-text-dark block mb-1.5">
                Current Drive
              </label>
              <select
                id="rd-drive"
                value={drive}
                onChange={(e) => setDrive(e.target.value as DriveType)}
                className="w-full h-11 px-3 rounded-xl border border-primary/20 bg-white text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              >
                <option value="hdd">Spinning HDD</option>
                <option value="sata_ssd">SATA SSD</option>
                <option value="nvme">NVMe SSD</option>
              </select>
            </div>
            <div>
              <label htmlFor="rd-ram" className="text-sm font-semibold text-text-dark block mb-1.5">
                Installed RAM
              </label>
              <select
                id="rd-ram"
                value={ramGb}
                onChange={(e) => setRamGb(Number(e.target.value))}
                className="w-full h-11 px-3 rounded-xl border border-primary/20 bg-white text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              >
                <option value={4}>4 GB</option>
                <option value={8}>8 GB</option>
                <option value={16}>16 GB</option>
                <option value={32}>32 GB+</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="rd-symptom" className="text-sm font-semibold text-text-dark block mb-1.5">
              Primary Issue
            </label>
            <select
              id="rd-symptom"
              value={symptom}
              onChange={(e) => setSymptom(e.target.value as SymptomKey)}
              className="w-full h-11 px-3.5 rounded-xl border border-primary/20 bg-white text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            >
              {Object.entries(SYMPTOM_LABELS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="lg:col-span-6 bg-warm-bg1/60 rounded-2xl border border-primary/10 p-5 md:p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-primary mb-1">
              Recommended Path
            </p>
            <h4 className="font-heading font-bold text-xl text-text-dark mb-3">
              {result.verdict}
            </h4>
            <p className="text-sm text-text-dark/85 leading-relaxed mb-4">{result.reason}</p>
            <ul className="space-y-2 text-xs text-text-dark/80 mb-4">
              {result.nextSteps.map((s) => (
                <li key={s} className="flex items-start gap-2">
                  <span className="text-primary font-bold">•</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs text-text-dark/60">
              Hardware repairs cover Mumbai MMR only. New replacement laptops, desktops, and bulk orders ship pan-India.
            </p>
          </div>

          <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={handleCopy}
              className="flex-1 flex items-center justify-center gap-2 bg-white"
            >
              {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
              {copied ? "Copied" : "Copy Summary"}
            </Button>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackEvent("repair_decision_used", {
                  action: "whatsapp",
                  verdict: result.verdict,
                  age_band: age,
                  symptom,
                })
              }
              className="flex-1"
            >
              <Button type="button" size="sm" className="w-full bg-[#25D366] hover:bg-[#1EBE5D] text-white border-0">
                Ask on WhatsApp
              </Button>
            </a>
            <Link
              href={result.actionHref}
              onClick={() =>
                trackEvent("repair_decision_used", {
                  action: "contact",
                  verdict: result.verdict,
                  age_band: age,
                  symptom,
                })
              }
              className="flex-1"
            >
              <Button type="button" size="sm" className="w-full flex items-center justify-center gap-1.5">
                {result.actionLabel.split(" ").slice(0, 2).join(" ")}
                <ArrowRight className="w-3.5 h-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

