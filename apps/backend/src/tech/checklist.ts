/** Default job checklist. Editable later in the admin; these are working steps, not claims about results. */
export const JOB_CHECKLIST = [
  "Inspected ducts and outlets before starting",
  "Protected the work area and customer property",
  "Cleaned the accessible duct sections",
  "Cleaned supply and return outlets",
  "Checked the result after cleaning",
  "Cleared the work area and removed debris",
];

export interface ChecklistItem {
  label: string;
  done: boolean;
}

export const freshChecklist = (): ChecklistItem[] => JOB_CHECKLIST.map((label) => ({ label, done: false }));

/** Accept only the known labels, in the known order. Technicians can tick items but cannot invent or remove them. */
export function mergeChecklist(current: ChecklistItem[], submitted: ChecklistItem[]): ChecklistItem[] {
  const done = new Map(submitted.map((i) => [i.label, !!i.done]));
  return current.map((i) => ({ label: i.label, done: done.get(i.label) ?? i.done }));
}
