import React, { useState, useEffect } from "react";
import styled, { createGlobalStyle } from "styled-components";
import { useNavigate } from "react-router-dom";
import logoMain from "./assets/logo/logo.svg";
import logoAlt from "./assets/logo/logo1.svg";

// Global Styles
const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: "Inter", sans-serif;
  }
`;

const Wrapper = styled.section`
  header {
    padding: 10px 0;
    border-bottom: 1px solid #e2e8f0;
  }
`;

const HeaderContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
`;

const Left = styled.div`
  display: flex;
  align-items: center;
`;

const LogoImage = styled.img`
  display: block;
`;

const Title = styled.h2`
  font-size: 16px;
  font-weight: 500;
  color: #334155;
`;

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
`;

const RightImage = styled.img`
  display: block;
`;

const Button = styled.a`
  border: 1px solid #334155;
  padding: 10px;
  color: #334155;
  display: block;
  text-decoration: none;
  cursor: pointer;
`;

const ButtonPrimary = styled(Button)`
  background-color: #334155;
  color: #fff;
`;

function Header() {
  const [loggedInUser, setLoggedInUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) setLoggedInUser(user);
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/login"); // ✅ go to Login.js page
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    navigate("/signup"); // ✅ go to Signup.js page
  };

  return (
    <>
      <GlobalStyle />
      <Wrapper>
        <header>
          <HeaderContainer className="wrapper">
            <Left>
              <a href="/">
                <LogoImage src={logoMain} alt="Logo" />
              </a>
              <Title>Byway</Title>
            </Left>
            <Right>
              <a href="/">
                <RightImage src={logoAlt} alt="Alt Logo" />
              </a>
              <>
                <Button href="#" onClick={handleLogin}>
                  Log In
                </Button>
                <ButtonPrimary href="#" onClick={handleSignUp}>
                  Sign Up
                </ButtonPrimary>
              </>
            </Right>
          </HeaderContainer>
        </header>
      </Wrapper>
    </>
  );
}

export default Header;
