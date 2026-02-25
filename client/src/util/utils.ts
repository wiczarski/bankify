import {redirect} from "react-router-dom";

const API_BASE_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3001";

// Get auth token
export function getAuthToken(): string | null {
  return localStorage.getItem("token");
}

// Validate auth token
export async function validateAuthToken(token: string): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE_URL}/user/auth`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      // Jeśli backend nie potrzebuje body — można usunąć.
      body: JSON.stringify({token}),
    });

    return res.ok;
  } catch {
    return false;
  }
}

// Check if logged in for login/register
export async function userLoader(): Promise<null | Response> {
  const token = getAuthToken();

  if (token) {
    const isValid = await validateAuthToken(token);
    if (isValid) return redirect("/formulas");
  }

  return null;
}

// Check if logged in for content
export async function contentLoader(): Promise<null | Response> {
  const token = getAuthToken();

  if (token) {
    const isValid = await validateAuthToken(token);
    if (isValid) return null;
  }

  return redirect("/user/login");
}
