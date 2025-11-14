import React from "react";
import JourneyImg from "./assets/images/image 10.png";
import Arrow from "./assets/logo/Icon.svg";
import styled from "styled-components";

const Section = styled.section`
  margin-top: 90px;
`;

const Wrapper = styled.section`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 15px;
`;

const JourneyContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 10rem;
  margin-left: 25px;

  @media (max-width: 820px) {
    flex-direction: column;
    margin-left: 0;
    gap: 2rem;
  }
`;

const ImageWrapper = styled.div`
  img {
    display: block;
    margin: 0 auto;

    @media (max-width: 480px) {
      width: 77%;
      margin-left: 35px;
    }
  }
`;

const TextContent = styled.div`
  h2 {
    font-size: 20px;
    font-weight: 600;
    color: #000000;

    @media (max-width: 480px) {
      margin-left: 40px;
    }
  }

  p {
    font-size: 16px;
    margin-top: 10px;
    margin-bottom: 30px;
    font-weight: 400;
    color: #1d2939;
    width: 71%;

    @media (max-width: 820px) {
      width: 100%;
    }

    @media (max-width: 480px) {
      margin-left: 40px;
      width: 80%;
    }
  }
`;

const ButtonWrapper = styled.div`
  @media (max-width: 480px) {
    margin-left: 40px;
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
    width: 16px;
    height: 16px;
  }

  @media (max-width: 348px) {
    padding: 17px 7px;
  }

  @media (max-width: 320px) {
    padding: 17px 7px;
  }
`;

function Journey() {
  return (
    <Section id="journey">
      <Wrapper>
        <JourneyContainer>
          <ImageWrapper>
            <img src={JourneyImg} alt="Instructor" />
          </ImageWrapper>
          <TextContent>
            <h2>Become an Instructor</h2>
            <p>
              Instructors from around the world teach millions of students on
              Byway. We provide the tools and skills to teach what you love.
            </p>
            <ButtonWrapper>
              <Button href="#">
                Start Your Instructor Journey
                <img src={Arrow} alt="Arrow icon" />
              </Button>
            </ButtonWrapper>
          </TextContent>
        </JourneyContainer>
      </Wrapper>
    </Section>
  );
}

export default Journey;
