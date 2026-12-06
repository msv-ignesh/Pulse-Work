import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import {
  LoginPage,
  LoginCard,
  Brand,
  Form,
  Field,
  Input,
  Button,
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
      setError(err.response?.data?.message || "Invalid credintials");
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
        <div style={{ display: "flex", gap: 8, marginBottom: 24 }}>
          <Button
            type="button"
            onClick={() => setView("login")}
            aria-pressed={view === "login"}
          >
            Login
          </Button>
          <Button
            type="button"
            onClick={() => setView("register")}
            aria-pressed={view === "register"}
          >
            Register
          </Button>
        </div>
        <Brand>
          Pulse<span>Works</span>
        </Brand>
        <h2>{view === "login" ? "Welcome back" : "Admin registration"}</h2>
        
        {view === "login" ? (
          <Form onSubmit={submit}>
            {notice && <Muted role="status">{notice}</Muted>}
            <Field>
              Email
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Field>
            <Field>
              Password
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </Field>
            {error && <ErrorText>{error}</ErrorText>}
            <Button disabled={loading}>
              {loading ? "Signing in..." : "Login"}
            </Button>
          </Form>
        ) : (
          <Form onSubmit={submitRegistration}>
            <Field>
              Name
              <Input
                type="text"
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </Field>
            <Field>
              Email
              <Input
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </Field>
            <Field>
              Password
              <Input
                type="password"
                autoComplete="new-password"
                value={registerPassword}
                onChange={(e) => setRegisterPassword(e.target.value)}
                required
              />
            </Field>
            <Field>
              Confirm password
              <Input
                type="password"
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </Field>
            {registerError && (
              <ErrorText role="alert">{registerError}</ErrorText>
            )}
            <Button type="submit">Register admin</Button>
          </Form>
        )}
      </LoginCard>
    </LoginPage>
  );
}
