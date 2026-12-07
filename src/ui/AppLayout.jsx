/*

import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import styled from "styled-components";

const StyledAppLayout = styled.div`
  display: grid;
  grid-template-columns: 26rem 1fr;
  grid-template-rows: auto 1fr;
  height: 100vh;
`;

const Main = styled.main`
  background-color: var(--color-grey-50);
  padding: 4rem 4.8rem 6.4rem;
  overflow-y: auto;
  overflow-x: hidden;
  min-width: 0;

  @media (max-width: 768px) {
    padding: 2.4rem;
  }

  @media (max-width: 600px) {
    padding: 1.6rem;
  }
`;

const Container = styled.div`
  max-width: 120rem;
  min-width: 0;
  width: 100%;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 3.2rem;

  @media (max-width: 600px) {
    gap: 2rem;
  }
`;

function AppLayout() {
  return (
    <StyledAppLayout>
      <Header />
      <Sidebar />
      <Main>
        <Container>
          <Outlet />
        </Container>
      </Main>
    </StyledAppLayout>
  );
}

export default AppLayout;

*/

import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import styled from "styled-components";

const StyledAppLayout = styled.div`
  display: grid;
  grid-template-columns: 26rem minmax(0, 1fr);
  grid-template-rows: auto minmax(0, 1fr);
  height: 100vh;

  & > header {
    grid-column: 2;
    grid-row: 1;
  }

  & > aside {
    grid-column: 1;
    grid-row: 1 / -1;
  }

  & > main {
    grid-column: 2;
    grid-row: 2;
  }

  @media (max-width: 768px) {
    grid-template-columns: 22rem minmax(0, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto auto minmax(0, 1fr);
    height: 100vh;
    height: 100dvh;

    & > header {
      grid-column: 1;
      grid-row: 1;
    }

    & > aside {
      grid-column: 1;
      grid-row: 2;
    }

    & > main {
      grid-column: 1;
      grid-row: 3;
    }
  }
`;

const Main = styled.main`
  background-color: var(--color-grey-50);
  padding: 4rem 4.8rem 6.4rem;
  overflow-y: auto;
  overflow-x: hidden;
  min-width: 0;
  min-height: 0;

  @media (max-width: 768px) {
    padding: 2.4rem;
  }

  @media (max-width: 600px) {
    padding: 1.6rem;
  }
`;

const Container = styled.div`
  max-width: 120rem;
  width: 100%;
  min-width: 0;
  margin: 0 auto;

  display: flex;
  flex-direction: column;
  gap: 3.2rem;

  @media (max-width: 600px) {
    gap: 2rem;
  }
`;

function AppLayout() {
  return (
    <StyledAppLayout>
      <Header />
      <Sidebar />

      <Main>
        <Container>
          <Outlet />
        </Container>
      </Main>
    </StyledAppLayout>
  );
}

export default AppLayout;
