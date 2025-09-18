import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardWrapper, MainContent, SidebarToggle } from "../styles/DashboardStyles";
import { CardGrid, Card } from "../styles/DashboardComponents";
import Tables from "../reusable/Tables";
import styled from "styled-components";
const ContentBox = styled.div`
  background: #fff;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  line-height: 1.6;
  margin-bottom: 20px;
  transition: all 0.3s ease-in-out;

  h3 {
    margin-bottom: 10px;
    color: #333;
  }

  p {
    color: #555;
  }

  ul {
    margin-top: 10px;
    padding-left: 20px;
    color: #444;
  }
`;
const Dashboard = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState("home");
  const navigate = useNavigate();
  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };
  const orderData = [
    { ID: "001", Customer: "Ancy", Product: "Laptop", Status: "Delivered" },
    { ID: "002", Customer: "Insha", Product: "Phone", Status: "Pending" },
    { ID: "003", Customer: "Anushya", Product: "HeadPhones", Status: "Shipped" },
    { ID: "004", Customer: "Mohan", Product: "Watch", Status: "Shipped" },
    { ID: "005", Customer: "Ram", Product: "iPad", Status: "Delivered" },
  ];
  const orderColumns = ["ID", "Customer", "Product", "Status"];
  return (
    <DashboardWrapper sidebarOpen={sidebarOpen}>
      <aside>
        <SidebarToggle onClick={() => setSidebarOpen(!sidebarOpen)}>
          {sidebarOpen ? "⏪ Collapse" : "⏩ Expand"}
        </SidebarToggle>
        <ul>
          <li>
            <button onClick={() => setActiveSection("home")}>🏠 {sidebarOpen && "Home"}</button>
          </li>
          <li>
            <button onClick={() => setActiveSection("info")}>ℹ️ {sidebarOpen && "Info"}</button>
          </li>
          <li>
            <button onClick={() => setActiveSection("detail")}>👤 {sidebarOpen && "Detail"}</button>
          </li>
        <li>
            <button onClick={handleLogout}>🚪 {sidebarOpen && "Logout"}</button>
        </li>
        </ul>
      </aside>
      <MainContent>
        <div className="mobile-toggle" style={{ marginBottom: "15px" }}>
          <button onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? "Close" : "Open"}
          </button>
        </div>
        {activeSection === "home" && (
          <>
            <h3>Dashboard Overview</h3>
            <CardGrid>
              <Card>
                <h4>Users</h4>
                <p>110</p>
              </Card>
              <Card>
                <h4>Orders</h4>
                <p>85</p>
              </Card>
            <Card>
                <h4>Revenue</h4>
                <p>$12,450</p>
            </Card>
            <Card>
                <h4>Feedback</h4>
                <p>34</p>
            </Card>
            </CardGrid>
            <Tables data={orderData} columns={orderColumns} title="Recent Orders" />
          </>
        )}
        {activeSection === "info" && (
          <ContentBox>
            <h3>About Us</h3>
            <p>
              Welcome to our dashboard system! We aim to provide a clean,
              interactive platform for managing users,
              orders, and business insights.
            </p>
            <ul>
              <li>Our mission is to simplify your workflow</li>
              <li>We provide real-time analytics</li>
              <li>Our team is available 24/7 for support</li>
            </ul>
          </ContentBox>
        )}{activeSection === "detail" && (
          <ContentBox>
            <h3>Details</h3>
            <p>Here you can manage your personal account settings and security preferences. 
             Keeping your profile up-to-date ensures better personalization and stronger account protection.
             Update your basic details such as your name, email address, and phone number. 
             This information is used to personalize your dashboard and keep you connected.
            </p>
            <ul>
              <li>Update profile information</li>
              <li>Change the password</li>
              <li>Do not share personal credentials</li>
              <li>Enable two-factor authentication</li>
              <li>View recent login activity</li>
            </ul>
          </ContentBox>
        )}
      </MainContent>
    </DashboardWrapper>
  );
};
export default Dashboard;
