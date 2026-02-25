import styled from "styled-components";

const CardStyled = styled.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  max-width: 900px;
  padding: 2em 3em;
  background: var(--formu-card-bg);
  border-radius: 5px;
  box-shadow: 5px -5px 10px 2px var(--formu-card-shadow);
  margin: 2em;
`;

export default CardStyled;
