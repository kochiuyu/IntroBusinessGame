import React, { useEffect } from "react";

interface KeyboardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ShortcutGroup {
  title: string;
  items: Array<{ keys: string[]; description: string }>;
}

const SHORTCUT_GROUPS: ShortcutGroup[] = [
  {
    title: "Global Navigation",
    items: [
      { keys: ["⌘", "K"], description: "Open global course search (or /)" },
      { keys: ["G"], description: "Open interactive glossary & term dictionary" },
      { keys: ["B"], description: "Open Econ & Math Prerequisites & Symbol Decoder" },
      { keys: ["?"], description: "Toggle this keyboard shortcuts panel" },
      { keys: ["["], description: "Go to previous class (Classes 1–12)" },
      { keys: ["]"], description: "Go to next class (Classes 1–12)" },
      { keys: ["Esc"], description: "Close open modal or drawer" },
    ],
  },
  {
    title: "Flashcards & Quizzes",
    items: [
      { keys: ["Space"], description: "Flip active flashcard to reveal answer" },
      { keys: ["1"], description: "Rate flashcard Again (or pick quiz option A)" },
      { keys: ["2"], description: "Rate flashcard Good (or pick quiz option B)" },
      { keys: ["3"], description: "Rate flashcard Mastered (or pick quiz option C)" },
      { keys: ["←", "→"], description: "Move between flashcards or quiz questions" },
    ],
  },
  {
    title: "Classroom Presenter Mode",
    items: [
      { keys: ["→", "Space"], description: "Advance reveal step or next slide" },
      { keys: ["←"], description: "Previous reveal step or slide" },
      { keys: ["N"], description: "Toggle instructor & study notes" },
      { keys: ["F"], description: "Toggle fullscreen presentation" },
      { keys: ["O"], description: "Open slide grid overview" },
    ],
  },
];

export const KeyboardShortcutsModal: React.FC<KeyboardShortcutsModalProps> = ({
  isOpen,
  onClose,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="keyboard-shortcuts-title"
      className="print-hide fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-xs p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-2xl border border-stone-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-7 space-y-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-stone-200/90 dark:border-slate-800 pb-4">
          <div className="space-y-1">
            <h2
              id="keyboard-shortcuts-title"
              className="font-serif text-xl font-semibold text-slate-950 dark:text-slate-50"
            >
              Keyboard Shortcuts
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Navigate classes, drill flashcards, and control presentations without leaving the keyboard.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close keyboard shortcuts"
            className="px-2.5 py-1.5 min-h-[34px] rounded-lg border border-stone-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-300 hover:bg-[#F7F5F0] dark:hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
          >
            Close · Esc
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SHORTCUT_GROUPS.map((group) => (
            <section
              key={group.title}
              className={`space-y-2.5 ${
                group.title === "Classroom Presenter Mode" ? "md:col-span-2" : ""
              }`}
            >
              <h3 className="text-xs font-semibold text-blue-800 dark:text-blue-400">
                {group.title}
              </h3>
              <ul className="divide-y divide-stone-200/80 dark:divide-slate-800 border-t border-b border-stone-200/80 dark:border-slate-800">
                {group.items.map((item) => (
                  <li
                    key={item.description}
                    className="py-2.5 flex items-center justify-between gap-3 text-xs"
                  >
                    <span className="text-slate-700 dark:text-slate-300">
                      {item.description}
                    </span>
                    <span className="flex items-center gap-1 shrink-0">
                      {item.keys.map((k, idx) => (
                        <kbd
                          key={`${k}-${idx}`}
                          className="inline-flex items-center justify-center min-w-[24px] px-1.5 py-0.5 rounded border border-stone-300 dark:border-slate-700 bg-[#F7F5F0] dark:bg-slate-800 font-mono text-[11px] font-semibold text-slate-900 dark:text-slate-100 tabular-nums"
                        >
                          {k}
                        </kbd>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};
