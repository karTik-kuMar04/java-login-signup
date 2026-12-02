"use client";

import { useState } from "react";
import AuthPage, { type AuthNotice } from "../auth-page";
import LoginForm from "./login-form";

export default function LoginPage() {
  const [notice, setNotice] = useState<AuthNotice | null>(null);

  return (
    <AuthPage notice={notice} onNotice={setNotice}>
      <LoginForm onNotice={setNotice} />
    </AuthPage>
  );
}
