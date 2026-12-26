"use client";

import React, { useRef, useState } from "react";
import { Paperclip, FileSpreadsheet, X } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export interface AttachedDocumentFile {
  name: string;
  size: string;
  type: string;
  data: string;
}

interface PoFileAttachmentProps {
  value: AttachedDocumentFile | null;
  onChange: (file: AttachedDocumentFile | null) => void;
  compact?: boolean;
}

const ACCEPTED_EXTENSIONS = ["pdf", "xlsx", "xls", "csv"];
const MAX_FILE_BYTES = 8 * 1024 * 1024;

export function PoFileAttachment({
  value,
  onChange,
  compact = false,
}: PoFileAttachmentProps) {
  const [fileError, setFileError] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError("");
    const file = e.target.files?.[0];
    if (!file) return;

    const ext = file.name.split(".").pop()?.toLowerCase() || "";
    if (!ACCEPTED_EXTENSIONS.includes(ext)) {
      setFileError("Please select a PDF (.pdf) or Excel/CSV (.xlsx, .xls, .csv) file.");
      e.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_BYTES) {
      setFileError("File exceeds the 8 MB limit.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const data = typeof reader.result === "string" ? reader.result : "";
      if (!data) {
        setFileError("Failed to read file. Please try again.");
        return;
      }
      trackEvent("po_file_attached", {
        source: compact ? "floating_popup" : "contact_page",
        file_type: ext.toUpperCase(),
        file_size_kb: Math.round(file.size / 1024),
      });
      onChange({
        name: file.name,
        size: `${(file.size / 1024).toFixed(1)} KB`,
        type: ext.toUpperCase(),
        data,
      });
    };
    reader.onerror = () => {
      setFileError("Failed to read file. Please try again.");
    };
    reader.readAsDataURL(file);
  };

  const handleRemove = () => {
    onChange(null);
    setFileError("");
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.xlsx,.xls,.csv"
        onChange={handleFileChange}
        className="hidden"
      />
      {!value ? (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className={`w-full flex items-center justify-center gap-2 rounded-xl border border-dashed border-primary/30 bg-warm-bg1/40 hover:bg-primary/5 hover:border-primary/50 text-text-dark font-semibold transition-colors cursor-pointer ${
            compact ? "px-3.5 py-2.5 text-xs" : "px-4 py-3 text-sm"
          }`}
        >
          <Paperclip className="w-4 h-4 text-primary flex-shrink-0" />
          <span>Attach PO or Excel File (.pdf, .xlsx, .xls, .csv)</span>
        </button>
      ) : (
        <div className="flex items-center justify-between gap-2 rounded-xl border border-primary/20 bg-warm-bg1/50 px-3.5 py-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileSpreadsheet className="w-4 h-4 text-primary flex-shrink-0" />
            <div className="min-w-0">
              <p className="text-xs font-semibold text-text-dark truncate" title={value.name}>
                {value.name}
              </p>
              <p className="text-[11px] text-text-dark/65">
                {value.type} • {value.size}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleRemove}
            aria-label="Remove attached file"
            className="p-1 rounded-md text-red-600 hover:bg-red-50 transition-colors flex-shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
      {fileError && (
        <p className="text-xs text-red-600 font-medium mt-1">{fileError}</p>
      )}
    </div>
  );
}

