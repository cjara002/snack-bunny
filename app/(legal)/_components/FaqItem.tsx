import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown } from "@fortawesome/free-solid-svg-icons";
import { cardVariants } from "@/app/_components/ui/Card";
import { LEGAL_PROSE } from "./LegalDocument";
import type { SupportFaq } from "../interface/SupportFaq";

// Native <details> so the accordion works without client JavaScript.
const FaqItem = ({ id, question, answer }: SupportFaq) => (
  <details id={id} className={cardVariants({ padding: "none", radius: "lg", className: "group scroll-mt-28" })}>
    <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left text-base font-extrabold text-textPrimary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary md:px-6 md:text-lg [&::-webkit-details-marker]:hidden">
      {question}
      <FontAwesomeIcon
        icon={faChevronDown}
        aria-hidden="true"
        className="shrink-0 text-sm text-textMuted transition-transform duration-200 group-open:rotate-180"
      />
    </summary>
    <div className={`px-5 pb-5 md:px-6 [&>p:first-child]:mt-0 ${LEGAL_PROSE}`}>{answer}</div>
  </details>
);

export default FaqItem;
