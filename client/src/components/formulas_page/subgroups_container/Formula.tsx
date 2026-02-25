import React from "react";
import FormulaStyled from "./FormulaStyled";
import type {Formula as FormulaType} from "../../../util/dummyUser";

type Props = {
  formula: FormulaType;
};

export default function Formula({formula}: Props) {
  return (
    <FormulaStyled>
      <p>{formula.female}</p>
    </FormulaStyled>
  );
}
