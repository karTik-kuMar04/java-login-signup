"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import styles from "./auth-page.module.css";


type AuthPageProps = {
  initialMode: "login" | "signup";
};

type RegisterData  = {
  name: string;
  email: string;
  password:  string;
}
export default function AuthPage({ initialMode }: AuthPageProps) {
  const [mode, setMode] = useState(initialMode);
  const [showPassword, setShowPassword] = useState(false);
  const [notice, setNotice] = useState("");
  const isSignup = mode === "signup";

  // function handleSubmit(event: FormEvent<HTMLFormElement>) {
  //   event.preventDefault();
  //   setNotice("This preview isn't connected to an authentication service yet.");
  // }

  async function handleRegister(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const data: RegisterData = {
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      password: String(formData.get("password") ?? ""),
    };

    try {
      const res = await fetch("http://localhost:8080/api/users/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      console.log(res);
      if (!res.ok) throw new Error("Registration failed");
      setNotice("Account created successfully.");
    } catch (err) {
      setNotice("Unable to create your account. Please try again.");
      console.log(err);
    }
  }

  function switchMode(nextMode: "login" | "signup") {
    setMode(nextMode);
    setNotice("");
  }

  return (
    <main className={styles.page}>
      <section className={styles.authShell} aria-label="Account access">
        <aside className={styles.storyPanel}>
          <Link className={styles.brand} href="/" aria-label="Morrow home">
            <span className={styles.brandMark} aria-hidden="true">
              <svg viewBox="0 0 32 32" fill="none">
                <path
                  d="M7 23.5V9l9 9 9-9v14.5M7 9h18"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            morrow
          </Link>

          <div className={styles.storyContent}>
            <span className={styles.eyebrow}>
              <span className={styles.eyebrowDot} />
              A little more room to grow
            </span>
            <h1>
              Make space
              <br />
              for what&apos;s
              <br />
              <span>next.</span>
            </h1>
            <p>
              A calmer way to bring your ideas to life. Your next chapter starts
              with one small step.
            </p>
          </div>

          <div className={styles.quoteCard}>
            <div className={styles.stars} aria-label="5 out of 5 stars">
              ★★★★★
            </div>
            <blockquote>
              “Morrow makes starting feel simple again.”
            </blockquote>
            <div className={styles.quoteAuthor}>
              <span className={styles.avatar}>JL</span>
              <span>
                <strong>Jamie Lee</strong>
                <small>Creative director</small>
              </span>
            </div>
          </div>

          <div className={styles.orbit} aria-hidden="true">
            <span className={styles.orbitRing} />
            <span className={styles.orbitCore} />
            <span className={styles.orbitSpark}>✳</span>
            <span className={styles.orbitDot} />
          </div>

          <span className={styles.panelFooter}>A good place to begin.</span>
        </aside>

        <section className={styles.formPanel}>
          <div className={styles.formTopline}>
            <span>YOUR SPACE, YOUR PACE</span>
            <span className={styles.secureNote}>
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M4.5 7V5.25a3.5 3.5 0 0 1 7 0V7m-8 0h9v6h-9V7Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Secure sign-in
            </span>
          </div>

          <div className={styles.formContent}>
            <div className={styles.heading}>
              <span className={styles.welcome}>WELCOME TO MORROW</span>
              <h2>{isSignup ? "Create your account" : "Welcome back"}</h2>
              <p>
                {isSignup
                  ? "Start making room for the things that matter."
                  : "Good to see you again. Pick up where you left off."}
              </p>
            </div>

            <nav className={styles.modeSwitch} aria-label="Account type">
              <Link
                href="/login"
                aria-current={!isSignup ? "page" : undefined}
                className={!isSignup ? styles.activeTab : ""}
                onClick={() => switchMode("login")}
              >
                Sign in
              </Link>
              <Link
                href="/signup"
                aria-current={isSignup ? "page" : undefined}
                className={isSignup ? styles.activeTab : ""}
                onClick={() => switchMode("signup")}
              >
                Create account
              </Link>
            </nav>

            <button
              className={styles.googleButton}
              type="button"
              onClick={() =>
                setNotice("Google sign-in isn't connected in this preview.")
              }
            >
              <svg viewBox="0 0 18 18" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M17.64 9.205c0-.639-.057-1.252-.164-1.841H9v3.481h4.844a4.14 4.14 0 0 1-1.797 2.715v2.258h2.909c1.702-1.567 2.684-3.875 2.684-6.613Z"
                />
                <path
                  fill="#34A853"
                  d="M9 18c2.43 0 4.468-.806 5.956-2.182l-2.909-2.258c-.806.54-1.837.86-3.047.86-2.344 0-4.33-1.583-5.04-3.71H.953v2.332A8.999 8.999 0 0 0 9 18Z"
                />
                <path
                  fill="#FBBC05"
                  d="M3.96 10.71A5.41 5.41 0 0 1 3.68 9c0-.594.102-1.17.28-1.71V4.958H.953A9 9 0 0 0 0 9c0 1.455.349 2.833.953 4.042l3.007-2.332Z"
                />
                <path
                  fill="#EA4335"
                  d="M9 3.58c1.322 0 2.507.454 3.44 1.346l2.582-2.581C13.464.892 11.427 0 9 0A8.999 8.999 0 0 0 .953 4.958L3.96 7.29C4.67 5.163 6.656 3.58 9 3.58Z"
                />
              </svg>
              Continue with Google
            </button>

            <div className={styles.divider}>
              <span />
              <span>or continue with email</span>
              <span />
            </div>

            <form className={styles.form} onSubmit={handleRegister}>
              {isSignup && (
                <div className={styles.field}>
                  <label htmlFor="name">Your name</label>
                  <input
                    autoComplete="name"
                    id="name"
                    name="name"
                    placeholder="e.g. Alex Morgan"
                    required
                  />
                </div>
              )}

              <div className={styles.field}>
                <label htmlFor="email">Email address</label>
                <input
                  autoComplete="email"
                  id="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                  type="email"
                />
              </div>

              <div className={styles.field}>
                <div className={styles.labelRow}>
                  <label htmlFor="password">Password</label>
                  {!isSignup && (
                    <a href="mailto:hello@morrow.example?subject=Password%20reset">
                      Forgot password?
                    </a>
                  )}
                </div>
                <div className={styles.passwordInput}>
                  <input
                    autoComplete={isSignup ? "new-password" : "current-password"}
                    id="password"
                    minLength={8}
                    name="password"
                    placeholder="At least 8 characters"
                    required
                    type={showPassword ? "text" : "password"}
                  />
                  <button
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className={styles.visibilityButton}
                    onClick={() => setShowPassword((visible) => !visible)}
                    type="button"
                  >
                    {showPassword ? "Hide" : "Show"}
                  </button>
                </div>
              </div>

              {isSignup ? (
                <label className={styles.checkRow}>
                  <input required type="checkbox" />
                  <span>
                    I agree to the <a href="#terms">Terms of Service</a> and{" "}
                    <a href="#privacy">Privacy Policy</a>
                  </span>
                </label>
              ) : (
                <label className={styles.checkRow}>
                  <input type="checkbox" />
                  <span>Keep me signed in</span>
                </label>
              )}

              <button className={styles.submitButton} type="submit">
                {isSignup ? "Create your account" : "Sign in"}
                <span aria-hidden="true">→</span>
              </button>

              <p className={styles.formNotice} aria-live="polite">
                {notice}
              </p>
            </form>

            <p className={styles.termsNote}>
              By continuing, you agree to our <a href="#terms">Terms</a> and{" "}
              <a href="#privacy">Privacy Policy</a>.
            </p>
          </div>

          <footer className={styles.formFooter}>
            <span>© 2026 Morrow Studio</span>
            <a href="mailto:hello@morrow.example">Need a hand?</a>
          </footer>
        </section>
      </section>
    </main>
  );
}
