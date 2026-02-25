import React, {useEffect} from "react";

import Group from "./Group";
import LeftBarContainerStyled from "./LeftBarContainerStyled";
import {viewActions} from "../../../store/slice-view";
import {useAppDispatch, useAppSelector} from "../../../store/hooks";
import type {Group as GroupType} from "../../../util/dummyUser";

type Props = {
  groups: GroupType[];
};

export default function LeftBarContainer({groups}: Props) {
  const dispatch = useAppDispatch();
  const navHeight = useAppSelector((state) => state.view.navHeight);

  useEffect(() => {
    const leftBar = document.getElementsByClassName("left_bar_container")[0] as
      | HTMLElement
      | undefined;

    if (!leftBar) return;

    const leftBarWidth = leftBar.getBoundingClientRect().width;
    dispatch(viewActions.setLeftBarWidth(leftBarWidth));
  }, [dispatch, navHeight]);

  return (
    <LeftBarContainerStyled
      className="left_bar_container"
      nav_height={navHeight}
    >
      <div className="left_bar">
        {groups.map((group, i) => (
          <Group key={`${group.title}-${i}`} group={group} />
        ))}
      </div>
    </LeftBarContainerStyled>
  );
}
