import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import Card from "@/app/_components/ui/Card";
import IconChip from "@/app/_components/ui/IconChip";
import { buttonVariants } from "@/app/_components/ui/Button";
import { CONTACT_EMAIL } from "../constants/legal";
import { SUPPORT_MAILTO } from "../constants/support";

const SupportContactCard = () => (
  <Card
    padding="lg"
    radius="xl"
    className="mt-8 flex flex-col items-center gap-5 text-center md:flex-row md:items-center md:text-left"
  >
    <IconChip icon={faEnvelope} size="lg" />
    <div className="min-w-0 flex-1">
      <h2 className="text-xl font-black text-textPrimary">Email us</h2>
      <p className="mt-1 text-[15px] font-medium leading-relaxed text-textSecondary">
        Having trouble with the app or your subscription? Send a note and we will help. Mentioning your iPhone model
        and what you were doing when it happened helps us fix it faster.
      </p>
      <a
        href={SUPPORT_MAILTO}
        className="mt-2 inline-block break-all font-bold text-primary underline underline-offset-2 hover:text-primaryPressed"
      >
        {CONTACT_EMAIL}
      </a>
    </div>
    <a href={SUPPORT_MAILTO} className={buttonVariants({ size: "md", className: "shrink-0" })}>
      Send an email
    </a>
  </Card>
);

export default SupportContactCard;
