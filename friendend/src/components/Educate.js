import React from "react";
import styled from "styled-components";
import Arrow from "./assets/logo/Icon.svg";
import EducateImg from "./assets/images/image 11.png";

const Section = styled.section`
  margin-top: 90px;
  padding-bottom: 50px;
`;

const Wrapper = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 15px;
`;

const EducateContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 5rem;

  @media (max-width: 1080px) {
    gap: 30px;
  }

  @media (max-width: 820px) {
    flex-direction: column;
    text-align: center;
  }
`;

const Left = styled.div`
  h2 {
    font-size: 20px;
    font-weight: 600;
    color: #000000;
  }

  p {
    font-size: 16px;
    margin-top: 10px;
    font-weight: 400;
    color: #1d2939;
    width: 66%;
    margin-bottom: 20px;

    @media (max-width: 820px) {
      width: 100%;
    }
  }

  @media (max-width: 480px) {
    margin-left: 40px;
    text-align: left;
  }
`;

const Button = styled.a`
  background: #020617;
  padding: 17px 30px;
  border-radius: 8px;
  color: #fff;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 10px;
  width: max-content;
  transition: background 0.3s ease;

  &:hover {
    background: #1e293b;
  }

  img {
    display: block;
    width: 16px;
    height: 16px;
  }

  @media (max-width: 348px) {
    padding: 17px 10px;
  }
`;

const Right = styled.div`
  img {
    display: block;

    @media (max-width: 480px) {
      width: 77%;
      margin-left: 35px;
    }
  }
`;

function Educate() {
  return (
    <Section id="educate">
      <Wrapper>
        <EducateContainer>
          <Left>
            <h2>Transform your life through education</h2>
            <p>
              Learners around the world are launching new careers, advancing in
              their fields, and enriching their lives.
            </p>
            <Button href="#">
              Checkout Courses
              <img src={Arrow} alt="Arrow icon" />
            </Button>
          </Left>
          <Right>
            <img src={EducateImg} alt="Educate illustration" />
          </Right>
        </EducateContainer>
      </Wrapper>
    </Section>
  );
}

export default Educate;
