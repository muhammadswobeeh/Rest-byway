import React from "react";
import styled from "styled-components";
import spotlightImg from "./assets/images/spotlight.png";

const Section = styled.section`
  padding-top: 16px;
`;

const Container = styled.div`
  max-width: 1200px;
  width: 90%;
  margin: 0 auto;
`;

const MainContent = styled.div`
  display: flex;
  justify-content: space-between;

  gap: 30px;

  @media (max-width: 640px) {
    flex-direction: column;
  }
`;

const Left = styled.div`
  width: 48%;
  margin: auto 0;

  h1 {
    font-size: 40px;
    font-weight: 700;
    color: #0f172a;
    width: 74%;

    @media (max-width: 1080px) {
      width: 90%;
    }

    @media (max-width: 986px) {
      width: 95%;
    }

    @media (max-width: 897px) {
      width: 100%;
    }
  }

  p {
    margin-top: 16px;
    font-size: 16px;
    font-weight: 400;
    color: #334155;
    margin-bottom: 40px;
    width: 98%;
  }

  a {
    background: #3b82f6;
    padding: 17px 30px;
    border-radius: 8px;
    color: #fff;
    display: block;
    width: max-content;
    text-decoration: none;

    &:hover {
      background: #2563eb;
    }
  }

  @media (max-width: 640px) {
    width: 100%;
    text-align: center;

    a {
      margin: 0 auto;
    }
  }
`;

const Right = styled.div`
  width: 48%;

  img {
    width: 100%;
    display: block;
  }

  @media (max-width: 640px) {
    width: 100%;
    display: flex;
    justify-content: center;

    img {
      width: auto;
      max-width: 100%;
      height: auto;
    }
  }
`;

function Main() {
  return (
    <Section>
      <Container>
        <MainContent>
          <Left>
            <h1>Unlock Your Potential with Byway</h1>
            <p>
              Welcome to Byway, where learning knows no bounds. We believe that
              education is the key to personal and professional growth, and
              we're here to guide you on your journey to success.
            </p>
            <a href="#">Start your instructor journey</a>
          </Left>
          <Right>
            <img src={spotlightImg} alt="Spotlight" />
          </Right>
        </MainContent>
      </Container>
    </Section>
  );
}

export default Main;
