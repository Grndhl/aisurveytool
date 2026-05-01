export type QuestionType =
  | "likert"
  | "single"
  | "multi"
  | "text"
  | "scale"
  | "yesno";

export type Question = {
  id: string;
  text: string;
  type: QuestionType;
  options?: string[];
  required: boolean;
};

export type Response = {
  id: string;
  codeUsed: string;
  answers: Record<string, unknown>;
  submittedAt: string;
};

export type SurveyCode = {
  code: string;
  label: string;
  createdAt: string;
  responses: Response[];
};

export type Survey = {
  id: string;
  title: string;
  domain: string;
  description: string;
  questions: Question[];
  createdAt: string;
  codes: SurveyCode[];
};

const SURVEYS_KEY = "nnit_surveys";
const SESSION_KEY = "nnit_admin_session";

export function getSurveys(): Survey[] {
  try {
    const raw = localStorage.getItem(SURVEYS_KEY);
    return raw ? (JSON.parse(raw) as Survey[]) : [];
  } catch {
    return [];
  }
}

export function setSurveys(surveys: Survey[]): void {
  localStorage.setItem(SURVEYS_KEY, JSON.stringify(surveys));
}

export function getSurveyById(id: string): Survey | undefined {
  return getSurveys().find((s) => s.id === id);
}

export function upsertSurvey(survey: Survey): void {
  const surveys = getSurveys();
  const idx = surveys.findIndex((s) => s.id === survey.id);
  if (idx >= 0) {
    surveys[idx] = survey;
  } else {
    surveys.push(survey);
  }
  setSurveys(surveys);
}

export function deleteSurvey(id: string): void {
  setSurveys(getSurveys().filter((s) => s.id !== id));
}

export function getSurveyByCode(code: string): { survey: Survey; surveyCode: SurveyCode } | undefined {
  for (const survey of getSurveys()) {
    const surveyCode = survey.codes.find((c) => c.code === code);
    if (surveyCode) return { survey, surveyCode };
  }
  return undefined;
}

export function addResponseToCode(code: string, response: Response): void {
  const surveys = getSurveys();
  for (const survey of surveys) {
    const surveyCode = survey.codes.find((c) => c.code === code);
    if (surveyCode) {
      surveyCode.responses.push(response);
      setSurveys(surveys);
      return;
    }
  }
}

export function getAdminSession(): boolean {
  return sessionStorage.getItem(SESSION_KEY) === "true";
}

export function setAdminSession(authenticated: boolean): void {
  if (authenticated) {
    sessionStorage.setItem(SESSION_KEY, "true");
  } else {
    sessionStorage.removeItem(SESSION_KEY);
  }
}
