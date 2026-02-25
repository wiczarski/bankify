import styled from "styled-components";

const SwitchStyled = styled.div`
  display: flex;
  align-items: center;

  & span {
    margin: 0.5em;
    font-size: 1.1em;
    font-weight: bold;
  }

  &.male span {
    --swiched-female: var(--switch-disabled);
    --swiched-male: var(--switch-female);
  }

  & .male {
    color: var(--swiched-female, var(--switch-male));
  }

  & .female {
    color: var(--swiched-male, var(--switch-disabled));
  }

  & input {
    appearance: none;
    -webkit-appearance: none;
    -moz-appearance: none;
    width: 38px;
    height: 19px;
    border: 1px solid var(--hover-border, var(--switch-border));
    border-radius: 11px;
    box-shadow: var(--f-bs, none);
    display: inline-block;
    margin: 0;
    cursor: pointer;
    position: relative;
    background: var(--checked-bg, var(--switch-male));
    transition:
      background 0.2s,
      border-color 0.3s,
      box-shadow 0.2s;
  }

  & input:after {
    content: "";
    display: block;
    position: absolute;
    top: 1px;
    left: 2px;
    border-radius: 50%;
    width: 17px;
    height: 15px;
    background: var(--checked-thumb-bg, --switch-thumb-female);
    background: white;
    transition: transform 0.3s cubic-bezier(0.2, 0.85, 0.32, 1.2);
    transform: translateX(var(--thumb-trans-x, 0));
  }

  & input:checked {
    --checked-bg: var(--switch-female);
    --thumb-trans-x: 15px;
    --checked-thumb-bg: var(--switch-thumb-male);
    --checked-span-male: var(--switch-disabled);
    --checked-span-female: var(--switch-female);
  }

  & input:hover {
    --hover-border: var(--switch-border-hover);
  }

  & input:focus {
    --f-bs: var(--switch-box-shadow);
  }
`;

export default SwitchStyled;
