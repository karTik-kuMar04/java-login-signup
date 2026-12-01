"use client";

import { api, Field, Submit, useAuthRequest } from "../auth-form";
import AuthPage from "../auth-page";
import styles from "../auth-page.module.css";

export default function SignupPage() {
  const state = useAuthRequest();
  return <AuthPage isSignup state={state}>
    <form className={styles.form} noValidate onSubmit={event => state.submit(event, async form => {
      const { data } = await api.post("/register", {
        name: String(form.get("name")).trim(),
        email: String(form.get("email")).trim(),
        password: String(form.get("password")),
      });
      return data.message || "Account created. You can now sign in.";
    })}>
      <Field name="name" label="Your name" placeholder="e.g. Alex Morgan" autoComplete="name" state={state} />
      <Field name="email" label="Email address" placeholder="you@example.com" autoComplete="email" state={state} />
      <Field name="password" label="Password" placeholder="8 to 20 characters" autoComplete="new-password" state={state} signupPassword />
      <div>
        <label className={styles.checkRow}>
          <input name="terms" type="checkbox" required disabled={state.pending}
            aria-invalid={!!state.errors.terms} aria-describedby={state.errors.terms ? "terms-error" : undefined}
            onChange={event => state.check(event.currentTarget)} />
          <span>I agree to the <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a></span>
        </label>
        {state.errors.terms && <small id="terms-error" className={styles.error}>{state.errors.terms}</small>}
      </div>
      <Submit pending={state.pending} label="Create account" loading="Creating account…" />
    </form>
  </AuthPage>;
}
