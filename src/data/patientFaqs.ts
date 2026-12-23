import { FAQS } from "./config";

/**
 * Every question from content/faqs.json (edited from the CRM's Website page), in the CRM's order, for both the FAQ page
 * and its structured data. One still holding a [PLACEHOLDER] is left off until it is filled.
 */
export const PATIENT_FAQS = FAQS.filter(
  (f) => !f.question.includes("[PLACEHOLDER") && !f.answer.includes("[PLACEHOLDER"),
);
