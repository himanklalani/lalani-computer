"use client";

import React, { useState } from "react";
import { Section } from "@/components/ui/Section";
import { Typography } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/FadeIn";
import { getLeadAttribution } from "@/lib/attribution";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
  Check,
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
import Link from "next/link";

const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact Lalani Computers",
    "description": "Get in touch for custom IT hardware quotes.",
    "url": "https://www.lalanicomputers.com/contact",
    "mainEntity": {
      "@type": "Organization",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+919323332850",
        "contactType": "sales",
        "email": "lalanics@yahoo.co.in"
      }
    }
  },
  {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ComputerStore"],
    "name": "Lalani Computers",
    "description": "Mumbai's premier enterprise IT hardware supplier and turnkey infrastructure deployment partner.",
    "image": "https://www.lalanicomputers.com/logo.png",
    "@id": "https://www.lalanicomputers.com/#localbusiness",
    "url": "https://www.lalanicomputers.com",
    "telephone": "+919323332850",
    "priceRange": "₹₹₹",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "59, Janmabhoomi Marg, Janmabhoomi Bhavan, Kala Ghoda, Fort",
      "addressLocality": "Mumbai",
      "addressRegion": "Maharashtra",
      "postalCode": "400001",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 18.9334801,
      "longitude": 72.833117
    },
    "areaServed": ["Mumbai", "Navi Mumbai", "Thane", "India"],
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      "opens": "10:00",
      "closes": "19:00"
    }
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.lalanicomputers.com" },
      { "@type": "ListItem", "position": 2, "name": "Contact", "item": "https://www.lalanicomputers.com/contact" }
    ]
  }
];

export default function ContactPage() {
  const [enquiryType, setEnquiryType] = useState<EnquiryTypeKey>("Product Enquiry");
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
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const flow = FLOW_BY_TYPE[enquiryType];
  const step3Config =
    (selectedCategory && STEP3_BY_CATEGORY[selectedCategory]) || flow.defaultStep3;

  const handleSelectEnquiryType = (option: EnquiryTypeKey) => {
    if (option !== enquiryType) {
      setSelectedCategory("");
      setQuantity("");
    }
    setEnquiryType(option);
  };

  const handleSelectCategory = (cat: string) => {
    if (cat !== selectedCategory) {
      setQuantity("");
    }
    setSelectedCategory((prev) => (prev === cat ? "" : cat));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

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
          requirementType: enquiryType,
          message: messageParts.join("\n"),
          attribution: getLeadAttribution(),
          ...(attachedFile ? { file: attachedFile } : {}),
          ...(voiceFile ? { voiceFile } : {}),
        }),
      });
      const result = await res.json();

      if (result.success) {
        trackEvent("lead_form_submit", {
          source: "contact_page",
          enquiry_type: enquiryType,
          category: selectedCategory || undefined,
          has_voice_note: Boolean(voiceFile),
          has_po_file: Boolean(attachedFile),
        });
        setSuccess(true);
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
      } else {
        setError(result.error || "Failed to send message.");
      }
    } catch {
      setError("An unexpected error occurred. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Section variant="light" className="pt-24 lg:pt-32 pb-12 bg-primary/5">
        <div className="max-w-4xl mx-auto text-center">
          <FadeIn>
            <Typography variant="h1" className="mb-6">Tell Us What You Need</Typography>
            <Typography variant="lead">
              Our experts are ready to assist you with everything from a single laptop replacement to a comprehensive enterprise IT infrastructure.
            </Typography>
          </FadeIn>
        </div>
      </Section>

      <Section variant="white" className="py-12 md:py-24">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 max-w-6xl mx-auto items-start">
          {/* Form Column */}
          <div className="flex-1 w-full lg:max-w-[640px] order-2 lg:order-1">
            <FadeIn delay={0.2}>
              <div className="scroll-mt-24 bg-white rounded-3xl border border-primary/15 shadow-xl overflow-hidden" id="quote">
                {/* Crisp Header */}
                <div className="bg-primary text-white px-6 py-6 md:px-8">
                  <h2 className="font-heading text-2xl font-bold text-white leading-tight">
                    Request a Custom Quote
                  </h2>
                  <p className="text-sm text-white/80 mt-1">
                    Choose what you need, optionally attach a voice note or PO/Excel sheet, and get a fast response.
                  </p>
                </div>

                <div className="p-6 md:p-8">
                  {success && (
                    <div role="alert" className="mb-6 p-4 bg-success/10 text-success rounded-xl flex items-start gap-3 border border-success/20">
                      <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">Message sent successfully!</p>
                        <p className="text-sm opacity-90">Our team will get back to you shortly.</p>
                      </div>
                    </div>
                  )}

                  {error && (
                    <div role="alert" className="mb-6 p-4 bg-error/10 text-error rounded-xl flex items-start gap-3 border border-error/20">
                      <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <p className="font-medium">{error}</p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* 1. Enquiry Type */}
                    <div className="space-y-2.5">
                      <label className="text-sm font-semibold text-text-dark block">
                        1. What can we help you with?
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {ENQUIRY_TYPES.map((option) => {
                          const selected = enquiryType === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => handleSelectEnquiryType(option)}
                              className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium flex items-center justify-between gap-2 transition-all cursor-pointer ${
                                selected
                                  ? "border-primary bg-primary text-white shadow-sm"
                                  : "border-primary/15 bg-warm-bg1/50 text-text-dark hover:border-primary/40 hover:bg-primary/5"
                              }`}
                            >
                              <span>{option}</span>
                              {selected && <Check className="w-4 h-4 flex-shrink-0" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 2. Context-aware Category */}
                    <div className="space-y-2.5">
                      <label className="text-sm font-semibold text-text-dark block">
                        2. {flow.step2Title} <span className="font-normal text-text-dark/60">(Optional)</span>
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {flow.step2Options.map((cat) => {
                          const selected = selectedCategory === cat;
                          return (
                            <button
                              key={cat}
                              type="button"
                              onClick={() => handleSelectCategory(cat)}
                              className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-all cursor-pointer ${
                                selected
                                  ? "border-primary bg-primary/10 text-primary font-semibold"
                                  : "border-primary/15 bg-white text-text-dark/85 hover:border-primary/40 hover:bg-warm-bg1/50"
                              }`}
                            >
                              {cat}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* 3. Quantity / Scale */}
                    <div className="space-y-2.5">
                      <label htmlFor="contact-quantity" className="text-sm font-semibold text-text-dark block">
                        3. {step3Config.title} <span className="font-normal text-text-dark/60">(Optional)</span>
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {step3Config.presets.map((preset) => {
                          const selected = quantity === preset;
                          return (
                            <button
                              key={preset}
                              type="button"
                              onClick={() => setQuantity(selected ? "" : preset)}
                              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer ${
                                selected
                                  ? "border-primary bg-primary text-white"
                                  : "border-primary/20 bg-warm-bg1/40 text-text-dark hover:border-primary/45"
                              }`}
                            >
                              {preset}
                            </button>
                          );
                        })}
                      </div>
                      <input
                        id="contact-quantity"
                        type="text"
                        maxLength={50}
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        placeholder={step3Config.placeholder}
                        className="w-full h-11 px-4 rounded-xl border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white text-sm"
                      />
                    </div>

                    {/* 4. Specifications, Voice Note & PO/Excel Attachment */}
                    <div className="space-y-3 pt-1 border-t border-primary/10">
                      <label htmlFor="message" className="text-sm font-semibold text-text-dark block pt-2">
                        4. Specifications, Voice Note or PO / Excel <span className="font-normal text-text-dark/60">(Optional)</span>
                      </label>
                      <div className="grid grid-cols-1 gap-2.5">
                        <VoiceNoteRecorder value={voiceFile} onChange={setVoiceFile} />
                        <PoFileAttachment value={attachedFile} onChange={setAttachedFile} />
                      </div>
                      <textarea
                        id="message"
                        rows={3}
                        maxLength={2000}
                        value={details}
                        onChange={(e) => setDetails(e.target.value)}
                        className="w-full p-3.5 rounded-xl border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white resize-none text-sm"
                        placeholder={flow.step4Placeholder}
                      />
                    </div>

                    {/* 5. Contact Details */}
                    <div className="space-y-4 pt-2 border-t border-primary/10">
                      <p className="text-sm font-semibold text-text-dark pt-2">
                        5. Your Contact Details
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label htmlFor="name" className="text-xs font-medium text-text-dark/80 block">Full Name *</label>
                          <input
                            required
                            id="name"
                            type="text"
                            maxLength={100}
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full h-11 px-4 rounded-xl border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white text-sm"
                            placeholder="John Doe"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label htmlFor="company" className="text-xs font-medium text-text-dark/80 block">Company (Optional)</label>
                          <input
                            id="company"
                            type="text"
                            maxLength={100}
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            className="w-full h-11 px-4 rounded-xl border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white text-sm"
                            placeholder="Acme Corp"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label htmlFor="email" className="text-xs font-medium text-text-dark/80 block">Email Address *</label>
                          <input
                            required
                            id="email"
                            type="email"
                            maxLength={150}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full h-11 px-4 rounded-xl border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white text-sm"
                            placeholder="john@example.com"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label htmlFor="phone" className="text-xs font-medium text-text-dark/80 block">Phone Number *</label>
                          <input
                            required
                            id="phone"
                            type="tel"
                            inputMode="tel"
                            maxLength={20}
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full h-11 px-4 rounded-xl border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white text-sm"
                            placeholder="+91 98765 43210"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <label htmlFor="city" className="text-xs font-medium text-text-dark/80 block">City *</label>
                          <input
                            required
                            id="city"
                            type="text"
                            maxLength={100}
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                            className="w-full h-11 px-4 rounded-xl border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white text-sm"
                          />
                        </div>
                        <div className="space-y-1.5">
                          <label htmlFor="timeline" className="text-xs font-medium text-text-dark/80 block">How soon do you need this?</label>
                          <div className="relative">
                            <select
                              id="timeline"
                              value={timeline}
                              onChange={(e) => setTimeline(e.target.value)}
                              className="w-full h-11 pl-4 pr-10 rounded-xl border border-primary/20 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white appearance-none cursor-pointer text-sm"
                            >
                              {TIMELINE_OPTIONS.map((t) => (
                                <option key={t} value={t}>{t}</option>
                              ))}
                            </select>
                            <ChevronDown className="w-4 h-4 text-text-dark/50 pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" />
                          </div>
                        </div>
                      </div>
                    </div>

                    <Button type="submit" variant="primary" size="lg" className="w-full transition-transform hover:scale-[1.01]" isLoading={loading}>
                      Send Request
                    </Button>
                  </form>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Info Column */}
          <div className="flex-1 w-full order-1 lg:order-2">
            <FadeIn delay={0.4} direction="left">
              <div className="space-y-10">
                <div>
                  <Typography variant="h2" className="mb-6">Get in Touch</Typography>
                  <Typography variant="body" className="opacity-80">
                    Need immediate assistance? Reach out to us via phone or visit our Mumbai headquarters.
                  </Typography>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <Typography variant="h3" className="text-lg mb-1">Headquarters</Typography>
                      <a 
                        href="https://maps.app.goo.gl/gfr5SrUZUbKmEZQ2A" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-text-dark/80 hover:text-primary hover:underline transition-all block"
                      >
                        59, Janmabhoomi Marg, Janmabhoomi Bhavan,<br />Kala Ghoda, Fort, Mumbai, Maharashtra 400001
                      </a>
                      <Link href="/locations/fort-south-mumbai" className="text-xs font-semibold text-primary hover:underline inline-block mt-1">
                        View Fort &amp; South Mumbai Service Details →
                      </Link>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <Typography variant="h3" className="text-lg mb-1">Phone / WhatsApp</Typography>
                      <a 
                        href="tel:+919323332850" 
                        onClick={() => trackEvent("phone_click", { source: "contact_page" })}
                        className="text-text-dark/80 hover:text-primary hover:underline transition-all block"
                      >
                        +91 93233 32850
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <Typography variant="h3" className="text-lg mb-1">Email</Typography>
                      <a 
                        href="mailto:lalanics@yahoo.co.in" 
                        onClick={() => trackEvent("email_click", { source: "contact_page" })}
                        className="text-text-dark/80 hover:text-primary hover:underline transition-all block"
                      >
                        lalanics@yahoo.co.in
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <Typography variant="h3" className="text-lg mb-1">Business Hours</Typography>
                      <Typography variant="body" className="opacity-80">
                        Mon to Sat: 10:00 AM to 7:00 PM<br />Sunday: Closed
                      </Typography>
                    </div>
                  </div>
                </div>

                <div className="w-full h-80 bg-warm-bg2 rounded-2xl overflow-hidden border border-primary/10 relative shadow-inner">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d235.872052!2d72.833117!3d18.9334801!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7d1dc9af3db65%3A0x2909c144ebb53b75!2zNTksIEphbm1hYmhvb21pIE1hcmcsIEthbGEgR2hvZGEsIEZvcnQsIE11bWJhaSwgTWFoYXJhc2h0cmEgNDAwMDAx!5e0!3m2!1sen!2sin!4v1715077067000" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Lalani Computers Office Location"
                  ></iframe>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </Section>
    </>
  );
}
