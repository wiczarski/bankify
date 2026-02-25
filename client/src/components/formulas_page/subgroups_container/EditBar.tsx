import React from "react";
import EditBarStyled from "./EditBarStyled";

export default function EditBar() {
  return (
    <EditBarStyled>
      <div className="options">
        <button type="button">Open all</button>
        <button type="button">Close all</button>
      </div>
      <button type="button">Edit</button>
    </EditBarStyled>
  );
}
