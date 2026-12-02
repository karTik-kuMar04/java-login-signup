"use client";

import { useForm } from "react-hook-form";
import { getAuthError, login } from "../../lib/auth-api";
import { AuthField, AuthSubmit, emailRules, requiredPassword } from "../auth-form";
import type { AuthNotice } from "../auth-page";
import styles from "../auth-page.module.css";

type LoginValues = {
  email: string;
  password: string;
};

export default function LoginForm({ onNotice }: { onNotice: (notice: AuthNotice | null) => void }) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    mode: "onChange",
    defaultValues: { email: "", password: "" },
  });

  async function submitLogin({ email, password }: LoginValues) {
    onNotice(null);
    try {
      const result = await login({ email, password });
      console.log(result);
      reset();
      onNotice({ kind: "success", message: result.message || "Signed in successfully." });
    } catch (error) {
      const { message, fields } = getAuthError(error);
      if (fields?.email) setError("email", { type: "server", message: fields.email });
      if (fields?.password) setError("password", { type: "server", message: fields.password });
      onNotice({ kind: "error", message });
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(submitLogin, () => onNotice(null))}>
      <fieldset className={styles.form} disabled={isSubmitting}>
        <AuthField
          label="Email address"
          type="email"
          autoComplete="username"
          placeholder="you@example.com"
          registration={register("email", emailRules)}
          error={errors.email?.message}
        />
        <AuthField
          label="Password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          registration={register("password", requiredPassword)}
          error={errors.password?.message}
          accessory={<a href="mailto:hello@morrow.example?subject=Password%20reset">Forgot password?</a>}
        />
        <AuthSubmit pending={isSubmitting} label="Sign in" loading="Signing in…" />
      </fieldset>
    </form>
  );
}
