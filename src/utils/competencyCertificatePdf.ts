import type { jsPDF } from "jspdf";
import type {
  BadgeCategory,
  BadgeHistoryRecord,
  EvaluatedCompetencyBadge,
} from "../data/competencyBadges";

export interface CertificateExportOptions {
  recipientName: string;
  recipientSubtitle?: string;
  rankLabel: string;
  rankSummary: string;
  totalPoints: number;
  maxPoints: number;
  completionPct: number;
  badges: EvaluatedCompetencyBadge[];
  badgeHistory?: Record<string, BadgeHistoryRecord>;
  issuedDate?: Date;
}

const ACCENT_RGB: Record<
  EvaluatedCompetencyBadge["accent"],
  { main: [number, number, number]; tint: [number, number, number] }
> = {
  blue: { main: [29, 78, 216], tint: [239, 246, 255] },
  emerald: { main: [4, 120, 87], tint: [236, 253, 245] },
  amber: { main: [180, 83, 9], tint: [255, 251, 235] },
  indigo: { main: [67, 56, 202], tint: [238, 242, 255] },
};

const CATEGORY_PRIORITY: Record<BadgeCategory, number> = {
  "Core Pillars": 0,
  "Exam & Phase Honors": 1,
  "Weekly Milestones": 2,
  "Quiz Mastery": 3,
};

/** Deterministic short verification hash for certificate credential ID */
export function buildCredentialId(
  recipientName: string,
  earnedIds: string[],
  date: Date
): string {
  const seed = `${recipientName.trim().toLowerCase()}|${earnedIds.join(",")}|${date.getFullYear()}`;
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const code = (hash >>> 0).toString(36).toUpperCase().padStart(6, "0").slice(0, 6);
  return `GTBS-${date.getFullYear()}-${String(earnedIds.length).padStart(2, "0")}B-${code}`;
}

function formatIssueDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function formatShortDate(iso?: string): string {
  if (!iso) return "Verified";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "Verified";
  return d.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function drawExecutiveSeal(
  doc: jsPDF,
  cx: number,
  cy: number,
  rankLabel: string,
  earnedCount: number,
  totalCount: number
) {
  // Subtle outer scalloped gold ring
  doc.setDrawColor(180, 134, 45);
  doc.setFillColor(254, 252, 244);
  doc.setLineWidth(0.9);
  doc.circle(cx, cy, 17.5, "FD");

  // Inner navy precision ring
  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.45);
  doc.circle(cx, cy, 14.8, "S");

  // Fine inner gold hairline
  doc.setDrawColor(217, 175, 84);
  doc.setLineWidth(0.25);
  doc.circle(cx, cy, 13.3, "S");

  // Top & bottom arc ticks
  doc.setFillColor(180, 134, 45);
  for (let i = 0; i < 12; i++) {
    const angle = (i * Math.PI) / 6;
    const tx = cx + Math.cos(angle) * 16.1;
    const ty = cy + Math.sin(angle) * 16.1;
    doc.circle(tx, ty, 0.45, "F");
  }

  // Center text inside seal
  doc.setTextColor(180, 83, 9);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(6.2);
  doc.text("VERIFIED", cx, cy - 5.2, { align: "center" });

  doc.setTextColor(15, 23, 42);
  doc.setFont("times", "bold");
  doc.setFontSize(12.5);
  doc.text(`${earnedCount}/${totalCount}`, cx, cy + 1.2, { align: "center" });

  doc.setTextColor(71, 85, 105);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(5.5);
  const shortRank = rankLabel.length > 18 ? rankLabel.slice(0, 17) + "…" : rankLabel;
  doc.text(shortRank.toUpperCase(), cx, cy + 6.4, { align: "center" });
}

function drawPageFrame(doc: jsPDF, pageW: number, pageH: number) {
  // Warm ivory-white background tint for premium certificate presence
  doc.setFillColor(253, 253, 251);
  doc.rect(0, 0, pageW, pageH, "F");

  // Top dark executive navy header accent bar
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, pageW, 5.5, "F");
  doc.setFillColor(180, 134, 45);
  doc.rect(0, 5.5, pageW, 1.1, "F");

  // Outer frame border
  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.75);
  doc.rect(10, 11.5, pageW - 20, pageH - 21.5);

  // Inner refined border
  doc.setDrawColor(180, 134, 45);
  doc.setLineWidth(0.35);
  doc.rect(12.4, 13.9, pageW - 24.8, pageH - 26.3);

  // Corner architectural L-accents
  const c = 5.5;
  doc.setDrawColor(29, 78, 216);
  doc.setLineWidth(0.7);
  // Top-left
  doc.line(12.4, 13.9 + c, 12.4, 13.9);
  doc.line(12.4, 13.9, 12.4 + c, 13.9);
  // Top-right
  doc.line(pageW - 12.4 - c, 13.9, pageW - 12.4, 13.9);
  doc.line(pageW - 12.4, 13.9, pageW - 12.4, 13.9 + c);
  // Bottom-left
  doc.line(12.4, pageH - 12.4 - c, 12.4, pageH - 12.4);
  doc.line(12.4, pageH - 12.4, 12.4 + c, pageH - 12.4);
  // Bottom-right
  doc.line(pageW - 12.4 - c, pageH - 12.4, pageW - 12.4, pageH - 12.4);
  doc.line(pageW - 12.4, pageH - 12.4 - c, pageW - 12.4, pageH - 12.4);
}

/**
 * Generates and triggers an immediate download of a crisp, vector-rendered
 * high-resolution Landscape A4 PDF Certificate showcasing the student's earned
 * Strategic Competency badges, executive rank, and verification ID for LinkedIn.
 */
export async function downloadStrategicCompetencyCertificatePdf(
  options: CertificateExportOptions
): Promise<{ filename: string; credentialId: string; pageCount: number }> {
  const {
    recipientName,
    recipientSubtitle,
    rankLabel,
    totalPoints,
    maxPoints,
    completionPct,
    badges,
    badgeHistory = {},
    issuedDate = new Date(),
  } = options;

  const cleanName = recipientName.trim() || "Executive Participant";
  const earnedBadges = badges
    .filter((b) => b.earned)
    .sort((a, b) => {
      if (a.mastered !== b.mastered) return a.mastered ? -1 : 1;
      const catDiff = CATEGORY_PRIORITY[a.category] - CATEGORY_PRIORITY[b.category];
      if (catDiff !== 0) return catDiff;
      return a.title.localeCompare(b.title);
    });

  const masteredCount = earnedBadges.filter((b) => b.mastered).length;
  const credentialId = buildCredentialId(
    cleanName,
    earnedBadges.map((b) => b.id),
    issuedDate
  );

  // A4 Landscape (297 x 210 mm) — crisp 1.414 aspect ratio ideal for LinkedIn media & PDFs
  const { jsPDF: JsPdfCtor } = await import("jspdf");
  const doc = new JsPdfCtor({
    orientation: "landscape",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();

  // =========================================================================
  // PAGE 1: EXECUTIVE CERTIFICATE OF STRATEGIC COMPETENCY
  // =========================================================================
  drawPageFrame(doc, pageW, pageH);

  // Institutional Kicker
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(29, 78, 216);
  doc.text("GAME THEORY FOR BUSINESS STRATEGY", pageW / 2, 23.5, {
    align: "center",
  });

  // Main Certificate Title
  doc.setFont("times", "bold");
  doc.setFontSize(25);
  doc.setTextColor(15, 23, 42);
  doc.text("Certificate of Strategic Competency", pageW / 2, 34, { align: "center" });

  // Gold dividing rule
  doc.setDrawColor(180, 134, 45);
  doc.setLineWidth(0.5);
  doc.line(pageW / 2 - 42, 37.8, pageW / 2 + 42, 37.8);

  // Presentation line
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text("This credential certifies that", pageW / 2, 44.5, { align: "center" });

  // Recipient Name (Hero Serif)
  doc.setFont("times", "bold");
  doc.setFontSize(24);
  doc.setTextColor(15, 23, 42);
  doc.text(cleanName, pageW / 2, 54.5, { align: "center" });

  // Optional Recipient Subtitle / Role
  let cursorY = 58.8;
  if (recipientSubtitle && recipientSubtitle.trim().length > 0) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9.5);
    doc.setTextColor(100, 116, 139);
    doc.text(recipientSubtitle.trim(), pageW / 2, cursorY, { align: "center" });
    cursorY += 5.4;
  } else {
    cursorY += 1.2;
  }

  // Achievement Statement
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9.5);
  doc.setTextColor(51, 65, 85);
  const achievementLine =
    earnedBadges.length > 0
      ? `has demonstrated verified proficiency in interactive decision-making, equilibrium analysis, and mechanism design, achieving the standing of ${rankLabel} with ${earnedBadges.length} of ${badges.length} Strategic Competency badges earned.`
      : `is actively enrolled in the Strategic Competency curriculum for Game Theory for Business Strategy (${rankLabel} standing).`;
  const wrappedStatement = doc.splitTextToSize(achievementLine, 212);
  doc.text(wrappedStatement, pageW / 2, cursorY + 1.2, { align: "center", lineHeightFactor: 1.4 });

  // Executive Standing Metrics Strip (4 clean metric cells)
  const stripY = cursorY + wrappedStatement.length * 4.6 + 4.5;
  const stripX = 22;
  const stripW = pageW - 44;
  const stripH = 17.5;

  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.35);
  doc.roundedRect(stripX, stripY, stripW, stripH, 2.2, 2.2, "FD");

  const metricCols = [
    { label: "EXECUTIVE RANK", value: rankLabel, accent: [29, 78, 216] as [number, number, number] },
    {
      label: "BADGES EARNED",
      value: `${earnedBadges.length} / ${badges.length}`,
      accent: [4, 120, 87] as [number, number, number],
    },
    {
      label: "STRATEGIC SCORE",
      value: `${totalPoints.toLocaleString()} / ${maxPoints.toLocaleString()} pts`,
      accent: [15, 23, 42] as [number, number, number],
    },
    {
      label: "CURRICULUM MASTERY",
      value:
        masteredCount > 0
          ? `${completionPct}% · ${masteredCount} Mastered`
          : `${completionPct}% Complete`,
      accent: [180, 83, 9] as [number, number, number],
    },
  ];

  const colW = stripW / metricCols.length;
  metricCols.forEach((col, i) => {
    const cx = stripX + colW * i + colW / 2;
    if (i > 0) {
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.25);
      doc.line(stripX + colW * i, stripY + 3.2, stripX + colW * i, stripY + stripH - 3.2);
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(6.5);
    doc.setTextColor(100, 116, 139);
    doc.text(col.label, cx, stripY + 6.2, { align: "center" });

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10.5);
    doc.setTextColor(col.accent[0], col.accent[1], col.accent[2]);
    doc.text(col.value, cx, stripY + 13.2, { align: "center" });
  });

  // Earned Strategic Competency Badges Section
  const sectionY = stripY + stripH + 7.5;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.2);
  doc.setTextColor(15, 23, 42);
  const maxShowcaseBadges = 12;
  const showcaseBadges = earnedBadges.slice(0, maxShowcaseBadges);
  const hasMoreBadges = earnedBadges.length > maxShowcaseBadges;

  const showcaseTitle =
    earnedBadges.length === 0
      ? "STRATEGIC COMPETENCY TRACKS (IN PROGRESS)"
      : hasMoreBadges
        ? `HIGHLIGHTED EARNED STRATEGIC COMPETENCY BADGES (${showcaseBadges.length} OF ${earnedBadges.length} — COMPLETE TRANSCRIPT ON PAGE 2)`
        : `VERIFIED EARNED STRATEGIC COMPETENCY BADGES (${earnedBadges.length})`;
  doc.text(showcaseTitle, stripX, sectionY);

  const gridTopY = sectionY + 3.2;
  const cols = 4;
  const gapX = 3.5;
  const gapY = 3.2;
  const cardW = (stripW - gapX * (cols - 1)) / cols;
  const cardH = 15.8;

  if (showcaseBadges.length > 0) {
    showcaseBadges.forEach((badge, idx) => {
      const colIdx = idx % cols;
      const rowIdx = Math.floor(idx / cols);
      const x = stripX + colIdx * (cardW + gapX);
      const y = gridTopY + rowIdx * (cardH + gapY);
      const palette = ACCENT_RGB[badge.accent] ?? ACCENT_RGB.blue;

      // Badge card background & crisp border
      doc.setFillColor(palette.tint[0], palette.tint[1], palette.tint[2]);
      doc.setDrawColor(palette.main[0], palette.main[1], palette.main[2]);
      doc.setLineWidth(0.32);
      doc.roundedRect(x, y, cardW, cardH, 1.8, 1.8, "FD");

      // Left vertical accent stripe
      doc.setFillColor(palette.main[0], palette.main[1], palette.main[2]);
      doc.rect(x, y + 1.2, 1.6, cardH - 2.4, "F");

      // Status marker top-right
      doc.setFont("helvetica", "bold");
      doc.setFontSize(5.5);
      doc.setTextColor(palette.main[0], palette.main[1], palette.main[2]);
      doc.text(badge.mastered ? "★ MASTERED" : "✓ EARNED", x + cardW - 2.4, y + 4.4, {
        align: "right",
      });

      // Badge domain kicker
      doc.setFont("helvetica", "bold");
      doc.setFontSize(5.8);
      doc.setTextColor(71, 85, 105);
      const trimmedDomain =
        badge.domain.length > 22 ? badge.domain.slice(0, 21) + "…" : badge.domain;
      doc.text(trimmedDomain, x + 3.6, y + 4.4);

      // Badge title
      doc.setFont("times", "bold");
      doc.setFontSize(8.4);
      doc.setTextColor(15, 23, 42);
      const titleLines = doc.splitTextToSize(badge.title, cardW - 6.2).slice(0, 2);
      doc.text(titleLines, x + 3.6, y + 8.8, { lineHeightFactor: 1.18 });

      // Category caption
      doc.setFont("helvetica", "normal");
      doc.setFontSize(5.6);
      doc.setTextColor(100, 116, 139);
      doc.text(badge.category, x + 3.6, y + cardH - 2.0);
    });
  } else {
    // Starter curriculum overview box when 0 badges are earned yet
    doc.setFillColor(248, 250, 252);
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.3);
    doc.roundedRect(stripX, gridTopY, stripW, 38, 2, 2, "FD");

    doc.setFont("times", "bold");
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text("40 Strategic Competency Badges Ready to Unlock", pageW / 2, gridTopY + 13, {
      align: "center",
    });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    doc.text(
      "Complete weekly modules, interactive simulations, and strategy quizzes across Weeks 0–11 to populate this certificate with verified badges.",
      pageW / 2,
      gridTopY + 21,
      { align: "center", maxWidth: 200 }
    );
  }

  // Bottom Verification & Signature Footer
  const footerY = pageH - 28;
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.3);
  doc.line(22, footerY - 6, pageW - 22, footerY - 6);

  // Left: Instructor Signature Block
  doc.setFont("times", "italic");
  doc.setFontSize(13.5);
  doc.setTextColor(15, 23, 42);
  doc.text("Chiu Yu Ko", 48, footerY + 2.5, { align: "center" });

  doc.setDrawColor(148, 163, 184);
  doc.setLineWidth(0.3);
  doc.line(24, footerY + 4.8, 72, footerY + 4.8);

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7.2);
  doc.setTextColor(15, 23, 42);
  doc.text("Prof. Chiu Yu Ko", 48, footerY + 8.8, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(6.6);
  doc.setTextColor(100, 116, 139);
  doc.text("Course Instructor", 48, footerY + 12.2, { align: "center" });

  // Center: Official Vector Competency Seal
  drawExecutiveSeal(doc, pageW / 2, footerY + 3.2, rankLabel, earnedBadges.length, badges.length);

  // Right: Issue Date & Verification Credential ID
  const rightX = pageW - 24;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(7);
  doc.setTextColor(100, 116, 139);
  doc.text("DATE ISSUED", rightX, footerY - 0.5, { align: "right" });
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.8);
  doc.setTextColor(15, 23, 42);
  doc.text(formatIssueDate(issuedDate), rightX, footerY + 4.0, { align: "right" });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(7);
  doc.setTextColor(100, 116, 139);
  doc.text("CREDENTIAL ID", rightX, footerY + 8.6, { align: "right" });
  doc.setFont("courier", "bold");
  doc.setFontSize(8);
  doc.setTextColor(29, 78, 216);
  doc.text(credentialId, rightX, footerY + 12.4, { align: "right" });

  // =========================================================================
  // PAGE 2+: COMPLETE VERIFIED COMPETENCY TRANSCRIPT (WHEN > 12 EARNED BADGES)
  // =========================================================================
  if (hasMoreBadges) {
    const badgesPerTranscriptPage = 28; // 2 columns x 14 rows
    for (let offset = 0; offset < earnedBadges.length; offset += badgesPerTranscriptPage) {
      doc.addPage("a4", "landscape");
      drawPageFrame(doc, pageW, pageH);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(8);
      doc.setTextColor(29, 78, 216);
      doc.text(
        "OFFICIAL COMPETENCY TRANSCRIPT  ·  GAME THEORY FOR BUSINESS STRATEGY",
        22,
        22.5
      );

      doc.setFont("times", "bold");
      doc.setFontSize(17);
      doc.setTextColor(15, 23, 42);
      doc.text(`${cleanName} — Earned Strategic Competency Dossier`, 22, 30.5);

      doc.setFont("courier", "bold");
      doc.setFontSize(8);
      doc.setTextColor(71, 85, 105);
      doc.text(
        `${credentialId}  ·  ${earnedBadges.length}/${badges.length} Badges  ·  ${rankLabel}`,
        pageW - 22,
        30.5,
        { align: "right" }
      );

      doc.setDrawColor(180, 134, 45);
      doc.setLineWidth(0.4);
      doc.line(22, 34, pageW - 22, 34);

      const pageSlice = earnedBadges.slice(offset, offset + badgesPerTranscriptPage);
      const colWidth = (pageW - 44 - 6) / 2;
      const rowHeight = 10.2;
      const startY = 39;

      pageSlice.forEach((badge, i) => {
        const isRightCol = i >= 14;
        const row = isRightCol ? i - 14 : i;
        const x = isRightCol ? 22 + colWidth + 6 : 22;
        const y = startY + row * rowHeight;
        const palette = ACCENT_RGB[badge.accent] ?? ACCENT_RGB.blue;
        const record = badgeHistory[badge.id];

        if (row % 2 === 0) {
          doc.setFillColor(248, 250, 252);
          doc.rect(x, y, colWidth, rowHeight - 1, "F");
        }

        // Colored bullet bar
        doc.setFillColor(palette.main[0], palette.main[1], palette.main[2]);
        doc.rect(x, y + 1.2, 1.4, rowHeight - 3.4, "F");

        // Badge number & title
        doc.setFont("helvetica", "bold");
        doc.setFontSize(8);
        doc.setTextColor(15, 23, 42);
        const label = `${String(offset + i + 1).padStart(2, "0")}. ${badge.title}`;
        doc.text(label.length > 42 ? label.slice(0, 41) + "…" : label, x + 3.4, y + 4.4);

        // Domain & category subtitle
        doc.setFont("helvetica", "normal");
        doc.setFontSize(6.6);
        doc.setTextColor(100, 116, 139);
        doc.text(`${badge.category} · ${badge.domain}`, x + 3.4, y + 7.9);

        // Right side: status + unlock date
        doc.setFont("helvetica", "bold");
        doc.setFontSize(6.6);
        doc.setTextColor(palette.main[0], palette.main[1], palette.main[2]);
        doc.text(badge.mastered ? "★ MASTERED" : "✓ EARNED", x + colWidth - 2.2, y + 4.4, {
          align: "right",
        });

        doc.setFont("helvetica", "normal");
        doc.setFontSize(6.2);
        doc.setTextColor(100, 116, 139);
        doc.text(formatShortDate(record?.earnedAt), x + colWidth - 2.2, y + 7.9, {
          align: "right",
        });
      });

      // Transcript Footer
      doc.setFont("helvetica", "normal");
      doc.setFontSize(7.2);
      doc.setTextColor(100, 116, 139);
      doc.text(
        `Game Theory for Business Strategy · Issued ${formatIssueDate(issuedDate)} · Verified Strategic Competency Transcript`,
        pageW / 2,
        pageH - 16.5,
        { align: "center" }
      );
    }
  }

  const safeFileNameSlug = cleanName
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  const filename = `Strategic-Competency-Certificate-${safeFileNameSlug || "Executive"}.pdf`;

  doc.save(filename);

  return {
    filename,
    credentialId,
    pageCount: doc.getNumberOfPages(),
  };
}
