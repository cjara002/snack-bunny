import Link from "next/link";
import type { SupportFaq } from "../interface/SupportFaq";
import { CONTACT_EMAIL } from "./legal";

export const SUPPORT_MAILTO = `mailto:${CONTACT_EMAIL}?subject=SnackBunny%20support`;

const EmailLink = () => <a href={SUPPORT_MAILTO}>{CONTACT_EMAIL}</a>;

// Answers must stay consistent with the Terms of Use and Privacy Policy.
export const SUPPORT_FAQS: SupportFaq[] = [
  {
    id: "restore-purchase",
    question: "How do I restore my purchase?",
    answer: (
      <>
        <p>
          SnackBunny Pro is tied to the Apple ID you subscribed with. Make sure your iPhone is signed in to the App
          Store with that same Apple ID, then open SnackBunny, go to Settings, and tap <strong>Restore Purchases</strong>.
        </p>
        <p>
          If Pro still does not show up, email us at <EmailLink /> with the date you subscribed and we will sort it
          out.
        </p>
      </>
    ),
  },
  {
    id: "cancel-subscription",
    question: "How do I cancel my subscription?",
    answer: (
      <p>
        Subscriptions are managed by Apple. On your iPhone, open Settings, tap your name, then{" "}
        <strong>Subscriptions</strong>, and choose SnackBunny. Cancel at least 24 hours before your renewal date to
        avoid being charged for the next period. Deleting the app does not cancel your subscription.
      </p>
    ),
  },
  {
    id: "refund",
    question: "Can I get a refund?",
    answer: (
      <p>
        Payments go through the App Store, so refunds are handled by Apple under its policies. You can request one at{" "}
        <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener noreferrer">
          reportaproblem.apple.com
        </a>
        .
      </p>
    ),
  },
  {
    id: "another-device",
    question: "How do I use SnackBunny on another device?",
    answer: (
      <p>
        SnackBunny creates an account for you without an email. To use it on another device, add an email address to
        your account in Settings, then sign in with that same email on the new device. Your bunny, logs, and reminders
        will sync across.
      </p>
    ),
  },
  {
    id: "pro-ends",
    question: "What happens to my data if my subscription ends?",
    answer: (
      <p>
        Your data stays. Pro features, such as custom reminders, pause until you subscribe again, and everything picks
        up where you left off.
      </p>
    ),
  },
  {
    id: "delete-data",
    question: "How do I delete my data?",
    answer: (
      <>
        <p>
          Open SnackBunny, go to Settings, and choose <strong>Delete Account</strong>. This permanently removes your
          account, profile, logs, and reminders. It cannot be undone.
        </p>
        <p>
          Deleting your account does not cancel an active subscription, so cancel that in your Apple account settings
          first. If you would rather we handle it, email us at <EmailLink /> from the address on your account. See
          our <Link href="/privacy#your-rights">Privacy Policy</Link> for more on your rights.
        </p>
      </>
    ),
  },
  {
    id: "leave-waitlist",
    question: "How do I leave the waitlist?",
    answer: (
      <p>
        Email us at <EmailLink /> from the address you signed up with and we will remove it.
      </p>
    ),
  },
];
