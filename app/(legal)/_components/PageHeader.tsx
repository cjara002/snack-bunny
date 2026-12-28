import Badge from "@/app/_components/ui/Badge";
import type { PageHeaderProps } from "../interface/PageHeaderProps";

// Title block shared by the legal documents and the support page.
const PageHeader = ({ eyebrow, title, children }: PageHeaderProps) => (
  <header className="text-center md:text-left">
    <Badge tone="brand" size="sm" className="uppercase tracking-widest">
      {eyebrow}
    </Badge>
    <h1 className="mt-4 text-[clamp(34px,7vw,48px)] font-black leading-[1.05] tracking-tight text-textPrimary">
      {title}
    </h1>
    {children}
  </header>
);

export default PageHeader;
