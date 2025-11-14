import React, { useState, useEffect } from "react";
import axios from "axios";
import styled, { createGlobalStyle } from "styled-components";
import { useNavigate } from "react-router-dom";
import logoMain from "./assets/logo/logo.svg";
import logoAlt from "./assets/logo/logo1.svg";

// -------------------- Global Styles --------------------
const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: "Inter", sans-serif;
    background: #f1f5f9;
  }
`;

// -------------------- Styled Components --------------------
const Wrapper = styled.section``;

const HeaderContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 20px;
  border-bottom: 1px solid #e2e8f0;
`;

const Left = styled.div`
  display: flex;
  align-items: center;
`;

const LogoImage = styled.img`
  height: 40px;
  margin-right: 10px;
`;

const BrandTitle = styled.h2`
  font-size: 18px;
  font-weight: 600;
  color: #334155;
`;

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
`;

const Button = styled.button`
  border: 1px solid #334155;
  padding: 8px 16px;
  border-radius: 6px;
  background: white;
  color: #334155;
  cursor: pointer;
  font-weight: 500;

  &:hover {
    background: #e2e8f0;
  }
`;

const ButtonPrimary = styled(Button)`
  background: #334155;
  color: #fff;

  &:hover {
    background: #1e293b;
  }
`;

const Container = styled.div`
  max-width: 800px;
  margin: 40px auto;
  padding: 20px;
  background: #f8fafc;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
`;

const PageTitle = styled.h2`
  font-size: 24px;
  font-weight: 600;
  color: #1e293b;
  margin-bottom: 20px;
  text-align: center;
`;

const PurchaseList = styled.ul`
  list-style: none;
  padding: 0;
`;

const PurchaseItem = styled.li`
  background: white;
  margin-bottom: 12px;
  padding: 15px 20px;
  border-radius: 10px;
  border: 1px solid #e2e8f0;
  display: flex;
  justify-content: space-between;
  align-items: center;

  &:hover {
    background: #f1f5f9;
    transition: 0.3s ease;
  }
`;

const CourseTitle = styled.span`
  font-size: 18px;
  font-weight: 500;
  color: #334155;
`;

const CoursePrice = styled.span`
  font-size: 16px;
  font-weight: 600;
  color: #2563eb;
`;

const AdminPanel = styled.div`
  border: 2px solid red;
  padding: 15px;
  margin-bottom: 25px;
  border-radius: 8px;
  background: #fff6f6;

  h2 {
    margin-bottom: 8px;
    color: #b91c1c;
  }

  p {
    color: #b91c1c;
  }
`;

// -------------------- Main Component --------------------
function Buy() {
  const [loggedInUser, setLoggedInUser] = useState(null);
  const [purchases, setPurchases] = useState([]);
  const navigate = useNavigate();

  // Load user and purchases
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    if (user) {
      setLoggedInUser(user);

      axios
        .get(`http://127.0.0.1:8000/api/purchases/${user.id}/`)
        .then((res) => setPurchases(res.data))
        .catch((err) => console.error(err));
    }
  }, []);

  // Navigate handlers
  const handleLogin = () => navigate("/login");
  const handleSignUp = () => navigate("/signup");

  return (
    <>
      <GlobalStyle />
      <Wrapper>
        <header>
          <HeaderContainer>
            <Left>
              <a href="/">
                <LogoImage src={logoMain} alt="Logo" />
              </a>
              <BrandTitle>Byway</BrandTitle>
            </Left>
            <Right>
              <a href="/">
                <LogoImage src={logoAlt} alt="Alt Logo" />
              </a>
              {!loggedInUser ? (
                <>
                  <Button onClick={handleLogin}>Log In</Button>
                  <ButtonPrimary onClick={handleSignUp}>Sign Up</ButtonPrimary>
                </>
              ) : (
                <span>Welcome, {loggedInUser.first_name}</span>
              )}
            </Right>
          </HeaderContainer>
        </header>

        <Container>
          {/* Admin Panel */}
          {loggedInUser?.is_staff && (
            <AdminPanel>
              <h2>Admin Panel</h2>
              <p>Only visible to staff/admin users.</p>
            </AdminPanel>
          )}

          <PageTitle>My Purchases</PageTitle>

          <PurchaseList>
            {purchases.length > 0 ? (
              purchases.map((p) => (
                <PurchaseItem key={p.id}>
                  <CourseTitle>{p.course?.title || "Unnamed Course"}</CourseTitle>
                  <CoursePrice>${p.course?.price || "0.00"}</CoursePrice>
                </PurchaseItem>
              ))
            ) : (
              <p>No purchases found.</p>
            )}
          </PurchaseList>
        </Container>
      </Wrapper>
    </>
  );
}

export default Buy;
