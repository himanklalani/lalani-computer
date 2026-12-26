"use client";

import React, { useState, useRef, useEffect } from "react";
import { Mic, Square, Trash2, RotateCcw } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export interface RecordedVoiceFile {
  name: string;
  size: string;
  type: string;
  data: string;
}

interface VoiceNoteRecorderProps {
  value: RecordedVoiceFile | null;
  onChange: (file: RecordedVoiceFile | null) => void;
  compact?: boolean;
}

const MAX_DURATION_SECONDS = 120;

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}

function formatTime(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

function getSupportedMimeType(): string {
  if (typeof MediaRecorder === "undefined") return "";
  const candidates = [
    "audio/webm;codecs=opus",
    "audio/webm",
    "audio/mp4",
    "audio/ogg;codecs=opus",
    "audio/ogg",
  ];
  return candidates.find((t) => MediaRecorder.isTypeSupported(t)) || "";
}

function getExtensionFromMime(mimeType: string): string {
  if (mimeType.includes("mp4")) return "m4a";
  if (mimeType.includes("ogg")) return "ogg";
  return "webm";
}

export function VoiceNoteRecorder({
  value,
  onChange,
  compact = false,
}: VoiceNoteRecorderProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [micError, setMicError] = useState("");

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<number | null>(null);

  const stopStreamAndTimer = () => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      stopStreamAndTimer();
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  useEffect(() => {
    if (!value && previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
  }, [value, previewUrl]);

  const startRecording = async () => {
    setMicError("");
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia ||
      typeof MediaRecorder === "undefined"
    ) {
      setMicError("Voice recording is not supported in this browser. Please type your requirement below.");
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;
      chunksRef.current = [];

      const mimeType = getSupportedMimeType();
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        stopStreamAndTimer();
        const resolvedMime = recorder.mimeType || mimeType || "audio/webm";
        const blob = new Blob(chunksRef.current, { type: resolvedMime });

        if (blob.size === 0) {
          setMicError("No audio captured. Please try again.");
          return;
        }

        const nextPreviewUrl = URL.createObjectURL(blob);
        setPreviewUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return nextPreviewUrl;
        });

        const reader = new FileReader();
        reader.onloadend = () => {
          const base64 = typeof reader.result === "string" ? reader.result : "";
          if (!base64) return;
          const ext = getExtensionFromMime(resolvedMime);
          trackEvent("voice_note_recorded", {
            source: compact ? "floating_popup" : "contact_page",
            duration_sec: elapsed,
            mime_type: resolvedMime,
          });
          onChange({
            name: `voice-requirement-${Date.now()}.${ext}`,
            size: formatBytes(blob.size),
            type: resolvedMime,
            data: base64,
          });
        };
        reader.readAsDataURL(blob);
      };

      recorder.start(250);
      setIsRecording(true);
      setElapsed(0);

      timerRef.current = window.setInterval(() => {
        setElapsed((prev) => {
          if (prev + 1 >= MAX_DURATION_SECONDS) {
            stopRecording();
            return MAX_DURATION_SECONDS;
          }
          return prev + 1;
        });
      }, 1000);
    } catch {
      stopStreamAndTimer();
      setMicError("Microphone permission was denied. You can allow mic access or type below.");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const clearRecording = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
      setPreviewUrl(null);
    }
    setElapsed(0);
    setMicError("");
    onChange(null);
  };

  return (
    <div className="space-y-2">
      {!isRecording && !value && (
        <button
          type="button"
          onClick={startRecording}
          className={`w-full flex items-center justify-center gap-2.5 rounded-xl border border-primary/25 bg-primary/5 hover:bg-primary/10 text-primary font-semibold transition-colors cursor-pointer ${
            compact ? "px-3.5 py-2.5 text-xs" : "px-4 py-3 text-sm"
          }`}
        >
          <span className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center flex-shrink-0">
            <Mic className="w-4 h-4" />
          </span>
          <span>Tap to Record Voice Requirement</span>
        </button>
      )}

      {isRecording && (
        <div className="flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 flex-shrink-0" />
            <div className="text-xs font-semibold text-red-900">
              Recording... {formatTime(elapsed)} / {formatTime(MAX_DURATION_SECONDS)}
            </div>
          </div>
          <button
            type="button"
            onClick={stopRecording}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600 hover:bg-red-700 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <Square className="w-3 h-3 fill-current" />
            <span>Stop</span>
          </button>
        </div>
      )}

      {!isRecording && value && (
        <div className="rounded-xl border border-primary/20 bg-warm-bg1/50 p-3 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-primary truncate">
              Voice note ready ({value.size})
            </span>
            <div className="flex items-center gap-1.5 flex-shrink-0">
              <button
                type="button"
                onClick={() => {
                  clearRecording();
                  void startRecording();
                }}
                aria-label="Re-record voice note"
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold text-primary hover:bg-primary/10 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Re-record</span>
              </button>
              <button
                type="button"
                onClick={clearRecording}
                aria-label="Delete voice note"
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-semibold text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3 h-3" />
                <span>Remove</span>
              </button>
            </div>
          </div>
          {previewUrl && (
            <audio
              controls
              src={previewUrl}
              className="w-full h-9"
              preload="metadata"
            />
          )}
        </div>
      )}

      {micError && (
        <p className="text-xs text-red-600 font-medium">{micError}</p>
      )}
    </div>
  );
}

