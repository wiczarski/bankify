import React from "react";
import Formula from "./Formula";
import SubgroupStyled from "./SubgroupStyled";
import type {Subgroup as SubgroupType} from "../../../util/dummyUser";

type Props = {
  subgroup: SubgroupType;
};

export default function Subgroup({subgroup}: Props) {
  return (
    <SubgroupStyled>
      <div className="header">
        <h1>{subgroup.title}</h1>
        <div className="edit-icons">
          <i className="fa fa-plus" />
          <i className="fas fa-trash-alt" />
        </div>
      </div>

      <div className="content">
        {subgroup.formulas.map((formula, i) => (
          <Formula key={`${subgroup.title}-${i}`} formula={formula} />
        ))}
      </div>
    </SubgroupStyled>
  );
}
