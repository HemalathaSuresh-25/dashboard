import React from "react";
import { Link, useNavigate } from "react-router-dom";
import styled from "styled-components";
import { useAuth } from "../routes/AuthContext";

const Nav = styled.nav`
  background: #333;
  padding: 15px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  a {
    color: white;
    text-decoration: none;
    margin: 0 10px;
    font-weight: bold;

    &:hover {
      color: #fc7c7cff;
    }
  }

  button {
    background: transparent;
    border: none;
    color: white;
    font-weight: bold;
    cursor: pointer;

    &:hover {
      color: #fc7c7cff;
    }
  }
`;

const Navbar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Nav>
      <h2 style={{ color: "white" }}>My App</h2>
      <div>
        <Link to="/dashboard">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/profile">Profile</Link>
        <button onClick={handleLogout}>Logout</button>
      </div>
    </Nav>
  );
};

export default Navbar;
