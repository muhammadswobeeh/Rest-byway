import React, { useState } from "react";
import styled, { createGlobalStyle } from "styled-components";
import Syllabus from "./Syllabus";
import Review from "./Review";
import Instruct from "./Instruct";

const GlobalStyle = createGlobalStyle`
  @font-face {
    font-family: "Inter";
    src: url("./assets/fonts/Inter-Regular.woff2") format("woff2"),
         url("./assets/fonts/Inter-Regular.woff") format("woff");
    font-weight: normal;
    font-style: normal;
    font-display: swap;
  }

  @font-face {
    font-family: "Inter";
    src: url("./assets/fonts/Inter-Italic.woff2") format("woff2"),
         url("./assets/fonts/Inter-Italic.woff") format("woff");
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

  .subheading {
    font-size: 24px;
    font-weight: 600;
  }

  .wrapper {
    max-width: 1200px;
    width: 90%;
    margin: 0 auto;
  }

  hr {
    border: none;
    border-top: 1px solid #e2e8f0;
    margin: 30px 0;
  }
`;

const CourseMenuWrapper = styled.section``;

const Wrapper = styled.section`
  max-width: 1200px;
  width: 90%;
  margin: 0 auto;
`;

const ListContainer = styled.div`
  padding: 50px 0;
`;

const MenuList = styled.ul`
  display: flex;
  gap: 30px;
  width: 200px;

  @media (max-width: 560px) {
    width: 100%;
    flex-direction: column;
    text-align: center;
  }
`;

const MenuItem = styled.li`
  font-size: 14px;
  font-weight: 400;
  color: #0f172a;
  padding: 20px;
  margin: 5px 0;
  cursor: pointer;
  border: 1px solid #eff6ff;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  border-radius: 4px;
  transition: background-color 0.3s;

  &.selected {
    background: #eff6ff;
    color: #000;
  }
`;

const Divider = styled.hr`
  width: 60%;
  margin: 30px 0;
  border: 1px solid #e2e8f0;
`;

const Title = styled.h1`
  color: #0f172a;
  font-size: 20px;
  margin-bottom: 20px;
  font-weight: 600;
`;

const Paragraph = styled.p`
  margin-bottom: 20px;
  font-size: 16px;
  line-height: 1.5em;
  font-weight: 400;
  color: #334155;
  width: 70%;

  @media (max-width: 820px) {
    width: 100%;
  }
`;

const menuItems = ["Description", "Instructor", "Syllabus", "Reviews"];

const contentMap = {
  Description: [
    {
      title: "Course Description",
      text: `This interactive e-learning course will introduce you to User 
             Experience (UX) design, the art of creating products and services 
             that are intuitive, enjoyable, and user-friendly. Gain a solid 
             foundation in UX principles and learn to apply them in real-world 
             scenarios through engaging modules and interactive exercises.`,
    },
    {
      title: "Certification",
      text: `At Byway, we understand the significance of formal recognition 
             for your hard work and dedication to continuous learning. Upon successful 
             completion of our courses, you will earn a prestigious certification 
             that not only validates your expertise but also opens doors to new 
             opportunities in your chosen field.`,
    },
  ],
  Reviews: [
    {
      title: "Student Reviews",
      text: `The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters,
             as opposed to using 'Content here, content here', making it look like readable English. Many 
             desktop publishing packages and web page editors now use Lorem Ipsum as their default model 
             text, and a search for 'lorem ipsum' will uncover many web sites still in their infancy. Various 
             versions have evolved over the years, sometimes by accident, sometimes on purpose.`,
    },
    {
      title: "Certification",
      text: `To provide effective short text feedback on a certification review, focus on being 
             clear, concise, and constructive. Briefly mention the specific area of the certification 
             that is being reviewed, highlight both strengths and areas for improvement, and offer 
             suggestions for growth. Be respectful and professional in your tone`,
    },
  ],
};

function CourseMenu() {
  const [selected, setSelected] = useState("Description");

  const renderContent = () => {
    switch (selected) {
      case "Syllabus":
        return(
          <>
            <Title>Syllabus</Title>
            <Paragraph>This course is structured into several interactive modules designed to build your understanding 
                       of User Experience (UX) design step-by-step. Each module includes engaging lessons, practical 
                       exercises, and real-world case studies to solidify your skills.
            </Paragraph> 
            <Title>Certification</Title>
            <Paragraph>certification short texts are all valuable components of quality assurance in education. 
                       Reviews provide qualitative feedback on courses, teaching methods, and overall learning experience,
                       helping to identify areas for improvement.
            </Paragraph>
              <Syllabus />
          </> ) ;
      case "Reviews":
        return(
          <>
          <Title>Review</Title>
            <Paragraph>guiding updates to ensure alignment with learning objectives and industry needs. 
                       Certification short texts offer concise feedback on the effectiveness of a training 
                       program or certification process, often highlighting specific skills or knowledge gained
            </Paragraph> 
            <Title>Certification</Title>
            <Paragraph>A syllabus certification feedback text should be concise and actionable, focusing 
                       on specific aspects of the syllabus that can be improved. It should highlight both strengths 
                       and areas needing attention
            </Paragraph>
           <Review />;
          </>)
      case "Instructor":
        return (
          <>
            <Title>Instructor</Title>
            <Paragraph>Learn from industry professionals who bring real-world experience and insights. 
                       Our instructors are dedicated to providing engaging, practical, and effective 
                       learning experiences tailored to your goals.
            </Paragraph>
            <Title>Certification</Title>
            <Paragraph>the significance of formal recognition for your hard work and dedication 
                       to continuous learning. Upon successful completion of our courses, you will earn
                       a prestigious certification that not only validates your expertise but also opens 
                       doors to new opportunities
            </Paragraph>
            <Instruct/>
          </>
        );
      case "Description":
      default:
        return contentMap[selected]?.map(({ title, text }, index) => (
          <React.Fragment key={index}>
            <Title>{title}</Title>
            <Paragraph>{text}</Paragraph>
          </React.Fragment>
        ));
    }
  };

  return (
    <>
      <GlobalStyle />
      <CourseMenuWrapper>
        <Wrapper>
          <ListContainer>
            <MenuList>
              {menuItems.map((item) => (
                <MenuItem
                  key={item}
                  className={selected === item ? "selected" : ""}
                  onClick={() => setSelected(item)}
                >
                  {item}
                </MenuItem>
              ))}
            </MenuList>
            <Divider />
          </ListContainer>

          {renderContent()}

          <hr />
        </Wrapper>
      </CourseMenuWrapper>
    </>
  );
}

export default CourseMenu;
