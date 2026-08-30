import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import {
  BlueprintFrame,
  Btn,
  Field,
  Input,
  Select,
  SegmentedControl,
  Textarea,
} from "@succor/ui";
import {
  contactSubmissionSchema,
  type ContactSubmission,
} from "@succor/content-schema";
import { useState } from "react";
import { SectionEyebrow } from "./SectionEyebrow";
import styles from "./ContactSection.module.css";

const SERVICE_OPTIONS: ContactSubmission["service"][] = [
  "Software development",
  "Website",
  "Mobile app",
  "UI/UX design",
  "Photography or video",
  "Digital marketing",
  "Branding",
  "IT support or consulting",
  "Not sure yet",
];

const TIMING_OPTIONS: ContactSubmission["timing"][] = [
  "Now",
  "This quarter",
  "Just exploring",
];

export function ContactSection() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ContactSubmission>({
    resolver: zodResolver(contactSubmissionSchema),
    defaultValues: {
      service: "Software development",
      timing: "Now",
    },
  });

  // No backend exists yet — see functions/README.md. This records intent
  // to submit against the shared schema without pretending to send it.
  const onSubmit = handleSubmit(async () => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    setSent(true);
  });

  return (
    <section id="contact" className={styles.section} data-split="">
      <div>
        <SectionEyebrow index="09" label="Start a project" />
        <h2 className={styles.heading}>Tell us what is not working</h2>
        <p className={styles.dek}>
          The first conversation is free and there is no proposal at the end
          of it unless you ask for one. We reply within one working day.
        </p>
        <div className={styles.details}>
          <div className={styles.detailRow}>
            <span className={styles.detailLabel}>Email</span>
            <a href="mailto:hello@succorinnovations.com">
              hello@succorinnovations.com
            </a>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.detailLabel}>Phone</span>
            <span>+260 000 000 000</span>
          </div>
          <div className={styles.detailRow}>
            <span className={styles.detailLabel}>Office</span>
            <span>Lusaka, Zambia</span>
          </div>
        </div>
      </div>

      <BlueprintFrame className={styles.formCard}>
        <form className={styles.form} onSubmit={onSubmit} noValidate>
          <Field label="Your name" htmlFor="sc-name">
            <Input
              id="sc-name"
              placeholder="Full name"
              {...register("name")}
            />
            {errors.name && (
              <span className={styles.error}>{errors.name.message}</span>
            )}
          </Field>

          <Field label="Email" htmlFor="sc-email">
            <Input
              id="sc-email"
              type="email"
              placeholder="you@company.co.zm"
              {...register("email")}
            />
            {errors.email && (
              <span className={styles.error}>{errors.email.message}</span>
            )}
          </Field>

          <Field label="Organisation" htmlFor="sc-org">
            <Input
              id="sc-org"
              placeholder="Company or NGO"
              {...register("organisation")}
            />
          </Field>

          <Field label="Phone or WhatsApp" htmlFor="sc-phone">
            <Input id="sc-phone" placeholder="+260" {...register("phone")} />
          </Field>

          <div className={styles.fullWidth}>
            <Field label="What do you need?" htmlFor="sc-service">
              <Select id="sc-service" {...register("service")}>
                {SERVICE_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </Select>
            </Field>
          </div>

          <div className={`${styles.fullWidth} ${styles.timingGroup}`}>
            <span className={styles.timingLabel}>Roughly when?</span>
            <Controller
              control={control}
              name="timing"
              render={({ field }) => (
                <SegmentedControl
                  name="timing"
                  legend="Roughly when?"
                  options={TIMING_OPTIONS}
                  value={field.value}
                  onChange={field.onChange}
                />
              )}
            />
          </div>

          <div className={styles.fullWidth}>
            <Field label="What is the problem?" htmlFor="sc-msg">
              <Textarea
                id="sc-msg"
                placeholder="A few lines is plenty — we will ask the rest."
                {...register("message")}
              />
            </Field>
          </div>

          <div className={`${styles.fullWidth} ${styles.submitRow}`}>
            <Btn type="submit" variant="primary" disabled={isSubmitting}>
              Send enquiry
            </Btn>
            <span className={styles.submitNote}>
              {sent
                ? "Thank you — we will reply within one working day."
                : "No obligation. We reply within one working day."}
            </span>
          </div>
        </form>
      </BlueprintFrame>
    </section>
  );
}
