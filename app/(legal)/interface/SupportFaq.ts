import type { ReactNode } from "react";

export interface SupportFaq {
  /** Anchor id, so a question can be linked to directly, e.g. /support#restore-purchase. */
  id: string;
  question: string;
  answer: ReactNode;
}
