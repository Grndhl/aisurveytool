import { createContext, useContext, useState, useCallback } from "react";
import { getSurveys, setSurveys, upsertSurvey, deleteSurvey as deleteSurveyFromStorage } from "@/utils/storage";
import type { Survey } from "@/utils/storage";

type SurveyContextType = {
  surveys: Survey[];
  refresh: () => void;
  saveSurvey: (survey: Survey) => void;
  removeSurvey: (id: string) => void;
};

const SurveyContext = createContext<SurveyContextType | null>(null);

export function SurveyProvider({ children }: { children: React.ReactNode }) {
  const [surveys, setSurveysState] = useState<Survey[]>(() => getSurveys());

  const refresh = useCallback(() => {
    setSurveysState(getSurveys());
  }, []);

  const saveSurvey = useCallback((survey: Survey) => {
    upsertSurvey(survey);
    setSurveysState(getSurveys());
  }, []);

  const removeSurvey = useCallback((id: string) => {
    deleteSurveyFromStorage(id);
    setSurveysState(getSurveys());
  }, []);

  return (
    <SurveyContext.Provider value={{ surveys, refresh, saveSurvey, removeSurvey }}>
      {children}
    </SurveyContext.Provider>
  );
}

// Exported for direct localStorage sync from outside the tree
export function syncSurveys(surveys: Survey[]) {
  setSurveys(surveys);
}

export function useSurveys() {
  const ctx = useContext(SurveyContext);
  if (!ctx) throw new Error("useSurveys must be used within SurveyProvider");
  return ctx;
}
