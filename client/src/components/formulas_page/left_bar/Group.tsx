import React from "react";
import GroupStyled from "./GroupStyled";
import type {Group as GroupType} from "../../../util/dummyUser";

type Props = {
  group: GroupType;
};

export default function Group({group}: Props) {
  return (
    <GroupStyled>
      <div className="header">
        <h1>{group.title}</h1>
      </div>
    </GroupStyled>
  );
}
