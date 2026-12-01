"use client";

import axios from "axios";
import { useRef, useState, type FormEvent } from "react";
import styles from "./auth-page.module.css";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080/api/users",
  timeout: 15000,
});

type Errors = Record<string, string>;

function validate(input: HTMLInputElement) {
  if (input.type === "checkbox") return input.required && !input.checked ? "Please agree to continue." : "";
  if (!input.value.trim()) return "This field is required.";
  if (input.validity.typeMismatch) return "Enter a valid email address.";
  if (input.minLength > 0 && (input.value.length < input.minLength || input.value.length > input.maxLength))
    return "Use 8 to 20 characters.";
  return "";
}

export function useAuthRequest() {
  const lock = useRef(false);
  const [pending, setPending] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [notice, setNotice] = useState<{ message: string; failed: boolean } | null>(null);

  function check(input: HTMLInputElement) {
    setErrors(previous => ({ ...previous, [input.name]: validate(input) }));
  }

  async function submit(event: FormEvent<HTMLFormElement>, request: (form: FormData) => Promise<string>) {
    event.preventDefault();
    if (lock.current) return;
    const form = event.currentTarget;
    setNotice(null);
    const fields = Array.from(form.querySelectorAll<HTMLInputElement>("input[required]"));
    const invalid: Errors = {};
    for (const field of fields) {
      const message = validate(field);
      if (message) invalid[field.name] = message;
    }
    setErrors(invalid);
    const first = fields.find(field => invalid[field.name]);
    if (first) {
      first.focus();
      return;
    }
    lock.current = true;
    setPending(true);
    try {
      const message = await request(new FormData(form));
      form.reset();
      setNotice({ message, failed: false });
    } catch (error) {
      const response = axios.isAxiosError(error) ? error.response : undefined;
      const data = response?.data;
      const message = typeof data?.message === "string" ? data.message :
        response ? "Request failed. Please try again." : "Couldn’t reach the server. Please try again.";
      const serverErrors: Errors = {};
      for (const field of fields) {
        if (typeof data?.errors?.[field.name] === "string") serverErrors[field.name] = data.errors[field.name];
      }
      if (response?.status === 409) serverErrors.email = message;
      setErrors(serverErrors);
      setNotice({ message, failed: true });
    } finally {
      lock.current = false;
      setPending(false);
    }
  }
  return { pending, errors, notice, check, submit, inform: (message: string) => setNotice({ message, failed: false }), dismiss: () => setNotice(null) };
}

export type State = ReturnType<typeof useAuthRequest>;

export function Field({ name, label, autoComplete, placeholder, state, signupPassword = false, accessory }: {
  name: string; label: string; autoComplete: string; placeholder: string; state: State;
  signupPassword?: boolean; accessory?: React.ReactNode;
}) {
  const [visible, setVisible] = useState(false);
  const password = name === "password";
  const error = state.errors[name];
  return (
    <div className={styles.field}>
      <div className={styles.labelRow}>
        <label htmlFor={name}>{label}</label>
        {accessory}
      </div>
      <div className={password ? styles.passwordInput : undefined}>
        <input id={name} name={name} placeholder={placeholder} autoComplete={autoComplete}
          required disabled={state.pending}
          type={password && !visible ? "password" : name === "email" ? "email" : "text"}
          minLength={signupPassword ? 8 : undefined} maxLength={signupPassword ? 20 : undefined}
          aria-invalid={!!error} aria-describedby={error ? name + "-error" : undefined}
          onBlur={e => state.check(e.currentTarget)}
          onChange={e => { if (error) state.check(e.currentTarget); }} />
        {password && <button type="button" className={styles.visibilityButton}
          aria-label={visible ? "Hide password" : "Show password"}
          onClick={() => setVisible(!visible)}>{visible ? "Hide" : "Show"}</button>}
      </div>
      {error && <small id={name + "-error"} className={styles.error}>{error}</small>}
    </div>
  );
}

export function Submit({ pending, label, loading }: { pending: boolean; label: string; loading: string }) {
  return <button className={styles.submitButton} type="submit" disabled={pending} aria-busy={pending}>
    {pending && <span className={styles.spinner} aria-hidden="true" />}{pending ? loading : label}{!pending && <span aria-hidden="true">→</span>}
  </button>;
}
