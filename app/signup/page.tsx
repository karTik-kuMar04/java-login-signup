"use client";

import { useState } from "react";
import AuthPage, { type AuthNotice } from "../auth-page";
import RegisterForm from "./register-form";

export default function SignupPage() {
  const [notice, setNotice] = useState<AuthNotice | null>(null);

  return (
    <AuthPage isSignup notice={notice} onNotice={setNotice}>
      <RegisterForm onNotice={setNotice} />
    </AuthPage>
  );
}
