"use client";

import { api, Field, Submit, useAuthRequest } from "../auth-form";
import AuthPage from "../auth-page";
import styles from "../auth-page.module.css";

export default function LoginPage() {
  const state = useAuthRequest();
  return <AuthPage state={state}>
    <form className={styles.form} noValidate onSubmit={event => state.submit(event, async form => {
      const { data } = await api.post("/login", {
        email: String(form.get("email")).trim(),
        password: String(form.get("password")),
      });
      return data.message || "Signed in successfully.";
    })}>
      <Field name="email" label="Email address" placeholder="you@example.com" autoComplete="email" state={state} />
      <Field name="password" label="Password" placeholder="Enter your password" autoComplete="current-password"
        accessory={<a href="mailto:hello@morrow.example?subject=Password%20reset">Forgot password?</a>} state={state} />
      <label className={styles.checkRow}>
        <input type="checkbox" />
        <span>Keep me signed in</span>
      </label>
      <Submit pending={state.pending} label="Sign in" loading="Signing in…" />
    </form>
  </AuthPage>;
}
