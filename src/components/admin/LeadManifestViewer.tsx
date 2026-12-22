"use client";

import React from "react";
import { FileSpreadsheet, FileText, Download, Mic } from "lucide-react";

interface Props {
  leadId: string;
  fileName?: string;
  fileSize?: string;
  fileType?: string;
  fileUrl?: string;
  voiceName?: string;
  voiceSize?: string;
  voiceType?: string;
  voiceUrl?: string;
  messageFallback?: string;
  adminSecret: string;
}

// Try to extract file info from the message text for older leads
// e.g. "Corporate Asset Manifest Uploaded: HimankResume.pdf (121.5 KB, PDF)"
function parseFileFromMessage(message?: string): { name: string; size: string; type: string } | null {
  if (!message) return null;
  const match = message.match(/Uploaded:\s*([^\s(]+)\s*\(([^,]+),\s*([^)]+)\)/i);
  if (match) {
    return { name: match[1].trim(), size: match[2].trim(), type: match[3].trim() };
  }
  return null;
}

export function LeadManifestViewer({
  leadId,
  fileName,
  fileSize,
  fileType,
  fileUrl,
  voiceName,
  voiceSize,
  voiceType,
  voiceUrl,
  messageFallback,
  adminSecret,
}: Props) {
  // Use explicit fileName, or fall back to parsing the message text
  const fallback = !fileName ? parseFileFromMessage(messageFallback) : null;

  const resolvedName = fileName || fallback?.name;
  const resolvedSize = fileSize || fallback?.size;
  const resolvedType = fileType || fallback?.type;

  const hasFile = Boolean(resolvedName || fileUrl);
  const hasVoice = Boolean(voiceName || voiceUrl);

  // Nothing to render if no file or voice info anywhere
  if (!hasFile && !hasVoice) return null;

  const displayName = resolvedName || "uploaded_manifest.csv";
  const isCSV =
    displayName.toLowerCase().endsWith(".csv") || resolvedType?.toUpperCase() === "CSV";
  const isFileAudio =
    /\.(webm|ogg|m4a|mp4|mp3|wav)$/i.test(displayName) ||
    resolvedType?.toLowerCase().startsWith("audio/");

  const downloadUrl = `/api/leads/${leadId}/download?secret=${encodeURIComponent(adminSecret)}`;
  const inlineUrl = `${downloadUrl}&inline=1`;
  const voiceDownloadUrl = `${downloadUrl}&kind=voice`;
  const voiceInlineUrl = `${voiceDownloadUrl}&inline=1`;

  const renderVoiceCard = (
    labelName: string,
    sizeText: string | undefined,
    dlUrl: string,
    streamUrl: string
  ) => (
    <div className="mt-2.5 p-2.5 rounded-xl bg-primary/5 border border-primary/15 space-y-2 shadow-xs">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-primary text-white flex items-center justify-center flex-shrink-0">
            <Mic className="w-3.5 h-3.5" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-text-dark truncate" title={labelName}>
              Voice Requirement
            </p>
            <p className="text-[11px] text-text-dark/65">
              {sizeText || "Audio Note"}
            </p>
          </div>
        </div>
        <a
          href={dlUrl}
          download={labelName}
          className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold text-white bg-primary hover:bg-primary-dark rounded-lg transition-colors flex-shrink-0"
          title={`Download ${labelName}`}
        >
          <Download className="w-3 h-3" />
          <span>Download</span>
        </a>
      </div>
      <audio controls src={streamUrl} className="w-full h-8" preload="none" />
    </div>
  );

  return (
    <>
      {hasFile &&
        (isFileAudio ? (
          renderVoiceCard(displayName, resolvedSize, downloadUrl, inlineUrl)
        ) : (
          <div className="mt-2.5 p-2.5 rounded-xl bg-emerald-50/90 border border-emerald-200/90 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-xs">
            {/* File info */}
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center flex-shrink-0 shadow-xs">
                {isCSV ? (
                  <FileSpreadsheet className="w-4 h-4" />
                ) : (
                  <FileText className="w-4 h-4" />
                )}
              </div>
              <div className="min-w-0">
                <p
                  className="text-xs font-bold text-emerald-950 truncate"
                  title={displayName}
                >
                  {displayName}
                </p>
                <p className="text-[11px] text-emerald-700">
                  {resolvedType || "File"} {resolvedSize ? `• ${resolvedSize}` : ""}
                </p>
              </div>
            </div>

            {/* Download button — saves directly to device */}
            <a
              href={downloadUrl}
              download={displayName}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 active:scale-95 rounded-lg transition-all shadow-xs flex-shrink-0 self-end sm:self-auto"
              title={`Download ${displayName}`}
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download File</span>
            </a>
          </div>
        ))}
      {hasVoice &&
        renderVoiceCard(
          voiceName || `voice_${leadId}.webm`,
          voiceSize,
          voiceDownloadUrl,
          voiceInlineUrl
        )}
    </>
  );
}
