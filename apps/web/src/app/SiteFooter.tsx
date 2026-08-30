import { useState, type FormEvent } from "react";
import { Btn, Input, LogoMark } from "@succor/ui";
import { newsletterSubscriptionSchema } from "@succor/content-schema";
import styles from "./SiteFooter.module.css";

function NewsletterForm() {
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    const result = newsletterSubscriptionSchema.safeParse({ email });
    if (!result.success) {
      setError("Enter a valid email");
      return;
    }
    setError(null);
    setSubscribed(true);
  }

  return (
    <>
      <form className={styles.newsletterForm} onSubmit={onSubmit}>
        <Input
          type="email"
          name="email"
          placeholder="you@example.com"
          aria-label="Email address"
          required
        />
        <Btn type="submit" variant="secondary">
          Subscribe
        </Btn>
      </form>
      <span className={styles.newsletterNote}>
        {error ?? (subscribed ? "You are on the list." : "")}
      </span>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <div className={styles.brandRow}>
              <LogoMark size={34} />
              <span className={styles.brandName}>
                <b>SUCCOR</b>
                <span>INNOVATIONS LIMITED</span>
              </span>
            </div>
            <p className={styles.tagline}>
              Technology that truly cares. Lusaka, Zambia.
            </p>
          </div>

          <div>
            <h4 className={styles.colTitle}>Services</h4>
            <div className={styles.linkList}>
              <a href="#services">Software &amp; web</a>
              <a href="#services">Mobile apps</a>
              <a href="#services">Photo &amp; video</a>
              <a href="#services">Branding</a>
              <a href="#services">IT support</a>
            </div>
          </div>

          <div>
            <h4 className={styles.colTitle}>Company</h4>
            <div className={styles.linkList}>
              <a href="#work">Selected work</a>
              <a href="#process">How we work</a>
              <a href="#engagements">Engagements</a>
              <a href="#faq">FAQ</a>
              <a href="#contact">Contact</a>
            </div>
          </div>

          <div>
            <h4 className={styles.colTitle}>Get the quarterly note</h4>
            <p className={styles.newsletterDek}>
              What we shipped and what we learned. Four times a year, no
              more.
            </p>
            <NewsletterForm />
          </div>
        </div>

        <div className={styles.bottom}>
          <span>
            © 2026 Succor Innovations Limited · Reg. No. 120261051266 ·
            Incorporated in Zambia
          </span>
          <div className={styles.bottomLinks}>
            <a href="#top">Privacy</a>
            <a href="#top">Terms</a>
            <a href="#top">Back to top</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
