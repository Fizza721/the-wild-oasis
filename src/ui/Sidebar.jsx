import styled from "styled-components";
import Logo from "./Logo";
import MainNav from "./MainNav";

const StyledSideBar = styled.aside`
  background-color: var(--color-grey-0);
  padding: 3.2rem 2.4rem;
  border-right: 1px solid var(--color-grey-100);

  grid-row: 1 / -1;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;

  /* Tablet */
  @media (max-width: 768px) {
    padding: 2rem 1.6rem;
  
    /* Mobile */
  @media (max-width: 600px) {
    grid-row: auto;
    grid-column: 1 / -1;

    flex-direction: row;
    align-items: center;
    justify-content: space-between;

    padding: 1.2rem 1.6rem;

    border-right: none;
    border-bottom: 1px solid var(--color-grey-100);

    gap: 1.6rem;
  
    }
`;

function Sidebar() {
  return (
    <StyledSideBar>
      <Logo />
      <MainNav />
    </StyledSideBar>
  );
}

export default Sidebar;
