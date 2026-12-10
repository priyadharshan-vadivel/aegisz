"use client";

import { useId, useRef, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  ConsentField,
  Honeypot,
  PhoneField,
  TextField,
  formValues,
  inputBase,
  postForm,
} from "@/components/forms/fields";
import { Turnstile, turnstileEnabled } from "@/components/forms/Turnstile";
import { validateContact, type ContactFields, type Errors } from "@/lib/forms";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

type State = { kind: "idle" } | { kind: "sending" } | { kind: "sent"; name: string } | { kind: "error"; message: string };

/** Which interest this form records. Defined in lib/forms.ts, so the server validates it too. */
const INTEREST = "cyber-sandbox";

const order: ContactFields[] = ["name", "email", "company", "phone", "message", "consent"];

/**
 * "Request early access" to the Practical Cyber Sandbox.
 *
 * It reuses the contact pipeline wholesale — the same validateContact rules, the
 * same honeypot, Turnstile, rate limit and leads table — by posting to
 * /api/contact with the interest fixed to cyber-sandbox in a hidden field. The
 * server re-validates everything, including the interest, so no new route and no
 * second set of rules exist to drift.
 *
 * The Sandbox is a prototype: this requests access, and there is nothing to buy
 * or sign up for.
 */
export function EarlyAccessForm() {
  const uid = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors<ContactFields>>({});
  const [state, setState] = useState<State>({ kind: "idle" });
  const [token, setToken] = useState<string>();
  const [resetSignal, setResetSignal] = useState(0);
  const id = (f: string) => `${uid}-${f}`;

  function focusFirst(errs: Errors<ContactFields>) {
    const first = order.find((f) => errs[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(id(first))}`)?.focus();
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const data = formValues(ev.currentTarget);
    const v = validateContact(data);
    if (!v.ok) {
      setErrors(v.errors);
      focusFirst(v.errors);
      return;
    }
    if (turnstileEnabled && !token) {
      setState({ kind: "error", message: "Please complete the verification check." });
      return;
    }
    setErrors({});
    setState({ kind: "sending" });
    const { status, json } = await postForm("/api/contact", { ...data, turnstileToken: token });
    setResetSignal((n) => n + 1);
    if (status === 200) {
      setState({ kind: "sent", name: v.data.name });
      return;
    }
    if (status === 422 && json.errors) {
      const errs = json.errors as Errors<ContactFields>;
      setErrors(errs);
      setState({ kind: "idle" });
      focusFirst(errs);
      return;
    }
    const message =
      typeof json.message === "string" ? json.message : "We couldn't reach the server. Check your connection and try again.";
    setState({ kind: "error", message });
  }

  if (state.kind === "sent") {
    return (
      <div role="status" className="rounded-tile border border-allow/60 bg-surface p-8 sm:p-10">
        <CheckCircle2 className="size-7 text-allow" aria-hidden strokeWidth={1.5} />
        <h3 className="mt-6 text-h3 text-fg">Thanks, {state.name}. Your request is in.</h3>
        <p className="mt-2 text-fg-muted">
          We&apos;ve emailed you a confirmation and will be in touch about access to the prototype.
        </p>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={onSubmit}
      aria-label="Request early access to the Practical Cyber Sandbox"
      className="relative space-y-5"
    >
      <Honeypot />
      <input type="hidden" name="interest" value={INTEREST} />
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField id={id("name")} name="name" label="Name" required autoComplete="name" error={errors.name} />
        <TextField id={id("email")} name="email" label="Work email" type="email" required autoComplete="email" error={errors.email} />
        <TextField
          id={id("company")}
          name="company"
          label="Organisation"
          required
          autoComplete="organization"
          error={errors.company}
        />
        <PhoneField id={id("phone")} error={errors.phone} />
      </div>

      <div>
        <label htmlFor={id("message")} className="text-sm font-medium text-fg">
          What you&apos;d use it for <span className="text-fg-subtle">(optional)</span>
        </label>
        <textarea
          id={id("message")}
          name="message"
          rows={4}
          maxLength={4000}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? `${id("message")}-err` : undefined}
          placeholder="Teaching, team training, or evaluating defensive workflows"
          className={cn(inputBase, errors.message ? "border-danger" : "border-border-strong")}
        />
        {errors.message && (
          <p id={`${id("message")}-err`} className="mt-1.5 text-sm text-danger">
            {errors.message}
          </p>
        )}
      </div>

      <ConsentField id={id("consent")} error={errors.consent} />
      <Turnstile onToken={setToken} resetSignal={resetSignal} />

      {state.kind === "error" && (
        <p role="alert" className="text-sm text-danger">
          {state.message} You can also email{" "}
          <a href={`mailto:${site.email}?subject=Cyber%20Sandbox%20early%20access`} className="underline underline-offset-4">
            {site.email}
          </a>
          .
        </p>
      )}

      <Button type="submit" size="lg" disabled={state.kind === "sending"} className="w-full sm:w-auto">
        {state.kind === "sending" ? "Sending…" : "Request early access"}
      </Button>
    </form>
  );
}
