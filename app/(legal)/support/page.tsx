import type { Metadata } from "next";
import PageHeader from "../_components/PageHeader";
import SupportContactCard from "../_components/SupportContactCard";
import FaqItem from "../_components/FaqItem";
import { SUPPORT_FAQS } from "../constants/support";
import type { SupportFaq } from "../interface/SupportFaq";

export const metadata: Metadata = {
  title: "Support | SnackBunny",
  description: "Get help with SnackBunny: contact support and answers to common questions.",
};

const renderFaq = (faq: SupportFaq) => <FaqItem key={faq.id} {...faq} />;

export default function SupportPage() {
  return (
    <article>
      <PageHeader eyebrow="Support" title="How can we help?">
        <p className="mt-3 text-lg font-semibold leading-relaxed text-textMuted">
          Reach out any time, or check the answers to common questions below.
        </p>
      </PageHeader>

      <SupportContactCard />

      <section aria-labelledby="faq-heading" className="mt-12">
        <h2 id="faq-heading" className="text-center text-2xl font-black text-textPrimary md:text-left md:text-3xl">
          Frequently asked questions
        </h2>
        <div className="mt-5 space-y-3">{SUPPORT_FAQS.map(renderFaq)}</div>
      </section>
    </article>
  );
}
