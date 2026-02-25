import React, {useId, useState} from "react";
import SwitchStyled from "./SwitchStyled";

type Props = {
  left_class: string;
  left_span: string;
  right_class: string;
  right_span: string;
};

export default function Switch(props: Props) {
  const [isMale, setIsMale] = useState(false);
  const switchId = useId();

  const handleSwitchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsMale(event.target.checked);
  };

  const switchStyles = `switch ${isMale ? "male" : ""}`;

  return (
    <SwitchStyled className={switchStyles}>
      <span className={props.left_class}>{props.left_span}</span>
      <input type="checkbox" id={switchId} onChange={handleSwitchChange} />
      <span className={props.right_class}>{props.right_span}</span>
    </SwitchStyled>
  );
}
