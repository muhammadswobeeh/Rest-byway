import React from "react";
import styled, { createGlobalStyle } from "styled-components";
import Logo from "./assets/logo/logo.svg";
import Heart from "./assets/logo/heart.svg";
import Shop from "./assets/logo/logo1.svg";
import Bell from "./assets/logo/bell-01.svg";

const GlobalStyle = createGlobalStyle`
  @font-face {
    font-family: "Inter";
    src: url("/assets/fonts/Inter-Regular.woff2") format("woff2"),
         url("/assets/fonts/Inter-Regular.woff") format("woff");
    font-weight: normal;
    font-style: normal;
    font-display: swap;
  }

  @font-face {
    font-family: "Inter";
    src: url("/assets/fonts/Inter-Italic.woff2") format("woff2"),
         url("/assets/fonts/Inter-Italic.woff") format("woff");
    font-weight: normal;
    font-style: italic;
    font-display: swap;
  }

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: "Inter", sans-serif;
  }

  ul, li, a {
    list-style: none;
    text-decoration: none;
  }
`;

const Wrapper = styled.section`
  max-width: 1200px;
  width: 90%;
  margin: 0 auto;
`;

const Header = styled.header`
  padding: 10px 0;
  border-bottom: 1px solid #e2e8f0;
`;

const HeaderContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Left = styled.div`
  display: flex;
  align-items: center;

  h2 {
    font-size: 16px;
    font-weight: 500;
    color: #334155;
    margin-left: 10px;
  }

  img {
    display: block;
  }
`;

const Right = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;

  img {
    display: block;
  }

  h6 {
    background: #334155;
    color: #fff;
    padding: 10px;
    width: 30px;
    border-radius: 20px;
    text-align: center;
  }
`;

function Head() {
  return (
    <>
      <GlobalStyle />
      <Header>
        <Wrapper>
          <HeaderContainer>
            <Left>
              <a href="#">
                <img src={Logo} alt="Logo" />
              </a>
              <h2>Byway</h2>
            </Left>
            <Right>
              <a href="#">
                <img src={Heart} alt="Heart" />
              </a>
              <a href="#">
                <img src={Shop} alt="Shop" />
              </a>
              <a href="#">
                <img src={Bell} alt="Bell" />
              </a>
              <a href="#">
                <h6>J</h6>
              </a>
            </Right>
          </HeaderContainer>
        </Wrapper>
      </Header>
    </>
  );
}

export default Head;
