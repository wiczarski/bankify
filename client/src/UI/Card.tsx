import React from "react";
import CardStyled from "./CardStyled";

type CardProps = {
  children?: React.ReactNode;
};

export default function Card({children}: CardProps) {
  return <CardStyled>{children}</CardStyled>;
}
