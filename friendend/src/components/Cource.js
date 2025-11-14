import React from "react";
import styled from "styled-components";

const Section = styled.section`
  margin-top: 100px;
  background: #f8fafc;
`;

const Wrapper = styled.div`
  max-width: 1200px;
  width: 90%;
  margin: 0 auto;
`;

const CoursesContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 40px 0;
  gap: 30px;
  flex-wrap: wrap;

  @media (max-width: 820px) {
    flex-direction: column;
  }
`;

const CourseItem = styled.div`
  flex: 1;
  min-width: 200px;
  text-align: center;

  h2 {
    font-size: 32px;
    font-weight: 600;
    margin: 0;
    color: #343a40;
  }

  p {
    margin-top: 10px;
    color: #6c757d;
    font-size: 14px;
    font-weight: 400;
  }
`;

const Hr = styled.div`
  width: 5px;
  height: 60px;
  background-color: #e2e8f0;

  @media (max-width: 820px) {
    width: 60px;
    height: 2px;
  }
`;

function Course() {
  return (
    <Section>
      <Wrapper>
        <CoursesContainer>
          <CourseItem>
            <h2>250+</h2>
            <p>Courses by our best mentors</p>
          </CourseItem>
          <Hr />
          <CourseItem>
            <h2>1000+</h2>
            <p>Enrolled students worldwide</p>
          </CourseItem>
          <Hr />
          <CourseItem>
            <h2>15+</h2>
            <p>Years of experience</p>
          </CourseItem>
          <Hr />
          <CourseItem>
            <h2>2400+</h2>
            <p>Success stories shared</p>
          </CourseItem>
        </CoursesContainer>
      </Wrapper>
    </Section>
  );
}

export default Course;
