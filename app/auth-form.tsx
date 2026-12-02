import { useState, type ReactNode } from "react";
import type { RegisterOptions, UseFormRegisterReturn } from "react-hook-form";
import styles from "./auth-page.module.css";

export const emailRules = {
  required: "Enter your email address.",
  pattern: {
    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    message: "Enter a valid email address.",
  },
  setValueAs: (value: string) => value.trim(),
} satisfies RegisterOptions;

export const requiredPassword = {
  validate: (value: string) => Boolean(value.trim()) || "Enter your password.",
};

type FieldProps = {
  label: string;
  type?: "text" | "email" | "password";
  autoComplete: string;
  placeholder: string;
  registration: UseFormRegisterReturn;
  error?: string;
  hint?: string;
  accessory?: ReactNode;
};

export function AuthField({
  label,
  type = "text",
  autoComplete,
  placeholder,
  registration,
  error,
  hint,
  accessory,
}: FieldProps) {
  const [showPassword, setShowPassword] = useState(false);
  const { name } = registration;
  const isPassword = type === "password";
  const message = error || hint;

  return (
    <div className={styles.field}>
      <div className={styles.labelRow}>
        <label htmlFor={name}>{label}</label>
        {accessory}
      </div>
      <div className={isPassword ? styles.passwordInput : undefined}>
        <input
          {...registration}
          id={name}
          type={isPassword && showPassword ? "text" : type}
          autoComplete={autoComplete}
          autoCapitalize={type === "email" || isPassword ? "none" : undefined}
          spellCheck={type === "email" || isPassword ? false : undefined}
          placeholder={placeholder}
          required
          aria-invalid={Boolean(error)}
          aria-describedby={message ? name + "-message" : undefined}
        />
        {isPassword && (
          <button
            type="button"
            className={styles.visibilityButton}
            aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword(visible => !visible)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        )}
      </div>
      {message && (
        <small id={name + "-message"} className={error ? styles.error : styles.fieldHint} aria-live="polite">
          {message}
        </small>
      )}
    </div>
  );
}

export function AuthSubmit({ pending, label, loading }: {
  pending: boolean;
  label: string;
  loading: string;
}) {
  return (
    <button className={styles.submitButton} type="submit" disabled={pending} aria-busy={pending}>
      {pending ? (
        <>
          <span className={styles.spinner} aria-hidden="true" />
          {loading}
        </>
      ) : (
        <>
          {label}
          <span aria-hidden="true">→</span>
        </>
      )}
    </button>
  );
}
