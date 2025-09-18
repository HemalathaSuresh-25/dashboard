import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../routes/AuthContext";
import {
  LoginWrapper,
  LoginForm,
  Input,
  Button,
  Title,
  ErrorText,
  SecondaryButton,
} from "../styles/LoginStyles";
const Login = () => {
  const defaultEmail = "admin@example.com";
  const defaultPassword = "1234567";
  const [email, setEmail] = useState(defaultEmail);
  const [password, setPassword] = useState(defaultPassword);
  const [error, setError] = useState(""); 
  const { login } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (!storedUser) {
      localStorage.setItem(
        "user",
        JSON.stringify({
          email: defaultEmail,
          password: defaultPassword,
        })
      );
    }
  }, []);
  const handleSubmit = (e) => {
    e.preventDefault();
    const storedUser = JSON.parse(localStorage.getItem("user"));
    if (
      (storedUser && storedUser.email === email && storedUser.password === password) ||
      (email === defaultEmail && password === defaultPassword)
    ) {
      login(email, password);
      setError("");
      navigate("/dashboard");
    } else {
      setError("Invalid email or password");
    }
  };
  return (
    <LoginWrapper>
      <LoginForm onSubmit={handleSubmit}>
        <Title>Login</Title>
        <Input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <Button type="submit">Login</Button>
        <SecondaryButton type="button" onClick={() => navigate("/signup")}>
          Signup
        </SecondaryButton>
        {typeof error === "string" && <ErrorText>{error}</ErrorText>}
      </LoginForm>
    </LoginWrapper>
  );
};
export default Login;