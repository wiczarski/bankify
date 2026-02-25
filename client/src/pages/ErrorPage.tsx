import React from "react";
import {useRouteError} from "react-router-dom";

function formatRouteError(err: unknown): string {
  if (!err) return "Unknown error";
  if (typeof err === "string") return err;
  if (err instanceof Error) return err.message;

  try {
    return JSON.stringify(err);
  } catch {
    return String(err);
  }
}

export default function ErrorPage() {
  const error = useRouteError();

  return (
    <main>
      <h1>Error page</h1>
      <p>An error has occured!</p>
      <p>{formatRouteError(error)}</p>
    </main>
  );
}
