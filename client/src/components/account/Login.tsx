import React, {useRef, useState} from "react";
import {NavLink, useNavigate} from "react-router-dom";

import FormStyled from "./FormStyled";
import Card from "../../UI/Card";
import Input from "../../UI/Input";

const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

type InfoPanelState = {
  msg: string;
};

type LoginResponse = {
  token: string;
};

export default function Login() {
  const [infoPanel, setInfoPanel] = useState<InfoPanelState>({msg: ""});

  const inputEmailRef = useRef<HTMLInputElement>(null);
  const inputPasswordRef = useRef<HTMLInputElement>(null);

  const navigate = useNavigate();

  const submitHandler = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const email = inputEmailRef.current?.value?.trim() ?? "";
    const password = inputPasswordRef.current?.value ?? "";

    if (!email || !password) {
      setInfoPanel({msg: "Fill in email and password."});
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/user/login`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({email, password}),
      });

      if (!res.ok) {
        setInfoPanel({msg: "Login failed."});
        return;
      }

      const response = (await res.json()) as LoginResponse;

      if (!response?.token) {
        setInfoPanel({msg: "Server response missing token."});
        return;
      }

      localStorage.setItem("token", response.token);
      navigate("/formulas");
    } catch {
      setInfoPanel({msg: "Network error."});
    }
  };

  return (
    <FormStyled>
      <Card>
        <h1>Login</h1>
        <form onSubmit={submitHandler}>
          <Input
            name="email"
            type="text"
            label="Email:"
            ref={inputEmailRef}
            minLength={4}
            maxLength={40}
            required
            autoComplete="email"
          />
          <Input
            name="password"
            type="password"
            label="Password:"
            ref={inputPasswordRef}
            minLength={8}
            maxLength={64}
            required
            autoComplete="current-password"
          />

          <p>{infoPanel.msg}</p>

          <div className="buttons-container">
            <NavLink className="switch-link" to="/user/register" end>
              Register
            </NavLink>
            <button type="submit">Login</button>
          </div>
        </form>
      </Card>
    </FormStyled>
  );
}
