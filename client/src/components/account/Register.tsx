import React, {useRef, useState} from "react";
import {NavLink, useNavigate} from "react-router-dom";

import FormStyled from "./FormStyled";
import Card from "../../UI/Card";
import Input from "../../UI/Input";

const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

type InfoPanelState = {
  msg: string;
};

type RegisterResponse = {
  token: string;
};

export default function Register() {
  const [infoPanel, setInfoPanel] = useState<InfoPanelState>({msg: ""});

  const inputEmailRef = useRef<HTMLInputElement>(null);
  const inputPasswordRef = useRef<HTMLInputElement>(null);
  const inputRepPasswordRef = useRef<HTMLInputElement>(null);

  const navigate = useNavigate();

  const submitHandler = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const email = inputEmailRef.current?.value?.trim() ?? "";
    const password = inputPasswordRef.current?.value ?? "";
    const repPassword = inputRepPasswordRef.current?.value ?? "";

    if (!email || !password || !repPassword) {
      setInfoPanel({msg: "Fill in all fields."});
      return;
    }

    if (password !== repPassword) {
      setInfoPanel({msg: "Repeated password does not match."});
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/user/register`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({email, password}),
      });

      if (!res.ok) {
        setInfoPanel({msg: "Could not create user."});
        return;
      }

      const response = (await res.json()) as RegisterResponse;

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
        <h1>Register</h1>
        <form onSubmit={submitHandler}>
          <Input
            name="email"
            type="text"
            ref={inputEmailRef}
            label="Email:"
            minLength={6}
            maxLength={80}
            required
            autoComplete="email"
          />
          <Input
            name="password"
            type="password"
            ref={inputPasswordRef}
            label="Password:"
            minLength={8}
            maxLength={64}
            required
            autoComplete="new-password"
          />
          <Input
            name="repeatPassword"
            type="password"
            ref={inputRepPasswordRef}
            label="Repeat password:"
            minLength={8}
            maxLength={64}
            required
            autoComplete="new-password"
          />

          <p>{infoPanel.msg}</p>

          <div className="buttons-container">
            <NavLink className="switch-link" to="/user/login" end>
              Login
            </NavLink>
            <button type="submit">Register</button>
          </div>
        </form>
      </Card>
    </FormStyled>
  );
}
