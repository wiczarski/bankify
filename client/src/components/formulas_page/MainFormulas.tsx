import React from "react";
import MainFormulasStyled from "./MainFormulasStyled";

import LeftBarContainer from "./left_bar/LeftBarContainer";
import SubgroupsContainer from "./subgroups_conotainer/SubgroupsContainer";
import type {Group as GroupType} from "../../util/dummyUser";

type Props = {
  groups: GroupType[];
};

export default function MainFormulas({groups}: Props) {
  return (
    <MainFormulasStyled>
      <LeftBarContainer groups={groups} />
      <SubgroupsContainer />
    </MainFormulasStyled>
  );
}
