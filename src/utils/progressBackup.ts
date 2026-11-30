import type { ExamAttemptRecord, MistakeEntry } from "../components/ExamAndMistakeWorkbench";
import type { BadgeHistoryRecord } from "../data/competencyBadges";
import type { ThemePreference } from "../components/SidebarThemeToggle";
import {
  DEFAULT_READING_PREFERENCES,
  mergeFlashcardProgressMaps,
  sanitizeFlashcardProgress,
  sanitizeReadingPreferences,
  type FlashcardProgressRecord,
  type ReadingPreferences,
} from "./studyToolsStorage";

export const PROGRESS_BACKUP_SCHEMA_VERSION = 1 as const;
export const PROGRESS_BACKUP_APP_ID = "strategic-thinking-game-theory" as const;
export const PROGRESS_BACKUP_MAX_BYTES = 2 * 1024 * 1024; // 2 MB safety ceiling
export const PROGRESS_BACKUP_SYNC_EVENT = "stgt:progress-backup-restored";

export const SOLVED_CASES_STORAGE_KEY = "stgt_milestone_cases_solved_v1";
export const CERT_RECIPIENT_NAME_KEY = "gtbs_certificate_recipient_name";
export const CERT_RECIPIENT_ROLE_KEY = "gtbs_certificate_recipient_role_v2";

export interface CertificateProfileSnapshot {
  recipientName: string;
  recipientRole: string;
}

export interface ProgressSnapshotData {
  completedWeeks: number[];
  quizAnswers: Record<string, number>;
  mistakeBank: Record<string, MistakeEntry>;
  examHistory: ExamAttemptRecord[];
  badgeHistory: Record<string, BadgeHistoryRecord>;
  solvedMilestoneCases: Record<string, string>;
  certificateProfile: CertificateProfileSnapshot;
  themePreference: ThemePreference;
  flashcardProgress?: Record<string, FlashcardProgressRecord>;
  readingPreferences?: ReadingPreferences;
}

export interface ProgressBackupEnvelope {
  schemaVersion: typeof PROGRESS_BACKUP_SCHEMA_VERSION;
  app: typeof PROGRESS_BACKUP_APP_ID;
  exportedAt: string;
  data: ProgressSnapshotData;
}

export interface ProgressBackupSummary {
  exportedAt: string | null;
  completedWeeksCount: number;
  quizAnswersCount: number;
  mistakeBankCount: number;
  examHistoryCount: number;
  badgeHistoryCount: number;
  solvedCasesCount: number;
  hasCertificateName: boolean;
}

export type ParseBackupResult =
  | {
      ok: true;
      envelope: ProgressBackupEnvelope;
      summary: ProgressBackupSummary;
    }
  | {
      ok: false;
      error: string;
    };

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

function sanitizeCompletedWeeks(value: unknown): number[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<number>();
  for (const item of value) {
    if (typeof item === "number" && Number.isInteger(item) && item >= 0 && item <= 11) {
      seen.add(item);
    }
  }
  return Array.from(seen).sort((a, b) => a - b);
}

function sanitizeQuizAnswers(value: unknown): Record<string, number> {
  if (!isPlainObject(value)) return {};
  const result: Record<string, number> = {};
  for (const [key, val] of Object.entries(value)) {
    if (
      key.length > 0 &&
      key.length <= 64 &&
      typeof val === "number" &&
      Number.isInteger(val) &&
      val >= 0 &&
      val <= 10
    ) {
      result[key] = val;
    }
  }
  return result;
}

function sanitizeMistakeBank(value: unknown): Record<string, MistakeEntry> {
  if (!isPlainObject(value)) return {};
  const result: Record<string, MistakeEntry> = {};
  for (const [key, raw] of Object.entries(value)) {
    if (!isPlainObject(raw)) continue;
    const questionId = typeof raw.questionId === "string" ? raw.questionId : key;
    if (!questionId || questionId.length > 64) continue;
    const missedCount =
      typeof raw.missedCount === "number" &&
      Number.isFinite(raw.missedCount) &&
      raw.missedCount >= 0
        ? Math.floor(raw.missedCount)
        : 0;
    const lastWrongIndex =
      typeof raw.lastWrongIndex === "number" &&
      Number.isInteger(raw.lastWrongIndex) &&
      raw.lastWrongIndex >= 0
        ? raw.lastWrongIndex
        : undefined;
    const flagged = Boolean(raw.flagged);
    const resolved = Boolean(raw.resolved);
    const updatedAt = typeof raw.updatedAt === "string" ? raw.updatedAt : new Date().toISOString();
    const reviewNote =
      typeof raw.reviewNote === "string" && raw.reviewNote.trim().length > 0
        ? raw.reviewNote.slice(0, 280)
        : undefined;
    const flaggedAt = typeof raw.flaggedAt === "string" ? raw.flaggedAt : undefined;
    result[questionId] = {
      questionId,
      missedCount,
      flagged,
      resolved,
      ...(lastWrongIndex !== undefined ? { lastWrongIndex } : {}),
      ...(reviewNote !== undefined ? { reviewNote } : {}),
      ...(flaggedAt !== undefined ? { flaggedAt } : {}),
      updatedAt,
    };
  }
  return result;
}

function sanitizeExamHistory(value: unknown): ExamAttemptRecord[] {
  if (!Array.isArray(value)) return [];
  const valid: ExamAttemptRecord[] = [];
  for (const raw of value) {
    if (!isPlainObject(raw)) continue;
    if (typeof raw.id !== "string" || !raw.id) continue;
    const totalQuestions =
      typeof raw.totalQuestions === "number" &&
      Number.isFinite(raw.totalQuestions) &&
      raw.totalQuestions > 0
        ? Math.floor(raw.totalQuestions)
        : 0;
    if (totalQuestions === 0) continue;
    const correctCount =
      typeof raw.correctCount === "number" && Number.isFinite(raw.correctCount)
        ? Math.max(0, Math.min(totalQuestions, Math.floor(raw.correctCount)))
        : 0;
    const durationSeconds =
      typeof raw.durationSeconds === "number" &&
      Number.isFinite(raw.durationSeconds) &&
      raw.durationSeconds >= 0
        ? Math.floor(raw.durationSeconds)
        : 0;
    const timestamp =
      typeof raw.timestamp === "string" ? raw.timestamp : new Date().toISOString();
    const scopeLabel =
      typeof raw.scopeLabel === "string" ? raw.scopeLabel.slice(0, 120) : "Timed Mock Exam";
    const weekBreakdown: Array<{ weekId: number; correct: number; total: number }> = [];
    if (Array.isArray(raw.weekBreakdown)) {
      for (const entry of raw.weekBreakdown) {
        if (!isPlainObject(entry)) continue;
        if (
          typeof entry.weekId === "number" &&
          Number.isInteger(entry.weekId) &&
          entry.weekId >= 0 &&
          entry.weekId <= 11 &&
          typeof entry.total === "number" &&
          Number.isFinite(entry.total) &&
          entry.total >= 0 &&
          typeof entry.correct === "number" &&
          Number.isFinite(entry.correct) &&
          entry.correct >= 0
        ) {
          weekBreakdown.push({
            weekId: entry.weekId,
            correct: Math.floor(entry.correct),
            total: Math.floor(entry.total),
          });
        }
      }
    }
    valid.push({
      id: raw.id.slice(0, 80),
      timestamp,
      scopeLabel,
      totalQuestions,
      correctCount,
      durationSeconds,
      weekBreakdown,
    });
  }
  return valid.slice(0, 20);
}

function sanitizeBadgeHistory(value: unknown): Record<string, BadgeHistoryRecord> {
  if (!isPlainObject(value)) return {};
  const result: Record<string, BadgeHistoryRecord> = {};
  for (const [key, raw] of Object.entries(value)) {
    if (!isPlainObject(raw) || !key || key.length > 80) continue;
    if (typeof raw.earnedAt !== "string") continue;
    const badgeId = typeof raw.badgeId === "string" && raw.badgeId ? raw.badgeId.slice(0, 80) : key;
    const record: BadgeHistoryRecord = {
      badgeId,
      earnedAt: raw.earnedAt,
    };
    if (typeof raw.masteredAt === "string") {
      record.masteredAt = raw.masteredAt;
    }
    const via = raw.unlockedVia;
    if (via === "modules" || via === "quiz" || via === "both") {
      record.unlockedVia = via;
    } else if (via === null) {
      record.unlockedVia = null;
    }
    result[badgeId] = record;
  }
  return result;
}

function sanitizeSolvedMilestoneCases(value: unknown): Record<string, string> {
  if (!isPlainObject(value)) return {};
  const result: Record<string, string> = {};
  for (const [key, val] of Object.entries(value)) {
    if (key.length > 0 && key.length <= 80 && typeof val === "string" && val.length <= 80) {
      result[key] = val;
    }
  }
  return result;
}

function sanitizeCertificateProfile(value: unknown): CertificateProfileSnapshot {
  if (!isPlainObject(value)) {
    return { recipientName: "", recipientRole: "" };
  }
  return {
    recipientName: typeof value.recipientName === "string" ? value.recipientName.slice(0, 120) : "",
    recipientRole: typeof value.recipientRole === "string" ? value.recipientRole.slice(0, 160) : "",
  };
}

function sanitizeThemePreference(value: unknown): ThemePreference {
  if (value === "light" || value === "dark" || value === "system") return value;
  return "system";
}

export function readAuxiliaryLocalProgress(): {
  solvedMilestoneCases: Record<string, string>;
  certificateProfile: CertificateProfileSnapshot;
} {
  if (typeof window === "undefined") {
    return {
      solvedMilestoneCases: {},
      certificateProfile: { recipientName: "", recipientRole: "" },
    };
  }
  let solvedMilestoneCases: Record<string, string> = {};
  try {
    const raw = window.localStorage.getItem(SOLVED_CASES_STORAGE_KEY);
    if (raw) {
      solvedMilestoneCases = sanitizeSolvedMilestoneCases(JSON.parse(raw));
    }
  } catch {
    solvedMilestoneCases = {};
  }

  let recipientName = "";
  let recipientRole = "";
  try {
    recipientName = window.localStorage.getItem(CERT_RECIPIENT_NAME_KEY) ?? "";
    recipientRole = window.localStorage.getItem(CERT_RECIPIENT_ROLE_KEY) ?? "";
  } catch {
    // Ignore storage access errors
  }

  return {
    solvedMilestoneCases,
    certificateProfile: { recipientName, recipientRole },
  };
}

export function writeAuxiliaryLocalProgress(
  solvedMilestoneCases: Record<string, string>,
  certificateProfile: CertificateProfileSnapshot
): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SOLVED_CASES_STORAGE_KEY, JSON.stringify(solvedMilestoneCases));
    window.localStorage.setItem(CERT_RECIPIENT_NAME_KEY, certificateProfile.recipientName);
    if (certificateProfile.recipientRole.trim()) {
      window.localStorage.setItem(CERT_RECIPIENT_ROLE_KEY, certificateProfile.recipientRole);
    } else {
      window.localStorage.removeItem(CERT_RECIPIENT_ROLE_KEY);
    }
    window.dispatchEvent(new CustomEvent(PROGRESS_BACKUP_SYNC_EVENT));
  } catch {
    // Ignore storage write errors
  }
}

export function buildProgressBackupEnvelope(data: ProgressSnapshotData): ProgressBackupEnvelope {
  return {
    schemaVersion: PROGRESS_BACKUP_SCHEMA_VERSION,
    app: PROGRESS_BACKUP_APP_ID,
    exportedAt: new Date().toISOString(),
    data,
  };
}

export function summarizeProgressSnapshot(
  data: ProgressSnapshotData,
  exportedAt: string | null = null
): ProgressBackupSummary {
  return {
    exportedAt,
    completedWeeksCount: data.completedWeeks.length,
    quizAnswersCount: Object.keys(data.quizAnswers).length,
    mistakeBankCount: Object.keys(data.mistakeBank).length,
    examHistoryCount: data.examHistory.length,
    badgeHistoryCount: Object.keys(data.badgeHistory).length,
    solvedCasesCount: Object.keys(data.solvedMilestoneCases).length,
    hasCertificateName: data.certificateProfile.recipientName.trim().length > 0,
  };
}

export function parseProgressBackupJson(rawText: string): ParseBackupResult {
  if (rawText.length > PROGRESS_BACKUP_MAX_BYTES) {
    return {
      ok: false,
      error: "This file is larger than 2 MB and cannot be imported as a progress backup.",
    };
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return {
      ok: false,
      error: "The selected file is not valid JSON. Please choose an unmodified progress backup file.",
    };
  }

  if (!isPlainObject(parsed)) {
    return {
      ok: false,
      error: "Unrecognized backup format. Expected a Strategic Thinking progress JSON object.",
    };
  }

  if (parsed.app !== PROGRESS_BACKUP_APP_ID) {
    return {
      ok: false,
      error:
        "This JSON file does not match a Strategic Thinking course backup. Please export a fresh backup from the sidebar.",
    };
  }

  if (parsed.schemaVersion !== PROGRESS_BACKUP_SCHEMA_VERSION) {
    return {
      ok: false,
      error: `Unsupported backup schema version (${String(parsed.schemaVersion ?? "unknown")}).`,
    };
  }

  if (!isPlainObject(parsed.data)) {
    return {
      ok: false,
      error: "The backup file is missing its progress data section.",
    };
  }

  const rawData = parsed.data;
  const sanitizedData: ProgressSnapshotData = {
    completedWeeks: sanitizeCompletedWeeks(rawData.completedWeeks),
    quizAnswers: sanitizeQuizAnswers(rawData.quizAnswers),
    mistakeBank: sanitizeMistakeBank(rawData.mistakeBank),
    examHistory: sanitizeExamHistory(rawData.examHistory),
    badgeHistory: sanitizeBadgeHistory(rawData.badgeHistory),
    solvedMilestoneCases: sanitizeSolvedMilestoneCases(rawData.solvedMilestoneCases),
    certificateProfile: sanitizeCertificateProfile(rawData.certificateProfile),
    themePreference: sanitizeThemePreference(rawData.themePreference),
    flashcardProgress: sanitizeFlashcardProgress(rawData.flashcardProgress),
    readingPreferences: sanitizeReadingPreferences(rawData.readingPreferences),
  };

  const exportedAt =
    typeof parsed.exportedAt === "string" && !Number.isNaN(Date.parse(parsed.exportedAt))
      ? parsed.exportedAt
      : new Date().toISOString();

  const envelope: ProgressBackupEnvelope = {
    schemaVersion: PROGRESS_BACKUP_SCHEMA_VERSION,
    app: PROGRESS_BACKUP_APP_ID,
    exportedAt,
    data: sanitizedData,
  };

  return {
    ok: true,
    envelope,
    summary: summarizeProgressSnapshot(sanitizedData, exportedAt),
  };
}

export function mergeProgressSnapshots(
  current: ProgressSnapshotData,
  incoming: ProgressSnapshotData
): ProgressSnapshotData {
  const completedWeeks = Array.from(
    new Set([...current.completedWeeks, ...incoming.completedWeeks])
  ).sort((a, b) => a - b);

  const quizAnswers: Record<string, number> = {
    ...current.quizAnswers,
    ...incoming.quizAnswers,
  };

  const mistakeBank: Record<string, MistakeEntry> = { ...current.mistakeBank };
  for (const [id, entry] of Object.entries(incoming.mistakeBank)) {
    const existing = mistakeBank[id];
    if (!existing) {
      mistakeBank[id] = entry;
    } else {
      const existingTs = Date.parse(existing.updatedAt) || 0;
      const incomingTs = Date.parse(entry.updatedAt) || 0;
      const newer = incomingTs >= existingTs ? entry : existing;
      mistakeBank[id] = {
        ...newer,
        missedCount: Math.max(existing.missedCount, entry.missedCount),
        flagged: existing.flagged || entry.flagged,
        reviewNote: newer.reviewNote ?? existing.reviewNote ?? entry.reviewNote,
        flaggedAt: newer.flaggedAt ?? existing.flaggedAt ?? entry.flaggedAt,
      };
    }
  }

  const examById = new Map<string, ExamAttemptRecord>();
  for (const item of [...current.examHistory, ...incoming.examHistory]) {
    if (!examById.has(item.id)) {
      examById.set(item.id, item);
    }
  }
  const examHistory = Array.from(examById.values())
    .sort((a, b) => (Date.parse(b.timestamp) || 0) - (Date.parse(a.timestamp) || 0))
    .slice(0, 20);

  const badgeHistory: Record<string, BadgeHistoryRecord> = { ...current.badgeHistory };
  for (const [id, record] of Object.entries(incoming.badgeHistory)) {
    const existing = badgeHistory[id];
    if (!existing) {
      badgeHistory[id] = record;
    } else {
      const earlierEarned =
        (Date.parse(record.earnedAt) || Number.POSITIVE_INFINITY) <
        (Date.parse(existing.earnedAt) || Number.POSITIVE_INFINITY)
          ? record.earnedAt
          : existing.earnedAt;
      badgeHistory[id] = {
        badgeId: existing.badgeId || record.badgeId || id,
        earnedAt: earlierEarned,
        masteredAt: existing.masteredAt ?? record.masteredAt,
        unlockedVia: existing.unlockedVia ?? record.unlockedVia,
      };
    }
  }

  const solvedMilestoneCases: Record<string, string> = {
    ...current.solvedMilestoneCases,
    ...incoming.solvedMilestoneCases,
  };

  const certificateProfile: CertificateProfileSnapshot = {
    recipientName:
      incoming.certificateProfile.recipientName.trim() || current.certificateProfile.recipientName,
    recipientRole:
      incoming.certificateProfile.recipientRole.trim() || current.certificateProfile.recipientRole,
  };

  const flashcardProgress = mergeFlashcardProgressMaps(
    current.flashcardProgress ?? {},
    incoming.flashcardProgress ?? {}
  );

  const readingPreferences =
    incoming.readingPreferences ?? current.readingPreferences ?? { ...DEFAULT_READING_PREFERENCES };

  return {
    completedWeeks,
    quizAnswers,
    mistakeBank,
    examHistory,
    badgeHistory,
    solvedMilestoneCases,
    certificateProfile,
    themePreference:
      incoming.themePreference !== "system" ? incoming.themePreference : current.themePreference,
    flashcardProgress,
    readingPreferences,
  };
}

export function downloadProgressBackup(envelope: ProgressBackupEnvelope): string {
  const dateStamp = envelope.exportedAt.slice(0, 10);
  const filename = `strategic-thinking-progress-${dateStamp}.json`;
  const json = JSON.stringify(envelope, null, 2);
  const blob = new Blob([json], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  return filename;
}
