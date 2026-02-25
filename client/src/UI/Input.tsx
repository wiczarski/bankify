import React from "react";
import InputStyled from "./InputStyled";

type InputProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "children"
> & {
  label: string;
  name: string;
};

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({label, name, id, ...inputProps}, ref) => {
    const inputId = id ?? name;

    return (
      <InputStyled>
        <label htmlFor={inputId}>{label}</label>
        <input id={inputId} name={name} ref={ref} {...inputProps} />
      </InputStyled>
    );
  }
);

Input.displayName = "Input";

export default Input;
