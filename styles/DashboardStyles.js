import styled from "styled-components";
export const DashboardWrapper = styled.div`
  display: grid;
  grid-template-columns: ${({ sidebarOpen }) =>
    sidebarOpen ? "200px auto" : "60px auto"};
  grid-template-areas: "sidebar main";
  min-height: 100vh;
  aside {
    grid-area: sidebar;
    background: #222;
    color:white;
    padding: 20px;
    transition: width 0.3s ease, padding 0.3s ease;
    overflow: hidden;
    width: ${({ sidebarOpen }) => (sidebarOpen ? "200px" : "60px")};
  }
  main {
    grid-area: main;
    padding: 20px;
    background: #f4f6f9;
  }
`;
export const MainContent = styled.main`
  background: #fff;
  padding: 20px;
  border-radius: 8px;
`;
export const SidebarToggle = styled.button`
  background: #444;
  color: white;
  border: none;
  padding: 8px;
  margin-bottom: 20px;
  cursor: pointer;
  width: 100%;
  border-radius:4px;
  font-size:14px;
  &:hover {
    background: #555;
  }
`;
