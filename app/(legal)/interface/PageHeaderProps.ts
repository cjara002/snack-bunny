import type { ReactNode } from "react";

export interface PageHeaderProps {
  /** Small label above the title, e.g. "Legal" or "Support". */
  eyebrow: string;
  title: string;
  /** Line(s) under the title, such as an effective date or a lede. */
  children?: ReactNode;
}
