import React, { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AlertCircle, CheckCircle2, Download, Upload, X } from "lucide-react";
import {
  PROGRESS_BACKUP_MAX_BYTES,
  parseProgressBackupJson,
  type ProgressBackupEnvelope,
  type ProgressBackupSummary,
} from "../utils/progressBackup";

export type ProgressRestoreMode = "merge" | "replace";

interface ProgressBackupModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSummary: ProgressBackupSummary;
  onExportBackup: () => void;
  onConfirmRestore: (envelope: ProgressBackupEnvelope, mode: ProgressRestoreMode) => void;
}

function formatBackupDate(iso: string | null): string {
  if (!iso) return "Unknown date";
  const parsed = Date.parse(iso);
  if (Number.isNaN(parsed)) return "Unknown date";
  return new Date(parsed).toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export const ProgressBackupModal: React.FC<ProgressBackupModalProps> = ({
  isOpen,
  onClose,
  currentSummary,
  onExportBackup,
  onConfirmRestore,
}) => {
  const titleId = useId();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [restoreMode, setRestoreMode] = useState<ProgressRestoreMode>("merge");
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [parsedEnvelope, setParsedEnvelope] = useState<ProgressBackupEnvelope | null>(null);
  const [parsedSummary, setParsedSummary] = useState<ProgressBackupSummary | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      setIsDragging(false);
      setSelectedFileName(null);
      setParsedEnvelope(null);
      setParsedSummary(null);
      setErrorMessage(null);
      setRestoreMode("merge");
    }
  }, [isOpen]);

  if (!isOpen || typeof document === "undefined") return null;

  const processFile = async (file: File) => {
    setErrorMessage(null);
    setParsedEnvelope(null);
    setParsedSummary(null);
    setSelectedFileName(file.name);

    if (file.size > PROGRESS_BACKUP_MAX_BYTES) {
      setErrorMessage("This file exceeds the 2 MB limit for a course progress backup.");
      return;
    }

    if (file.name && !file.name.toLowerCase().endsWith(".json") && file.type !== "application/json") {
      setErrorMessage("Please select a .json progress backup file exported from this platform.");
      return;
    }

    try {
      const text = await file.text();
      const result = parseProgressBackupJson(text);
      if ("error" in result) {
        setErrorMessage(result.error);
        return;
      }
      setParsedEnvelope(result.envelope);
      setParsedSummary(result.summary);
    } catch {
      setErrorMessage("Could not read the selected file. Please try selecting it again.");
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      void processFile(file);
    }
    event.target.value = "";
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      void processFile(file);
    }
  };

  const handleApplyRestore = () => {
    if (!parsedEnvelope) return;
    onConfirmRestore(parsedEnvelope, restoreMode);
    onClose();
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-xs"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl overflow-hidden"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-stone-200/90 dark:border-slate-800">
          <div className="space-y-1">
            <h2
              id={titleId}
              className="font-serif text-lg font-semibold text-slate-950 dark:text-slate-50 leading-snug"
            >
              Backup &amp; Restore Progress
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              Transfer completed weeks, quiz scores, mock exams, badges, and milestone cases across
              browsers with a local JSON file.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close backup dialog"
            className="p-2 min-w-[40px] min-h-[40px] inline-flex items-center justify-center rounded-lg text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Current Browser Snapshot + Quick Export */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-stone-200/90 dark:border-slate-800">
            <div className="space-y-0.5 text-xs">
              <div className="font-semibold text-slate-800 dark:text-slate-200">
                Current Browser Progress
              </div>
              <div className="font-mono tabular-nums text-slate-600 dark:text-slate-400">
                {currentSummary.completedWeeksCount}/12 modules · {currentSummary.quizAnswersCount}{" "}
                quizzes · {currentSummary.examHistoryCount} exams · {currentSummary.solvedCasesCount}{" "}
                cases
              </div>
            </div>
            <button
              type="button"
              onClick={onExportBackup}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[40px] rounded-lg border border-stone-200 dark:border-slate-700 bg-[#F7F5F0] dark:bg-slate-800/80 hover:bg-stone-100 dark:hover:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Download JSON</span>
            </button>
          </div>

          {/* Import Dropzone */}
          <div className="space-y-3">
            <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
              Restore from a Backup File
            </div>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`rounded-xl border border-dashed px-5 py-6 text-center transition-colors ${
                isDragging
                  ? "border-blue-700 dark:border-blue-400 bg-blue-50/70 dark:bg-blue-950/30"
                  : "border-stone-300 dark:border-slate-700 bg-[#F7F5F0]/70 dark:bg-slate-950/50"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".json,application/json"
                onChange={handleFileChange}
                className="sr-only"
                aria-label="Choose progress backup JSON file"
              />
              <Upload
                className="w-5 h-5 mx-auto text-slate-500 dark:text-slate-400 mb-2"
                aria-hidden="true"
              />
              <p className="text-xs text-slate-700 dark:text-slate-300 font-medium">
                {selectedFileName
                  ? `Selected: ${selectedFileName}`
                  : "Drag and drop a progress .json file here"}
              </p>
              <p className="text-[11.5px] text-slate-500 dark:text-slate-400 mt-1">
                Validated locally in your browser before any data is changed.
              </p>
              <div className="mt-3">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2 min-h-[40px] rounded-lg border border-stone-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-stone-50 dark:hover:bg-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  {selectedFileName ? "Choose Different File" : "Choose Backup File"}
                </button>
              </div>
            </div>

            {/* Dual-Coded Error Message */}
            {errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-red-200 dark:border-red-900/70 bg-red-50/80 dark:bg-red-950/35 px-4 py-3 text-xs text-red-800 dark:text-red-300"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                <div className="space-y-0.5">
                  <div className="font-semibold">Invalid backup file</div>
                  <p className="leading-relaxed">{errorMessage}</p>
                </div>
              </div>
            )}

            {/* Validated Backup Summary & Merge/Replace Selector */}
            {parsedSummary && parsedEnvelope && (
              <div className="space-y-4 pt-1">
                <div className="rounded-xl border border-emerald-200/90 dark:border-emerald-800/70 bg-emerald-50/60 dark:bg-emerald-950/25 px-4 py-3.5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-800 dark:text-emerald-300">
                      <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      Valid backup ready to restore
                    </span>
                    <span className="font-mono tabular-nums text-[11px] text-slate-600 dark:text-slate-400">
                      {formatBackupDate(parsedSummary.exportedAt)}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-emerald-200/70 dark:border-emerald-800/50 text-xs">
                    <div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">Modules</div>
                      <div className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                        {parsedSummary.completedWeeksCount}/12
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">Quizzes</div>
                      <div className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                        {parsedSummary.quizAnswersCount}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        Mock Exams
                      </div>
                      <div className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                        {parsedSummary.examHistoryCount}
                      </div>
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-500 dark:text-slate-400">
                        Case Studies
                      </div>
                      <div className="font-mono tabular-nums font-semibold text-slate-900 dark:text-slate-100">
                        {parsedSummary.solvedCasesCount}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Merge vs Replace Segmented Choice */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    How should this backup be applied?
                  </div>
                  <div
                    role="radiogroup"
                    aria-label="Restore mode"
                    className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-stone-100 dark:bg-slate-800/90 border border-stone-200/80 dark:border-slate-700/80"
                  >
                    <button
                      type="button"
                      role="radio"
                      aria-checked={restoreMode === "merge"}
                      onClick={() => setRestoreMode("merge")}
                      className={`px-3 py-2 min-h-[40px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        restoreMode === "merge"
                          ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-white shadow-xs"
                          : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                      }`}
                    >
                      Merge (Recommended)
                    </button>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={restoreMode === "replace"}
                      onClick={() => setRestoreMode("replace")}
                      className={`px-3 py-2 min-h-[40px] rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        restoreMode === "replace"
                          ? "bg-white dark:bg-slate-900 text-slate-950 dark:text-white shadow-xs"
                          : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
                      }`}
                    >
                      Replace All
                    </button>
                  </div>
                  <p className="text-[11.5px] text-slate-500 dark:text-slate-400 leading-relaxed">
                    {restoreMode === "merge"
                      ? "Keeps all completed modules, exam attempts, and badges from both this browser and the backup file."
                      : "Overwrites this browser's saved progress with the exact state recorded in the backup file."}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-2.5 px-6 py-4 border-t border-stone-200/90 dark:border-slate-800 bg-[#F7F5F0]/60 dark:bg-slate-950/50">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 min-h-[40px] rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-stone-50 dark:hover:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={!parsedEnvelope}
            onClick={handleApplyRestore}
            className="px-4 py-2 min-h-[40px] rounded-lg bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-white disabled:opacity-45 disabled:cursor-not-allowed text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            {restoreMode === "merge" ? "Merge Progress" : "Replace Progress"}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
