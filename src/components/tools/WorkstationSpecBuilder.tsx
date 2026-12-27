"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Check, Copy, ArrowRight, Cpu } from "lucide-react";
import { Button, buttonClasses } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";

type WorkloadKey = "cad" | "render3d" | "ai" | "trading" | "video";
type TierKey = "essential" | "pro" | "studio" | "flagship";
type DisplayBand = "1to2" | "3to4" | "5to8";
type ChassisPref = "airflow" | "quiet" | "compact";

const WORKLOADS: Record<WorkloadKey, string> = {
  cad: "AutoCAD / Revit / CAD",
  render3d: "3D Rendering (Blender / V-Ray)",
  ai: "AI / ML & Local LLM",
  trading: "Multi-Monitor Stock Trading",
  video: "4K Video Editing",
};

const TIERS: Record<TierKey, string> = {
  essential: "Essential",
  pro: "Pro",
  studio: "Studio / Heavy",
  flagship: "Multi-GPU / Flagship",
};

const DISPLAY_LABELS: Record<DisplayBand, string> = {
  "1to2": "1 to 2 monitors",
  "3to4": "3 to 4 monitors",
  "5to8": "5 to 8 monitors",
};

const CHASSIS_LABELS: Record<ChassisPref, string> = {
  airflow: "Airflow Tower",
  quiet: "Quiet Workstation",
  compact: "Compact SFF",
};

export function WorkstationSpecBuilder() {
  const [workload, setWorkload] = useState<WorkloadKey>("cad");
  const [tier, setTier] = useState<TierKey>("pro");
  const [displays, setDisplays] = useState<DisplayBand>("1to2");
  const [chassis, setChassis] = useState<ChassisPref>("airflow");
  const [copied, setCopied] = useState<boolean>(false);

  const spec = useMemo(() => {
    let cpu = "Intel Core i5 / Ryzen 5 (high single-core boost)";
    let gpu = "Entry RTX / RTX Ada 8GB VRAM";
    let ram = "32GB DDR5 (dual-channel, 2 open slots for expansion)";
    let storage = "1TB NVMe Gen4 (OS & apps) + 1TB NVMe (active files)";
    let psu = "650W 80+ Gold PSU";
    let window = "2 to 3 business days";

    if (workload === "cad") {
      if (tier === "essential") {
        cpu = "Intel Core i5 / Ryzen 5 (high single-core clock)";
        gpu = "RTX 4060 / RTX A2000 class (8GB VRAM)";
        ram = "32GB DDR5";
        storage = "1TB NVMe Gen4 (OS & CAD project files)";
        psu = "650W 80+ Gold PSU";
      } else if (tier === "pro") {
        cpu = "Intel Core i7 / Ryzen 7 (high boost, 8+ P-cores)";
        gpu = "RTX 4070 / RTX 2000 Ada class (12GB to 16GB VRAM)";
        ram = "64GB DDR5 (ECC option on workstation chipset)";
        storage = "1TB NVMe Gen4 (OS) + 2TB NVMe Gen4 (CAD models)";
        psu = "750W 80+ Gold PSU";
      } else if (tier === "studio") {
        cpu = "Intel Core i9 / Ryzen 9 (single-core + batch renders)";
        gpu = "RTX 4080 / RTX 4000 Ada class (16GB to 20GB VRAM)";
        ram = "64GB to 128GB DDR5 (ECC option)";
        storage = "1TB NVMe (OS) + 2TB NVMe (active) + 4TB HDD archive";
        psu = "850W to 1000W 80+ Gold PSU";
        window = "3 to 4 business days";
      } else {
        cpu = "Threadripper / Xeon W-Series class";
        gpu = "RTX 4090 / RTX 5000 Ada class (24GB to 32GB VRAM)";
        ram = "128GB ECC DDR5 (multi-channel)";
        storage = "2TB NVMe (OS) + 4TB NVMe (project scratch) + RAID archive";
        psu = "1200W 80+ Platinum PSU";
        window = "4 to 5 business days";
      }
    } else if (workload === "render3d") {
      if (tier === "essential") {
        cpu = "Intel Core i7 / Ryzen 7";
        gpu = "RTX 4060 Ti 16GB class (priority on VRAM)";
        ram = "32GB DDR5";
        storage = "1TB NVMe (OS) + 1TB NVMe (textures & scenes)";
        psu = "750W 80+ Gold PSU";
      } else if (tier === "pro") {
        cpu = "Intel Core i9 / Ryzen 9 (16 cores)";
        gpu = "RTX 4070 Ti Super / 4080 (16GB VRAM)";
        ram = "64GB DDR5";
        storage = "1TB NVMe (OS) + 2TB NVMe (assets & cache)";
        psu = "850W 80+ Gold PSU";
        window = "3 to 4 business days";
      } else if (tier === "studio") {
        cpu = "Ryzen 9 9950X / Threadripper entry class";
        gpu = "RTX 4090 / RTX 4500 Ada (24GB VRAM)";
        ram = "128GB DDR5";
        storage = "2TB NVMe (OS) + 4TB NVMe (render cache)";
        psu = "1000W to 1200W 80+ Gold/Platinum PSU";
        window = "3 to 5 business days";
      } else {
        cpu = "AMD Threadripper / Threadripper PRO";
        gpu = "Dual GPU (2x 24GB VRAM class, spaced PCIe slots)";
        ram = "128GB to 256GB ECC DDR5";
        storage = "2TB NVMe (OS) + 4TB NVMe Gen5/Gen4 scratch + 8TB archive";
        psu = "1600W 80+ Platinum PSU (verify wall circuit)";
        window = "4 to 5 business days";
      }
    } else if (workload === "ai") {
      if (tier === "essential") {
        cpu = "Intel Core i7 / Ryzen 7 (8+ cores)";
        gpu = "RTX 4060 Ti 16GB class (CUDA inference entry)";
        ram = "64GB DDR5";
        storage = "2TB NVMe Gen4 (models & datasets)";
        psu = "750W 80+ Gold PSU";
      } else if (tier === "pro") {
        cpu = "Intel Core i9 / Ryzen 9 (PCIe lanes check)";
        gpu = "Single 24GB VRAM class GPU (RTX 4090 / Ada 4500)";
        ram = "64GB to 128GB DDR5";
        storage = "1TB NVMe (OS) + 4TB NVMe (datasets & checkpoints)";
        psu = "1000W 80+ Gold/Platinum PSU";
        window = "3 to 5 business days";
      } else if (tier === "studio") {
        cpu = "AMD Threadripper (high PCIe lane count)";
        gpu = "Dual 24GB VRAM GPUs (48GB combined pool)";
        ram = "128GB to 256GB ECC DDR5";
        storage = "2TB NVMe (OS) + 4TB NVMe RAID-1 / scratch";
        psu = "1600W 80+ Platinum PSU (check 16A wall socket)";
        window = "4 to 5 business days";
      } else {
        cpu = "AMD Threadripper PRO / Dual Xeon class";
        gpu = "2x to 4x 24GB to 48GB workstation GPUs (thermal clearance)";
        ram = "256GB+ ECC DDR5";
        storage = "2TB NVMe (OS) + Dual 4TB NVMe enterprise datasets";
        psu = "1600W to 2000W Platinum PSU (dedicated line)";
        window = "5 to 7 business days (quoted to spec)";
      }
    } else if (workload === "trading") {
      if (tier === "essential") {
        cpu = "Intel Core i5 / Ryzen 5 (low latency, high IPC)";
        gpu = "Multi-output GPU (4x DisplayPort / HDMI native)";
        ram = "32GB DDR5";
        storage = "1TB NVMe Gen4 (OS & charting apps)";
        psu = "550W to 650W 80+ Gold PSU";
      } else if (tier === "pro") {
        cpu = "Intel Core i7 / Ryzen 7 + dual-NIC board option";
        gpu = "4x to 6x native display outputs (dedicated GPU / Ada)";
        ram = "32GB to 64GB DDR5";
        storage = "1TB NVMe (OS) + 1TB NVMe backup image";
        psu = "650W 80+ Gold PSU (pair with Online UPS)";
      } else if (tier === "studio") {
        cpu = "Intel Core i9 / Ryzen 9 + dual Gigabit/2.5G NICs";
        gpu = "Dual low-profile GPUs for 6 to 8 native 4K displays";
        ram = "64GB DDR5";
        storage = "Dual 1TB NVMe (RAID-1 mirror option)";
        psu = "750W 80+ Gold PSU";
        window = "3 to 4 business days";
      } else {
        cpu = "Workstation Ryzen 9 / Core i9 + 10G/dual-LAN";
        gpu = "Multi-output Ada/RTX array for 8+ synchronized displays";
        ram = "64GB to 128GB DDR5";
        storage = "Dual 2TB NVMe RAID-1 + local snapshot drive";
        psu = "850W 80+ Platinum PSU";
        window = "3 to 5 business days";
      }
    } else if (workload === "video") {
      if (tier === "essential") {
        cpu = "Intel Core i7 (QuickSync media engine)";
        gpu = "RTX 4060 / 4060 Ti 8GB to 16GB (NVENC)";
        ram = "32GB DDR5";
        storage = "1TB NVMe (OS) + 2TB NVMe (active timeline media)";
        psu = "650W 80+ Gold PSU";
      } else if (tier === "pro") {
        cpu = "Intel Core i7/i9 or Ryzen 9";
        gpu = "RTX 4070 Ti Super / 4080 (16GB VRAM)";
        ram = "64GB DDR5";
        storage = "1TB NVMe (OS) + 2TB NVMe (project) + 2TB NVMe (cache)";
        psu = "850W 80+ Gold PSU";
        window = "3 to 4 business days";
      } else if (tier === "studio") {
        cpu = "Intel Core i9 / Ryzen 9 + 10GbE NIC for NAS editing";
        gpu = "RTX 4090 / RTX 4500 Ada (24GB VRAM, 4K/6K Resolve)";
        ram = "128GB DDR5";
        storage = "1TB NVMe (OS) + 4TB NVMe (media) + 2TB NVMe (cache)";
        psu = "1000W 80+ Gold/Platinum PSU";
        window = "3 to 5 business days";
      } else {
        cpu = "AMD Threadripper / PRO + 10GbE dual-port NIC";
        gpu = "Dual 24GB GPUs for DaVinci Resolve / VFX caching";
        ram = "128GB to 256GB ECC DDR5";
        storage = "2TB NVMe (OS) + 4TB Gen5/Gen4 scratch + NAS link";
        psu = "1200W to 1600W 80+ Platinum PSU";
        window = "4 to 5 business days";
      }
    }

    const displayNote =
      displays === "5to8"
        ? "Plan dual GPUs or workstation cards with native DP/HDMI outputs; avoid cheap USB display dongles."
        : displays === "3to4"
          ? "Single 4-output GPU handles up to 4 displays cleanly; confirm cable lengths (DP 1.4 / HDMI 2.1)."
          : "Standard single GPU supports 1 to 2 4K60 monitors directly.";

    const chassisNote =
      chassis === "compact"
        ? tier === "studio" || tier === "flagship"
          ? "High-wattage multi-GPU builds run hot in compact cases; mid/full airflow tower recommended."
          : "Micro-ATX or compact workstation chassis with mesh front intake."
        : chassis === "quiet"
          ? "Sound-damped mid-tower with tuned PWM fan curves for trading desks or studio booths."
          : "High-airflow mesh tower for sustained 24/7 rendering or GPU training loads.";

    const lines = [
      `Custom Workstation BOM Draft (${WORKLOADS[workload]} | ${TIERS[tier]})`,
      `Displays: ${DISPLAY_LABELS[displays]} | Chassis: ${CHASSIS_LABELS[chassis]}`,
      `CPU Class: ${cpu}`,
      `GPU / VRAM: ${gpu}`,
      `Memory: ${ram}`,
      `Storage Layout: ${storage}`,
      `Power Supply: ${psu}`,
      `Display Note: ${displayNote}`,
      `Cooling & Chassis: ${chassisNote}`,
      `Build & 24-Hr Stress Test Window: ${window}`,
      "Delivery: Assembled in Fort, Mumbai with sealed OEM serial logs, GST HSN 8471 invoice, and insured pan-India dispatch. No guessed pricing shown.",
    ];

    return { cpu, gpu, ram, storage, psu, displayNote, chassisNote, window, summaryText: lines.join("\n") };
  }, [workload, tier, displays, chassis]);

  const handleCopy = async () => {
    trackEvent("workstation_builder_used", {
      action: "copy",
      workload,
      tier,
      displays,
    });
    try {
      await navigator.clipboard.writeText(spec.summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const whatsappHref = `https://wa.me/919323332850?text=${encodeURIComponent(
    `Hi Lalani Computers, please review this custom workstation BOM draft and share a GST quote:\n\n${spec.summaryText}`
  )}`;

  return (
    <div className="bg-white rounded-3xl border border-primary/15 shadow-lg overflow-hidden">
      <div className="bg-primary text-white px-5 py-4 sm:px-6 sm:py-5 md:px-8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
          <Cpu className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="font-heading text-lg sm:text-xl font-bold text-white leading-tight">
            Workstation Spec-Sheet Builder
          </h3>
          <p className="text-xs text-white/80">
            Balanced hardware class output only. Zero guessed rupee pricing.
          </p>
        </div>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 space-y-5">
          <div>
            <label htmlFor="ws-workload" className="text-sm font-semibold text-text-dark block mb-1.5">
              Primary Workload
            </label>
            <select
              id="ws-workload"
              value={workload}
              onChange={(e) => setWorkload(e.target.value as WorkloadKey)}
              className="w-full h-11 px-3.5 rounded-xl border border-primary/20 bg-white text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            >
              {Object.entries(WORKLOADS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </div>

          <fieldset>
            <legend className="text-sm font-semibold text-text-dark mb-1.5">Performance Tier</legend>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(TIERS).map(([k, v]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setTier(k as TierKey)}
                  className={`h-full min-h-[2.75rem] flex items-center justify-center text-center leading-snug py-2 px-3 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                    tier === k
                      ? "bg-primary text-white border-primary"
                      : "bg-warm-bg1/40 text-text-dark border-primary/15 hover:border-primary/40"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-sm font-semibold text-text-dark mb-1.5">Monitor Count</legend>
            <div className="grid grid-cols-3 gap-2">
              {Object.entries(DISPLAY_LABELS).map(([k, v]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setDisplays(k as DisplayBand)}
                  className={`h-full min-h-[2.75rem] flex items-center justify-center text-center leading-snug py-2 px-2.5 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                    displays === k
                      ? "bg-primary text-white border-primary"
                      : "bg-warm-bg1/40 text-text-dark border-primary/15 hover:border-primary/40"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-sm font-semibold text-text-dark mb-1.5">Chassis &amp; Acoustic Preference</legend>
            <div className="grid grid-cols-3 gap-2">
              {Object.entries(CHASSIS_LABELS).map(([k, v]) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setChassis(k as ChassisPref)}
                  className={`h-full min-h-[2.75rem] flex items-center justify-center text-center leading-snug py-2 px-2.5 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                    chassis === k
                      ? "bg-primary text-white border-primary"
                      : "bg-warm-bg1/40 text-text-dark border-primary/15 hover:border-primary/40"
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="lg:col-span-6 bg-warm-bg1/60 rounded-2xl border border-primary/10 p-5 md:p-6 flex flex-col justify-between">
          <div>
            <h4 className="font-heading font-bold text-lg text-primary mb-4">
              Recommended Workstation Spec Sheet
            </h4>
            <dl className="space-y-3 text-sm">
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 border-b border-primary/10 pb-2.5">
                <dt className="font-semibold text-text-dark shrink-0 sm:max-w-[38%]">CPU Class</dt>
                <dd className="text-text-dark/85 sm:text-right min-w-0 break-words">{spec.cpu}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 border-b border-primary/10 pb-2.5">
                <dt className="font-semibold text-text-dark shrink-0 sm:max-w-[38%]">GPU / VRAM</dt>
                <dd className="text-text-dark/85 sm:text-right min-w-0 break-words">{spec.gpu}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 border-b border-primary/10 pb-2.5">
                <dt className="font-semibold text-text-dark shrink-0 sm:max-w-[38%]">Memory</dt>
                <dd className="text-text-dark/85 sm:text-right min-w-0 break-words">{spec.ram}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 border-b border-primary/10 pb-2.5">
                <dt className="font-semibold text-text-dark shrink-0 sm:max-w-[38%]">Storage Layout</dt>
                <dd className="text-text-dark/85 sm:text-right min-w-0 break-words">{spec.storage}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 border-b border-primary/10 pb-2.5">
                <dt className="font-semibold text-text-dark shrink-0 sm:max-w-[38%]">Power Supply</dt>
                <dd className="text-text-dark/85 sm:text-right min-w-0 break-words">{spec.psu}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 border-b border-primary/10 pb-2.5">
                <dt className="font-semibold text-text-dark shrink-0 sm:max-w-[38%]">Display Output</dt>
                <dd className="text-text-dark/85 sm:text-right min-w-0 break-words text-xs leading-relaxed">{spec.displayNote}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 border-b border-primary/10 pb-2.5">
                <dt className="font-semibold text-text-dark shrink-0 sm:max-w-[38%]">Cooling &amp; Case</dt>
                <dd className="text-text-dark/85 sm:text-right min-w-0 break-words text-xs leading-relaxed">{spec.chassisNote}</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4">
                <dt className="font-semibold text-text-dark shrink-0 sm:max-w-[38%]">Build Window</dt>
                <dd className="font-semibold text-primary sm:text-right min-w-0 break-words">{spec.window}</dd>
              </div>
            </dl>
            <p className="text-xs text-text-dark/65 mt-4 leading-relaxed">
              Every build uses sealed OEM components logged by serial number, undergoes 24-hour thermal stress testing in Fort, Mumbai, and ships pan-India with GST HSN 8471 invoicing.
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
                {copied ? "Copied Spec Sheet" : "Copy Spec Sheet"}
              </Button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("workstation_builder_used", {
                    action: "whatsapp",
                    workload,
                    tier,
                    displays,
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
                trackEvent("workstation_builder_used", {
                  action: "contact",
                  workload,
                  tier,
                  displays,
                })
              }
              className={buttonClasses({ variant: "primary", size: "sm", className: "w-full gap-1.5" })}
            >
              <span>Request GST BOM Quote</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

