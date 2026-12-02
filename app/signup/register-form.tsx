"use client";

import { useForm, useWatch } from "react-hook-form";
import { getAuthError, registerAccount } from "../../lib/auth-api";
import { AuthField, AuthSubmit, emailRules, requiredPassword } from "../auth-form";
import type { AuthNotice } from "../auth-page";
import styles from "../auth-page.module.css";

type RegisterValues = {
  name: string;
  email: string;
  password: string;
  terms: boolean;
};

const passwordMinLength = 8;
const passwordMaxLength = 20;

export default function RegisterForm({ onNotice }: { onNotice: (notice: AuthNotice | null) => void }) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterValues>({
    mode: "onChange",
    defaultValues: { name: "", email: "", password: "", terms: false },
  });

  const password = useWatch({ control, name: "password" });
  const meetsLength = password.length >= passwordMinLength && password.length <= passwordMaxLength;
  const passwordHint = meetsLength
    ? "Password length looks good."
    : `Use ${passwordMinLength} to ${passwordMaxLength} characters.`;

  async function submitRegistration({ name, email, password }: RegisterValues) {
    onNotice(null);
    try {
      const result = await registerAccount({ name, email, password });
      reset();
      onNotice({
        kind: "success",
        message: result.message || "Account created.",
        action: { href: "/login", label: "Sign in" },
      });
    } catch (error) {
      const { status, message, fields } = getAuthError(error);
      const emailError = fields?.email || (status === 409 ? message : undefined);
      if (fields?.name) setError("name", { type: "server", message: fields.name });
      if (emailError) setError("email", { type: "server", message: emailError });
      if (fields?.password) setError("password", { type: "server", message: fields.password });
      onNotice({ kind: "error", message });
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(submitRegistration, () => onNotice(null))}>
      <fieldset className={styles.form} disabled={isSubmitting}>
        <AuthField
          label="Your name"
          autoComplete="name"
          placeholder="e.g. Alex Morgan"
          registration={register("name", {
            required: "Enter your name.",
            setValueAs: value => value.trim(),
          })}
          error={errors.name?.message}
        />
        <AuthField
          label="Email address"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          registration={register("email", emailRules)}
          error={errors.email?.message}
        />
        <AuthField
          label="Password"
          type="password"
          autoComplete="new-password"
          placeholder="Choose a password"
          registration={register("password", {
            ...requiredPassword,
            minLength: { value: passwordMinLength, message: `Use at least ${passwordMinLength} characters.` },
            maxLength: { value: passwordMaxLength, message: `Use no more than ${passwordMaxLength} characters.` },
          })}
          error={errors.password?.message}
          hint={passwordHint}
        />
        <div>
          <label className={styles.checkRow}>
            <input
              type="checkbox"
              required
              {...register("terms", { required: "Please agree to continue." })}
              aria-invalid={Boolean(errors.terms)}
              aria-describedby={errors.terms ? "terms-error" : undefined}
            />
            <span>I agree to the <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a></span>
          </label>
          {errors.terms && (
            <small id="terms-error" className={styles.error} aria-live="polite">
              {errors.terms.message}
            </small>
          )}
        </div>
        <AuthSubmit pending={isSubmitting} label="Create account" loading="Creating account…" />
      </fieldset>
    </form>
  );
}
