import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import {
  LoginPage,
  LoginCard,
  Brand,
  LoginAside,
  LoginContent,
  AuthTabs,
  AuthTab,
  AuthForm,
  AuthHeading,
  AuthSubtitle,
  AuthEyebrow,
  AuthLabel,
  AuthInput,
  AuthSubmit,
  AuthFooter,
  ErrorText,
  Muted,
} from "../styles";
export default function Login() {
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const [view, setView] = useState("login");
  const [registerError, setRegisterError] = useState("");
  const [registerPassword, setRegisterPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  async function submit(e) {
    e.preventDefault();
    setError("");
    setNotice("");
    setLoading(true);
    try {
      await api.post("/auth/login", { email, password });

      nav("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Invalid credentials");
    } finally {
      setLoading(false);
    }
  }
  async function submitRegistration(e) {
    e.preventDefault();
    setRegisterError("");
    setNotice("");
    if (registerPassword !== confirmPassword) {
      setRegisterError("Passwords does not match.");
      return;
    }
    try {
      const response = await api.post("/auth/register", {
        name,
        email,
        password: registerPassword,
      });
      if (!response.data.success) {
        setRegisterError(response.data.message);
        return;
      }

      setView("login");
      setError("");
      setNotice(response.data.message);
    } catch (err) {
      setRegisterError(
        err.response?.data?.message || "Could not register admin",
      );
    }
  }
  return (
    <LoginPage>
      <LoginCard>
        <LoginAside>
          <Brand style={{ color: "#eee9df" }}>
            Pulse<span>Works</span>
          </Brand>
          <div>
            <AuthEyebrow>Work, in sync</AuthEyebrow>
            <h2 style={{ color: "#eee9df", fontSize: 34, lineHeight: 1.15, marginBottom: 14 }}>
              Make every day<br />a little more focused.
            </h2>
            <p style={{ color: "#d8c7b3", maxWidth: 300, fontSize: 14, lineHeight: 1.7 }}>
              Bring your team, tasks, and progress together in one calm workspace.
            </p>
          </div>
          <p style={{ color: "#c2a78d", fontSize: 12 }}>A clearer way to move work forward.</p>
        </LoginAside>
        <LoginContent>
          <AuthTabs role="tablist" aria-label="Account access">
            <AuthTab type="button" role="tab" $active={view === "login"} aria-selected={view === "login"} onClick={() => setView("login")}>Sign in</AuthTab>
            <AuthTab type="button" role="tab" $active={view === "register"} aria-selected={view === "register"} onClick={() => setView("register")}>Create account</AuthTab>
          </AuthTabs>
          {view === "login" ? (
            <AuthForm key="login" onSubmit={submit}>
              <AuthHeading>Welcome back</AuthHeading>
              <AuthSubtitle>Sign in to pick up where you left off.</AuthSubtitle>
              {notice && <Muted role="status">{notice}</Muted>}
              <AuthLabel>Email address<AuthInput type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></AuthLabel>
              <AuthLabel>Password<AuthInput type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} required /></AuthLabel>
              {error && <ErrorText role="alert">{error}</ErrorText>}
              <AuthSubmit disabled={loading}>{loading ? "Signing in..." : "Sign in"}</AuthSubmit>
              <AuthFooter>Secure access to your PulseWorks workspace</AuthFooter>
            </AuthForm>
          ) : (
            <AuthForm key="register" onSubmit={submitRegistration}>
              <AuthHeading>Create your account</AuthHeading>
              <AuthSubtitle>Register as an admin to set up your workspace.</AuthSubtitle>
              <AuthLabel>Full name<AuthInput type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required /></AuthLabel>
              <AuthLabel>Email address<AuthInput type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></AuthLabel>
              <AuthLabel>Password<AuthInput type="password" autoComplete="new-password" value={registerPassword} onChange={(e) => setRegisterPassword(e.target.value)} required /></AuthLabel>
              <AuthLabel>Confirm password<AuthInput type="password" autoComplete="new-password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required /></AuthLabel>
              {registerError && <ErrorText role="alert">{registerError}</ErrorText>}
              <AuthSubmit type="submit">Create admin account</AuthSubmit>
              <AuthFooter>Your workspace starts with a few simple steps.</AuthFooter>
            </AuthForm>
          )}
        </LoginContent>
      </LoginCard>
    </LoginPage>
  );
}
