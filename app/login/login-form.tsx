"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { getAuthError, login } from "../../lib/auth-api";
import { AuthField, AuthSubmit, emailRules, requiredPassword } from "../auth-form";
import type { AuthNotice } from "../auth-page";
import styles from "../auth-page.module.css";

type LoginValues = {
  email: string;
  password: string;
  rememberEmail: boolean;
};

const rememberedEmailKey = "morrow.rememberedEmail";

function storeRememberedEmail(email: string) {
  try {
    if (email) {
      localStorage.setItem(rememberedEmailKey, email);
    } else {
      localStorage.removeItem(rememberedEmailKey);
    }
  } catch {
    // Sign-in also works when the browser blocks local storage.
  }
}

export default function LoginForm({ onNotice }: { onNotice: (notice: AuthNotice | null) => void }) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<LoginValues>({
    mode: "onChange",
    defaultValues: { email: "", password: "", rememberEmail: false },
  });

  useEffect(() => {
    try {
      const email = localStorage.getItem(rememberedEmailKey);
      if (email) {
        setValue("email", email);
        setValue("rememberEmail", true);
      }
    } catch {
      // The form starts blank if browser storage is unavailable.
    }
  }, [setValue]);

  async function submitLogin({ email, password, rememberEmail }: LoginValues) {
    onNotice(null);
    try {
      const result = await login({ email, password });
      storeRememberedEmail(rememberEmail ? email : "");
      reset({ email, password: "", rememberEmail });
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
        <label className={styles.checkRow}>
          <input
            type="checkbox"
            {...register("rememberEmail", {
              onChange: event => {
                if (!event.target.checked) storeRememberedEmail("");
              },
            })}
          />
          <span>Remember my email on this device</span>
        </label>
        <AuthSubmit pending={isSubmitting} label="Sign in" loading="Signing in…" />
      </fieldset>
    </form>
  );
}
