"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Check, Copy, ArrowRight, Battery } from "lucide-react";
import { Button, buttonClasses } from "@/components/ui/Button";
import { trackEvent } from "@/lib/analytics";

type RuntimeOption = 15 | 30 | 60;

export function UpsLoadEstimator() {
  const [desktops, setDesktops] = useState<number>(6);
  const [servers, setServers] = useState<number>(1);
  const [networkDevices, setNetworkDevices] = useState<number>(4);
  const [monitors, setMonitors] = useState<number>(6);
  const [runtime, setRuntime] = useState<RuntimeOption>(15);
  const [copied, setCopied] = useState<boolean>(false);

  const plan = useMemo(() => {
    const safeDesktops = Math.max(0, Math.min(200, desktops || 0));
    const safeServers = Math.max(0, Math.min(40, servers || 0));
    const safeNet = Math.max(0, Math.min(80, networkDevices || 0));
    const safeMonitors = Math.max(0, Math.min(250, monitors || 0));

    const totalWatts =
      safeDesktops * 180 + safeServers * 450 + safeNet * 60 + safeMonitors * 35;
    const designWatts = Math.ceil(totalWatts * 1.25);
    const powerFactor = 0.8;
    const rawKva = designWatts / (1000 * powerFactor);

    let kvaClass = "1 kVA";
    if (rawKva > 15) kvaClass = "20 kVA (3-phase)";
    else if (rawKva > 10) kvaClass = "15 kVA (3-phase)";
    else if (rawKva > 6) kvaClass = "10 kVA";
    else if (rawKva > 3) kvaClass = "6 kVA";
    else if (rawKva > 2) kvaClass = "3 kVA";
    else if (rawKva > 1) kvaClass = "2 kVA";

    const topology =
      safeServers > 0 || rawKva >= 2
        ? "Online Double-Conversion UPS (zero transfer time for servers & switches)"
        : "Line-Interactive Pure Sine-Wave UPS (suitable for small desks & routers)";

    const batteryNote =
      runtime === 60
        ? "External battery bank typically required for 60-minute runtime; confirm rack floor load and ventilation."
        : runtime === 30
          ? "Extended battery pack may be needed depending on final VA rating and power draw."
          : "Standard internal batteries typically cover graceful shutdown and generator changeover.";

    const lines = [
      `Office UPS Load Draft`,
      `Load Profile: ${safeDesktops} desktop(s), ${safeMonitors} monitor(s), ${safeServers} server(s)/NAS, ${safeNet} switch/firewall/NVR unit(s)`,
      `Estimated Active Load: ~${totalWatts} W (with 25% headroom: ~${designWatts} W)`,
      `Suggested Capacity Class: ${kvaClass}`,
      `Recommended Topology: ${topology}`,
      `Target Runtime: ${runtime} minutes (${batteryNote})`,
      "Note: Spec-sheet estimate only (no guessed pricing). Confirm exact PSU ratings and battery bank sizing before PO.",
    ];

    return {
      totalWatts,
      designWatts,
      kvaClass,
      topology,
      batteryNote,
      summaryText: lines.join("\n"),
    };
  }, [desktops, servers, networkDevices, monitors, runtime]);

  const handleCopy = async () => {
    trackEvent("ups_estimator_used", {
      action: "copy",
      kva_class: plan.kvaClass,
      runtime_min: runtime,
      has_servers: servers > 0,
    });
    try {
      await navigator.clipboard.writeText(plan.summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const whatsappHref = `https://wa.me/919323332850?text=${encodeURIComponent(
    `Hi Lalani Computers, please confirm an APC or Vertiv UPS quote for this load draft:\n\n${plan.summaryText}`
  )}`;

  return (
    <div className="bg-white rounded-3xl border border-primary/15 shadow-lg overflow-hidden">
      <div className="bg-primary text-white px-6 py-5 md:px-8 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
          <Battery className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="font-heading text-xl font-bold text-white leading-tight">
            Office UPS kVA Load Estimator
          </h3>
          <p className="text-xs text-white/80">
            Spec-sheet kVA class and topology only. Zero guessed rupee pricing.
          </p>
        </div>
      </div>

      <div className="p-6 md:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="ups-desktops" className="text-sm font-semibold text-text-dark block mb-1.5">
                Desktops / Workstations
              </label>
              <input
                id="ups-desktops"
                type="number"
                min={0}
                max={200}
                value={desktops}
                onChange={(e) => setDesktops(Number(e.target.value))}
                className="w-full h-11 px-3.5 rounded-xl border border-primary/20 bg-white text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div>
              <label htmlFor="ups-monitors" className="text-sm font-semibold text-text-dark block mb-1.5">
                Monitors
              </label>
              <input
                id="ups-monitors"
                type="number"
                min={0}
                max={250}
                value={monitors}
                onChange={(e) => setMonitors(Number(e.target.value))}
                className="w-full h-11 px-3.5 rounded-xl border border-primary/20 bg-white text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div>
              <label htmlFor="ups-servers" className="text-sm font-semibold text-text-dark block mb-1.5">
                Servers / NAS
              </label>
              <input
                id="ups-servers"
                type="number"
                min={0}
                max={40}
                value={servers}
                onChange={(e) => setServers(Number(e.target.value))}
                className="w-full h-11 px-3.5 rounded-xl border border-primary/20 bg-white text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <div>
              <label htmlFor="ups-network" className="text-sm font-semibold text-text-dark block mb-1.5">
                Switches, Firewalls &amp; NVR
              </label>
              <input
                id="ups-network"
                type="number"
                min={0}
                max={80}
                value={networkDevices}
                onChange={(e) => setNetworkDevices(Number(e.target.value))}
                className="w-full h-11 px-3.5 rounded-xl border border-primary/20 bg-white text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
            </div>
          </div>

          <fieldset>
            <legend className="text-sm font-semibold text-text-dark mb-1.5">Target Backup Runtime</legend>
            <div className="grid grid-cols-3 gap-2">
              {([15, 30, 60] as RuntimeOption[]).map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => setRuntime(mins)}
                  className={`h-full min-h-[2.75rem] flex items-center justify-center text-center leading-snug py-2 px-3 rounded-xl border text-xs font-semibold cursor-pointer transition-colors ${
                    runtime === mins
                      ? "bg-primary text-white border-primary"
                      : "bg-warm-bg1/40 text-text-dark border-primary/15 hover:border-primary/40"
                  }`}
                >
                  {mins} min
                </button>
              ))}
            </div>
          </fieldset>
        </div>

        <div className="lg:col-span-6 bg-warm-bg1/60 rounded-2xl border border-primary/10 p-5 md:p-6 flex flex-col justify-between">
          <dl className="space-y-3 text-sm">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 border-b border-primary/10 pb-2.5">
              <dt className="font-semibold text-text-dark shrink-0 sm:max-w-[48%]">Suggested Capacity</dt>
              <dd className="font-bold text-primary sm:text-right min-w-0 break-words">{plan.kvaClass}</dd>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-1 sm:gap-4 border-b border-primary/10 pb-2.5">
              <dt className="font-semibold text-text-dark shrink-0 sm:max-w-[48%]">Estimated Load (with 25% buffer)</dt>
              <dd className="text-text-dark/85 sm:text-right min-w-0 break-words">
                ~{plan.totalWatts} W (~{plan.designWatts} W sized)
              </dd>
            </div>
            <div className="border-b border-primary/10 pb-2.5">
              <dt className="font-semibold text-text-dark mb-1">Recommended Topology</dt>
              <dd className="text-xs text-text-dark/80">{plan.topology}</dd>
            </div>
            <div>
              <dt className="font-semibold text-text-dark mb-1">Battery Bank Note ({runtime} min)</dt>
              <dd className="text-xs text-text-dark/80">{plan.batteryNote}</dd>
            </div>
          </dl>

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
                {copied ? "Copied" : "Copy Load Sheet"}
              </Button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("ups_estimator_used", {
                    action: "whatsapp",
                    kva_class: plan.kvaClass,
                    runtime_min: runtime,
                    has_servers: servers > 0,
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
                trackEvent("ups_estimator_used", {
                  action: "contact",
                  kva_class: plan.kvaClass,
                  runtime_min: runtime,
                  has_servers: servers > 0,
                })
              }
              className={buttonClasses({ variant: "primary", size: "sm", className: "w-full gap-1.5" })}
            >
              <span>Request UPS Quote</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

