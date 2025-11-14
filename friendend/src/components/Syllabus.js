import React from "react";
import styled from "styled-components";
import Chevron from "./assets/logo/chevron-down.svg";

const Section = styled.section`
  padding-bottom: 30px;
`;

const Wrapper = styled.div`
  margin: 0 auto;

  h1 {
    font-size: 20px;
    margin-bottom: 20px;
    color: #0f172a;
    font-weight: 600;
  }

  .syllabus {
    background-color: #fff;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
    border: 1px solid #e2e8f0;
    max-width: 825px;
  }

  .sylla {
    border-bottom: 1px solid #e2e8f0;
  }

  .header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 35px;
  cursor: pointer;
  position: relative;

    @media (max-width: 540px) {
        flex-direction: column;
        align-items: flex-start;
        gap: 16px;
    }
  }


  .titleRow {
    display: flex;
    align-items: center;

    .chevron {
      margin-right: 16px;
      transition: transform 0.3s ease;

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
    color: #666;
    font-size: 14px;

    span {
      margin-right: 16px;
      font-size: 14px;
      font-weight: 400;
      color: #334155;
    }
  }
`;

const Syllabus = () => {
  const syllabusItems = [
    "Introduction to UX Design",
    "User Research & Personas",
    "Wireframing Basics",
    "Design Systems",
    "Prototyping & Testing",
  ];

  return (
    <Section id="courseMenu">
      <Wrapper>
        <h1>Syllabus</h1>
        <div className="syllabus">
          {syllabusItems.map((title, index) => (
            <div className="sylla" key={index}>
              <div className="header">
                <div className="titleRow">
                  <div className="chevron">
                    <img src={Chevron} alt="Expand" />
                  </div>
                  <h2>{title}</h2>
                </div>
                <div className="meta">
                  <span>5 Lessons</span>
                  <span>1 hour</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <hr />
      </Wrapper>
    </Section>
  );
};

export default Syllabus;
