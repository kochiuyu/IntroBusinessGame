import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

const HIGHLIGHTS_STORAGE_KEY = "gtbs_glossary_highlights_v1";

export interface GlossaryDictionaryContextValue {
  isOpen: boolean;
  activeTermId: string | null;
  searchSeed: string;
  highlightsEnabled: boolean;
  openTermOverlay: (termId: string) => void;
  openDictionary: (initialQuery?: string) => void;
  closeOverlay: () => void;
  setActiveTermId: (termId: string | null) => void;
  setHighlightsEnabled: (enabled: boolean) => void;
  toggleHighlights: () => void;
  navigateToWeek?: (weekId: number, subTab?: "notes" | "simulator" | "exercise") => void;
}

const GlossaryDictionaryContext = createContext<GlossaryDictionaryContextValue | null>(null);

interface GlossaryDictionaryProviderProps {
  children: React.ReactNode;
  onNavigateToWeek?: (weekId: number, subTab?: "notes" | "simulator" | "exercise") => void;
  onAnnouncement?: (msg: string) => void;
}

export const GlossaryDictionaryProvider: React.FC<GlossaryDictionaryProviderProps> = ({
  children,
  onNavigateToWeek,
  onAnnouncement,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTermId, setActiveTermId] = useState<string | null>(null);
  const [searchSeed, setSearchSeed] = useState("");
  const [highlightsEnabled, setHighlightsEnabledState] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(HIGHLIGHTS_STORAGE_KEY);
      if (saved === "false") return false;
    } catch {
      // Ignore storage read failures
    }
    return true;
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(HIGHLIGHTS_STORAGE_KEY, String(highlightsEnabled));
    } catch {
      // Ignore storage write failures
    }
  }, [highlightsEnabled]);

  const openTermOverlay = useCallback(
    (termId: string) => {
      setSearchSeed("");
      setActiveTermId(termId);
      setIsOpen(true);
      onAnnouncement?.("Opened term dictionary with mathematical derivation and business context.");
    },
    [onAnnouncement]
  );

  const openDictionary = useCallback(
    (initialQuery = "") => {
      setSearchSeed(initialQuery);
      setIsOpen(true);
      onAnnouncement?.("Opened interactive course glossary and term dictionary.");
    },
    [onAnnouncement]
  );

  const closeOverlay = useCallback(() => {
    setIsOpen(false);
  }, []);

  const setHighlightsEnabled = useCallback(
    (enabled: boolean) => {
      setHighlightsEnabledState(enabled);
      onAnnouncement?.(
        enabled
          ? "Automatic glossary term highlighting enabled."
          : "Automatic glossary term highlighting paused."
      );
    },
    [onAnnouncement]
  );

  const toggleHighlights = useCallback(() => {
    setHighlightsEnabledState((prev) => {
      const next = !prev;
      onAnnouncement?.(
        next
          ? "Automatic glossary term highlighting enabled."
          : "Automatic glossary term highlighting paused."
      );
      return next;
    });
  }, [onAnnouncement]);

  const value = useMemo<GlossaryDictionaryContextValue>(
    () => ({
      isOpen,
      activeTermId,
      searchSeed,
      highlightsEnabled,
      openTermOverlay,
      openDictionary,
      closeOverlay,
      setActiveTermId,
      setHighlightsEnabled,
      toggleHighlights,
      navigateToWeek: onNavigateToWeek,
    }),
    [
      isOpen,
      activeTermId,
      searchSeed,
      highlightsEnabled,
      openTermOverlay,
      openDictionary,
      closeOverlay,
      setHighlightsEnabled,
      toggleHighlights,
      onNavigateToWeek,
    ]
  );

  return (
    <GlossaryDictionaryContext.Provider value={value}>
      {children}
    </GlossaryDictionaryContext.Provider>
  );
};

export function useGlossaryDictionary(): GlossaryDictionaryContextValue | null {
  return useContext(GlossaryDictionaryContext);
}
