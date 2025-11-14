import React from "react";
import styled from "styled-components";
import Chevron from "./assets/logo/chevron-down.svg";
import Award from "./assets/logo/award-03.svg";
import GradHat from "./assets/logo/graduation-hat-02.svg";
import Play from "./assets/logo/play.svg";
import Avatar from "./assets/images/Ellipse 4.png";

const Section = styled.section`
  h1 {
    font-size: 20px;
    margin-top: 30px;
    font-weight: 600;
    color: #0f172a;
    margin-bottom: 20px;
  }

  h3 {
    color: #2563eb;
    font-size: 20px;
    font-weight: 600;
    margin-bottom: 5px;
  }

  h4 {
    color: #334155;
    font-size: 16px;
    font-weight: 400;
    margin-bottom: 20px;
  }

  p {
    font-size: 16px;
    color: #334155;
    margin-top: 20px;
    margin-bottom: 30px;
  }

  hr {
    border: none;
    border-top: 1px solid #e2e8f0;
    margin: 30px 0;
  }

  .richard {
    display: flex;
    align-items: center;
    gap: 20px;
    margin-bottom: 20px;
  }

  .profile img {
    display: block;
    width: 100px;
    height: 100px;
    border-radius: 50%;
    object-fit: cover;
  }

  .item {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .stat {
    display: flex;
    align-items: center;
    font-size: 14px;
    font-weight: 400;
    color: #0f172a;

    img {
      margin-right: 8px;
    }
  }

  .container {
    max-width: 825px;
  }

  .syllabus {
    background: #fff;
    border-radius: 10px;
    overflow: hidden;
    border: 1px solid #e2e8f0;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  }

  .sylla {
    border-bottom: 1px solid #e2e8f0;
  }

  .header {
    padding: 35px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;

    @media (max-width: 583px) {
      flex-direction: column;
      align-items: flex-start;
      gap: 10px;
    }
  }

  .sytle {
    display: flex;
    align-items: center;

    .chevron {
      margin-right: 16px;

      img {
        width: 20px;
      }
    }

    h2 {
      font-size: 18px;
      font-weight: 600;
      color: #0f172a;
    }
  }

  .meta {
    display: flex;
    align-items: center;
    gap: 16px;
    font-size: 14px;
    color: #334155;
  }
`;

const Wrapper = styled.section`
  margin: 0 auto;
`;

const Instruct = () => {
  return (
    <Section id="courseMenu">
      <Wrapper>
        <div className="container">
          <div className="instr">
            <h1>Instructor</h1>
            <h3>Ronald Richards</h3>
            <h4>UI/UX Designer</h4>

            <div className="richard">
              <div className="profile">
                <img src={Avatar} alt="Ronald Richards" />
              </div>
              <div className="item">
                <span className="stat">
                  <img src={Award} alt="" /> 40,445 Reviews
                </span>
                <span className="stat">
                  <img src={GradHat} alt="" /> 500 Students
                </span>
                <span className="stat">
                  <img src={Play} alt="" /> 15 Courses
                </span>
              </div>
            </div>

            <p>
              With over a decade of industry experience, Ronald brings a wealth
              of practical knowledge to the classroom. He has played a pivotal
              role in designing user-centric interfaces for renowned tech
              companies, ensuring seamless and engaging user experiences.
            </p>

            <hr />
          </div>
        </div>
      </Wrapper>
    </Section>
  );
};

export default Instruct;
