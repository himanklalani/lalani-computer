"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getLeadAttribution } from "@/lib/attribution";
import {
  X,
  ArrowLeft,
  ArrowRight,
  ChevronRight,
  Check,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import {
  VoiceNoteRecorder,
  type RecordedVoiceFile,
} from "@/components/conversion/VoiceNoteRecorder";
import {
  PoFileAttachment,
  type AttachedDocumentFile,
} from "@/components/conversion/PoFileAttachment";
import {
  ENQUIRY_TYPES,
  FLOW_BY_TYPE,
  STEP3_BY_CATEGORY,
  TIMELINE_OPTIONS,
  type EnquiryTypeKey,
} from "@/lib/data/enquiryFlow";
import { trackEvent } from "@/lib/analytics";

const TOTAL_STEPS = 5;

interface FloatingContactPopupFormProps {
  isOpen: boolean;
  onClose: () => void;
  bottomClassName?: string;
}

export function FloatingContactPopupForm({
  isOpen,
  onClose,
  bottomClassName = "bottom-24",
}: FloatingContactPopupFormProps) {
  const [step, setStep] = useState(1);
  const [enquiryType, setEnquiryType] = useState<EnquiryTypeKey | "">("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [quantity, setQuantity] = useState<string>("");
  const [voiceFile, setVoiceFile] = useState<RecordedVoiceFile | null>(null);
  const [attachedFile, setAttachedFile] = useState<AttachedDocumentFile | null>(null);
  const [details, setDetails] = useState<string>("");

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Mumbai");
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[0]);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const flow = FLOW_BY_TYPE[enquiryType || "Product Enquiry"];
  const step3Config =
    (selectedCategory && STEP3_BY_CATEGORY[selectedCategory]) || flow.defaultStep3;

  const resetForm = () => {
    setStep(1);
    setEnquiryType("");
    setSelectedCategory("");
    setQuantity("");
    setVoiceFile(null);
    setAttachedFile(null);
    setDetails("");
    setName("");
    setCompany("");
    setEmail("");
    setPhone("");
    setCity("Mumbai");
    setTimeline(TIMELINE_OPTIONS[0]);
    setError("");
    setSuccess(false);
  };

  const handleSelectEnquiryType = (option: EnquiryTypeKey) => {
    if (option !== enquiryType) {
      setSelectedCategory("");
      setQuantity("");
    }
    setEnquiryType(option);
    setStep(2);
  };

  const handleSelectCategory = (cat: string) => {
    if (cat !== selectedCategory) {
      setQuantity("");
    }
    setSelectedCategory(cat);
    setStep(3);
  };

  const handleSelectQuantityPreset = (preset: string) => {
    setQuantity(preset);
    setStep(4);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const messageParts: string[] = [];
    if (selectedCategory) {
      messageParts.push(`Category / Service: ${selectedCategory}`);
    }
    if (quantity.trim()) {
      messageParts.push(`Quantity / Scale: ${quantity.trim()}`);
    }
    if (voiceFile) {
      messageParts.push(`Voice Requirement Attached: ${voiceFile.name} (${voiceFile.size})`);
    }
    if (attachedFile) {
      messageParts.push(`PO / Excel Attached: ${attachedFile.name} (${attachedFile.size}, ${attachedFile.type})`);
    }
    if (details.trim()) {
      messageParts.push(`Requirement Details: ${details.trim()}`);
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          company: company.trim(),
          email: email.trim(),
          phone: phone.trim(),
          city: city.trim(),
          timeline,
          requirementType: enquiryType || "Product Enquiry",
          message: messageParts.join("\n"),
          attribution: getLeadAttribution(),
          ...(attachedFile ? { file: attachedFile } : {}),
          ...(voiceFile ? { voiceFile } : {}),
        }),
      });
      const result = await res.json();

      if (result.success) {
        trackEvent("popup_enquiry_submit", {
          source: "floating_popup",
          enquiry_type: enquiryType || "Product Enquiry",
          category: selectedCategory || undefined,
          has_voice_note: Boolean(voiceFile),
          has_po_file: Boolean(attachedFile),
        });
        setSuccess(true);
      } else {
        setError(result.error || "Failed to send request. Please try again.");
      }
    } catch {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const stepHeader = (() => {
    switch (step) {
      case 1:
        return {
          title: "How can we help you?",
          subtitle: "Select an option to continue.",
        };
      case 2:
        return {
          title: flow.step2Title,
          subtitle: flow.step2Subtitle,
        };
      case 3:
        return {
          title: step3Config.title,
          subtitle: step3Config.subtitle,
        };
      case 4:
        return {
          title: flow.step4Title,
          subtitle: flow.step4Subtitle,
        };
      default:
        return {
          title: "Your contact details",
          subtitle: "Share your details and our team will reach out shortly.",
        };
    }
  })();

  const hasStep4Input =
    Boolean(voiceFile) || Boolean(attachedFile) || details.trim().length > 0;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.96 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          role="dialog"
          aria-label="Quick Enquiry Form"
          className={`fixed right-4 md:right-8 ${bottomClassName} z-[65] w-[calc(100vw-2rem)] sm:w-[440px] bg-white rounded-2xl shadow-2xl border border-primary/15 overflow-hidden flex flex-col`}
        >
          {/* Header */}
          <div className="bg-primary text-white px-5 py-3.5 flex items-center justify-between flex-shrink-0">
            <div>
              <h3 className="font-heading font-bold text-base leading-tight">
                Quick Enquiry
              </h3>
              {!success && (
                <p className="text-[11px] text-white/75 mt-0.5">
                  Step {step} of {TOTAL_STEPS}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close enquiry form"
              className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Progress Bar */}
          {!success && (
            <div className="h-1 w-full bg-primary/10 flex-shrink-0">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${(step / TOTAL_STEPS) * 100}%` }}
              />
            </div>
          )}

          {/* Body (no visible scrollbar) */}
          <div className="p-4 sm:p-5 overflow-y-auto no-scrollbar max-h-[calc(100dvh-11rem)]">
            {success ? (
              <div className="py-5 text-center space-y-3.5">
                <CheckCircle2 className="w-11 h-11 text-success mx-auto" />
                <div>
                  <h4 className="font-heading font-bold text-lg text-text-dark">
                    Request Sent Successfully
                  </h4>
                  <p className="text-xs sm:text-sm text-text-dark/75 mt-1">
                    Thank you, {name}. Our team will review your requirement and
                    contact you shortly.
                  </p>
                </div>
                <div className="pt-1 flex items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-4 py-2 rounded-lg border border-primary/20 text-xs font-semibold text-primary hover:bg-primary/5 transition-colors"
                  >
                    New Enquiry
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary-dark transition-colors"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-3.5">
                  <h4 className="font-heading font-bold text-base text-text-dark leading-snug">
                    {stepHeader.title}
                  </h4>
                  <p className="text-xs text-text-dark/70 mt-0.5">
                    {stepHeader.subtitle}
                  </p>
                </div>

                {/* Page 1: Enquiry Type (click advances immediately) */}
                {step === 1 && (
                  <div className="space-y-2">
                    {ENQUIRY_TYPES.map((option) => {
                      const selected = enquiryType === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => handleSelectEnquiryType(option)}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-sm font-medium flex items-center justify-between transition-all cursor-pointer ${
                            selected
                              ? "border-primary bg-primary/5 text-primary font-semibold"
                              : "border-primary/15 bg-warm-bg1/40 text-text-dark hover:border-primary/45 hover:bg-primary/5"
                          }`}
                        >
                          <span>{option}</span>
                          <ChevronRight className="w-4 h-4 text-primary/60 flex-shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Page 2: Context-aware Options (click advances immediately) */}
                {step === 2 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {flow.step2Options.map((cat) => {
                      const selected = selectedCategory === cat;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => handleSelectCategory(cat)}
                          className={`text-left px-3 py-2.5 rounded-xl border text-xs font-medium flex items-center justify-between gap-2 transition-all cursor-pointer ${
                            selected
                              ? "border-primary bg-primary/5 text-primary font-semibold"
                              : "border-primary/15 bg-warm-bg1/40 text-text-dark hover:border-primary/45 hover:bg-primary/5"
                          }`}
                        >
                          <span className="leading-snug">{cat}</span>
                          {selected ? (
                            <Check className="w-3.5 h-3.5 text-primary flex-shrink-0" />
                          ) : (
                            <ChevronRight className="w-3.5 h-3.5 text-primary/40 flex-shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Page 3: Product-Specific Quantity / Scale (Optional) */}
                {step === 3 && (
                  <div className="space-y-3.5">
                    <div className="flex flex-wrap gap-2">
                      {step3Config.presets.map((preset) => {
                        const selected = quantity === preset;
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => handleSelectQuantityPreset(preset)}
                            className={`px-3.5 py-2 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                              selected
                                ? "border-primary bg-primary text-white"
                                : "border-primary/20 bg-warm-bg1/40 text-text-dark hover:border-primary/50 hover:bg-primary/5"
                            }`}
                          >
                            {preset}
                          </button>
                        );
                      })}
                    </div>
                    <div className="space-y-1">
                      <label
                        htmlFor="popup-quantity"
                        className="text-xs font-medium text-text-dark/80 block"
                      >
                        Or enter exact quantity (optional)
                      </label>
                      <input
                        id="popup-quantity"
                        type="text"
                        maxLength={50}
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            setStep(4);
                          }
                        }}
                        placeholder={step3Config.placeholder}
                        className="w-full h-9 px-3 rounded-lg border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm bg-white"
                      />
                    </div>
                  </div>
                )}

                {/* Page 4: Voice Note Recorder + PO/Excel Attachment + Optional Text */}
                {step === 4 && (
                  <div className="space-y-2.5">
                    <VoiceNoteRecorder
                      value={voiceFile}
                      onChange={setVoiceFile}
                      compact
                    />

                    <PoFileAttachment
                      value={attachedFile}
                      onChange={setAttachedFile}
                      compact
                    />

                    <div className="space-y-1">
                      <label
                        htmlFor="popup-details"
                        className="text-xs font-medium text-text-dark/80 block"
                      >
                        Or type a note (optional)
                      </label>
                      <textarea
                        id="popup-details"
                        rows={2}
                        maxLength={2000}
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        placeholder={flow.step4Placeholder}
                        className="w-full p-2.5 rounded-lg border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-xs sm:text-sm bg-white resize-none"
                      />
                    </div>
                  </div>
                )}

                {/* Page 5: Personal & Company Details */}
                {step === 5 && (
                  <form id="floating-popup-contact-form" onSubmit={handleSubmit} className="space-y-2.5">
                    {error && (
                      <div
                        role="alert"
                        className="p-2 bg-error/10 text-error rounded-lg flex items-start gap-2 border border-error/20 text-xs"
                      >
                        <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
                        <p className="font-medium">{error}</p>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div className="space-y-1">
                        <label htmlFor="popup-name" className="text-xs font-medium text-text-dark/80 block">
                          Full Name *
                        </label>
                        <input
                          required
                          id="popup-name"
                          type="text"
                          maxLength={100}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="John Doe"
                          className="w-full h-9 px-3 rounded-lg border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-xs sm:text-sm bg-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="popup-company" className="text-xs font-medium text-text-dark/80 block">
                          Company (Optional)
                        </label>
                        <input
                          id="popup-company"
                          type="text"
                          maxLength={100}
                          value={company}
                          onChange={(e) => setCompany(e.target.value)}
                          placeholder="Acme Corp"
                          className="w-full h-9 px-3 rounded-lg border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-xs sm:text-sm bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div className="space-y-1">
                        <label htmlFor="popup-email" className="text-xs font-medium text-text-dark/80 block">
                          Email Address *
                        </label>
                        <input
                          required
                          id="popup-email"
                          type="email"
                          maxLength={150}
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="john@example.com"
                          className="w-full h-9 px-3 rounded-lg border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-xs sm:text-sm bg-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="popup-phone" className="text-xs font-medium text-text-dark/80 block">
                          Phone Number *
                        </label>
                        <input
                          required
                          id="popup-phone"
                          type="tel"
                          inputMode="tel"
                          maxLength={20}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full h-9 px-3 rounded-lg border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-xs sm:text-sm bg-white"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div className="space-y-1">
                        <label htmlFor="popup-city" className="text-xs font-medium text-text-dark/80 block">
                          City *
                        </label>
                        <input
                          required
                          id="popup-city"
                          type="text"
                          maxLength={100}
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          className="w-full h-9 px-3 rounded-lg border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-xs sm:text-sm bg-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="popup-timeline" className="text-xs font-medium text-text-dark/80 block">
                          Timeline
                        </label>
                        <select
                          id="popup-timeline"
                          value={timeline}
                          onChange={(e) => setTimeline(e.target.value)}
                          className="w-full h-9 px-2.5 rounded-lg border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-xs sm:text-sm bg-white cursor-pointer"
                        >
                          {TIMELINE_OPTIONS.map((t) => (
                            <option key={t} value={t}>
                              {t}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </form>
                )}
              </>
            )}
          </div>

          {/* Footer Navigation (only rendered when step > 1) */}
          {!success && step > 1 && (
            <div className="px-4 sm:px-5 py-3 bg-warm-bg1/50 border-t border-primary/10 flex items-center justify-between gap-3 flex-shrink-0">
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-text-dark/80 hover:text-primary px-2.5 py-1.5 rounded-lg hover:bg-primary/5 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>

              {step === 3 && (
                <button
                  type="button"
                  onClick={() => setStep(4)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary-dark transition-colors cursor-pointer"
                >
                  <span>{quantity.trim() ? "Continue" : "Skip"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}

              {step === 4 && (
                <button
                  type="button"
                  onClick={() => setStep(5)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary-dark transition-colors cursor-pointer"
                >
                  <span>{hasStep4Input ? "Continue" : "Skip"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}

              {step === 5 && (
                <button
                  type="submit"
                  form="floating-popup-contact-form"
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary text-white text-xs font-semibold hover:bg-primary-dark disabled:opacity-60 disabled:cursor-wait transition-colors cursor-pointer"
                >
                  {loading && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{loading ? "Sending..." : "Send Request"}</span>
                </button>
              )}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
