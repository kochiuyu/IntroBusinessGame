/**
 * Centralized curriculum session labeling helpers.
 *
 * Internal module IDs stay 0..11 so persisted localStorage progress,
 * quiz/mistake bank keys, and previously exported JSON backups remain
 * 100% backwards-compatible, while every user-facing label, badge,
 * slide footer, and exported filename renders as Class 1..Class 12 (C1..C12).
 */

export function getClassNumber(moduleId: number): number {
  return moduleId + 1;
}

export function formatClassLabel(moduleId: number): string {
  return `Class ${getClassNumber(moduleId)}`;
}

export function formatClassShort(moduleId: number): string {
  return `C${getClassNumber(moduleId)}`;
}

export function formatClassPadded(moduleId: number): string {
  return String(getClassNumber(moduleId)).padStart(2, "0");
}

export function formatClassFileSlug(moduleId: number): string {
  return `Class-${formatClassPadded(moduleId)}`;
}

export function formatClassRange(moduleIds: number[]): string {
  if (moduleIds.length === 0) return "";
  const sorted = [...moduleIds].sort((a, b) => a - b);
  const first = formatClassShort(sorted[0]);
  const last = formatClassShort(sorted[sorted.length - 1]);
  return sorted.length === 1 || first === last ? first : `${first}–${last}`;
}

export function stripLeadingModulePrefix(title: string): string {
  return title.replace(/^(?:Week|Class)\s+\d+\s*[:·–—-]\s*/i, "").trim();
}
