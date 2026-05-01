import { getSurveys, setSurveys } from "./storage";
import type { Survey, Question, Response, SurveyCode } from "./storage";

function uuid(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

function isoDate(daysAgo = 0): string {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return d.toISOString();
}

const preAuditQuestions: Question[] = [
  {
    id: "paq1",
    text: "How would you rate your organization's current documentation practices?",
    type: "likert",
    required: true,
  },
  {
    id: "paq2",
    text: "Which compliance frameworks is your organization currently certified against?",
    type: "multi",
    options: ["ISO 27001", "SOC 2", "GDPR", "NIS2", "None"],
    required: true,
  },
  {
    id: "paq3",
    text: "How many staff members are dedicated to compliance and risk management?",
    type: "single",
    options: ["0", "1–2", "3–5", "6–10", "10+"],
    required: true,
  },
  {
    id: "paq4",
    text: "On a scale of 1–10, how prepared do you feel for the upcoming audit?",
    type: "scale",
    required: true,
  },
  {
    id: "paq5",
    text: "Is there anything specific you'd like the audit team to focus on?",
    type: "text",
    required: false,
  },
];

const digitalMaturityQuestions: Question[] = [
  {
    id: "dmq1",
    text: "Our manufacturing processes are largely automated and data-driven.",
    type: "likert",
    required: true,
  },
  {
    id: "dmq2",
    text: "Which digital technologies are currently deployed on the shop floor?",
    type: "multi",
    options: ["IoT sensors", "MES", "Digital twin", "Predictive maintenance", "AR/VR", "Robotics"],
    required: true,
  },
  {
    id: "dmq3",
    text: "How would you describe your current data integration maturity?",
    type: "single",
    options: [
      "Siloed – no integration",
      "Partial – some systems connected",
      "Integrated – most systems share data",
      "Unified – single source of truth",
    ],
    required: true,
  },
  {
    id: "dmq4",
    text: "Do you have a dedicated digital transformation roadmap?",
    type: "yesno",
    required: true,
  },
];

const aiReadinessQuestions: Question[] = [
  {
    id: "arq1",
    text: "Our leadership team understands the potential business value of AI.",
    type: "likert",
    required: true,
  },
  {
    id: "arq2",
    text: "We have sufficient high-quality, labelled data available for AI training.",
    type: "likert",
    required: true,
  },
  {
    id: "arq3",
    text: "Which AI use cases are you actively exploring?",
    type: "multi",
    options: [
      "Predictive analytics",
      "Process automation (RPA/IPA)",
      "Natural language processing",
      "Computer vision",
      "Generative AI",
      "None yet",
    ],
    required: true,
  },
  {
    id: "arq4",
    text: "On a scale of 1–10, how mature is your data governance framework?",
    type: "scale",
    required: true,
  },
  {
    id: "arq5",
    text: "What is the single biggest barrier to AI adoption in your organisation?",
    type: "text",
    required: false,
  },
];

function mockResponses(code: string, questions: Question[], count: number): Response[] {
  return Array.from({ length: count }, () => {
    const answers: Record<string, unknown> = {};
    for (const q of questions) {
      if (q.type === "likert") {
        answers[q.id] = ["Strongly Agree", "Agree", "Neutral", "Disagree", "Strongly Disagree"][
          Math.floor(Math.random() * 5)
        ];
      } else if (q.type === "single" && q.options) {
        answers[q.id] = q.options[Math.floor(Math.random() * q.options.length)];
      } else if (q.type === "multi" && q.options) {
        answers[q.id] = q.options.filter(() => Math.random() > 0.5);
      } else if (q.type === "scale") {
        answers[q.id] = Math.floor(Math.random() * 10) + 1;
      } else if (q.type === "yesno") {
        answers[q.id] = Math.random() > 0.4 ? "Yes" : "No";
      } else if (q.type === "text") {
        answers[q.id] = "Sample response text from mock respondent.";
      }
    }
    return {
      id: uuid(),
      codeUsed: code,
      answers,
      submittedAt: isoDate(Math.floor(Math.random() * 14)),
    };
  });
}

function makeCodes(domainId: string, prefix: string, questions: Question[]): SurveyCode[] {
  const code1 = `${prefix}-4X9K`;
  const code2 = `${prefix}-R2WP`;
  return [
    {
      code: code1,
      label: `${domainId === "pre-audit" ? "Acme Corp" : domainId === "digital-maturity" ? "NordFab Industries" : "Nexus AI Labs"} — Round 1`,
      createdAt: isoDate(20),
      responses: mockResponses(code1, questions, 3),
    },
    {
      code: code2,
      label: `${domainId === "pre-audit" ? "Acme Corp" : domainId === "digital-maturity" ? "NordFab Industries" : "Nexus AI Labs"} — Round 2`,
      createdAt: isoDate(10),
      responses: mockResponses(code2, questions, 2),
    },
  ];
}

const SEED_SURVEYS: Survey[] = [
  {
    id: "survey-pre-audit",
    title: "Pre-Audit Readiness Check",
    domain: "pre-audit",
    description: "Assess your organisation's preparedness before we begin the formal audit process.",
    questions: preAuditQuestions,
    createdAt: isoDate(21),
    codes: makeCodes("pre-audit", "AUD", preAuditQuestions),
  },
  {
    id: "survey-digital-maturity",
    title: "Manufacturing Digital Maturity",
    domain: "digital-maturity",
    description: "Benchmark your factory's digital transformation progress across key dimensions.",
    questions: digitalMaturityQuestions,
    createdAt: isoDate(15),
    codes: makeCodes("digital-maturity", "DIG", digitalMaturityQuestions),
  },
  {
    id: "survey-ai-readiness",
    title: "AI Readiness Assessment",
    domain: "ai-readiness",
    description: "Evaluate how ready your organisation is to adopt and scale AI solutions.",
    questions: aiReadinessQuestions,
    createdAt: isoDate(7),
    codes: makeCodes("ai-readiness", "AIR", aiReadinessQuestions),
  },
];

export function seedIfEmpty(): void {
  const existing = getSurveys();
  if (existing.length === 0) {
    setSurveys(SEED_SURVEYS);
  }
}
