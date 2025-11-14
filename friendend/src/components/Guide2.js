import React from 'react';
import styled from 'styled-components';
import Rectangle from './assets/images/Rectangle 1080.png';
import Rate from './assets/images/Rating.png';

const Section = styled.section`
  margin-top: 90px;
  padding-bottom: 90px;

  @media (max-width: 720px) {
    margin-top: 60px;
    padding-bottom: 60px;
  }
`;

const Wrapper = styled.section`
  max-width: 1200px;
  width: 90%;
  margin: 0 auto;
`;

const GuideContainer = styled.div``;

const BeginnerSection = styled.div`
  padding-top: 20px;
`;

const Top = styled.div`
  h2 {
    margin-bottom: 20px;
    font-size: 20px;
    font-weight: 600;
    color: #0f172a;
  }
`;

const CourseContainer = styled.div`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  margin-top: 20px;
  gap: 20px;
`;

const Card = styled.div`
  background: white;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 13px;
  width: 23%;

  h3 {
    font-size: 18px;
    margin: 10px 0;
    color: #000;
  }

  p {
    font-size: 14px;
    color: #334155;
    margin-top: 10px;

    &.price {
      font-weight: 600;
      font-size: 20px;
      color: #0f172a;
    }

    &.total {
      width: 100%;
    }
  }

  .image {
    width: 100%;
    border-radius: 8px;
  }

  .star {
    margin-top: 10px;
    display: flex;
    align-items: center;
    gap: 7px;

    img {
      display: block;
    }

    small {
      font-size: 12px;
      color: #000;
    }
  }

  // Responsive breakpoints
  @media (max-width: 1024px) {
    width: 47%;
  }

  @media (max-width: 768px) {
    width: 47%;
  }

  @media (max-width: 560px) {
    width: 100%;
  }
`;


const Guide2 = () => {
  const courses = [
    {
      title: "Beginner’s Guide to Design",
      author: "Ronald Richards",
      rating: 1200,
      hours: 22,
      lectures: 155,
      level: "Beginner",
      price: "$149.9",
      image: Rectangle,
    },
    {
      title: "Beginner’s Guide to Design",
      author: "Cristiano",
      rating: 1100,
      hours: 18,
      lectures: 120,
      level: "Beginner",
      price: "$149.9",
      image: Rectangle,
    },
    {
      title: "Beginner’s Guide to Design",
      author: "Messi",
      rating: 1300,
      hours: 24,
      lectures: 160,
      level: "Beginner",
      price: "$149.9",
      image: Rectangle,
    },
    {
      title: "Beginner’s Guide to Design",
      author: "Neymar",
      rating: 1400,
      hours: 20,
      lectures: 140,
      level: "Beginner",
      price: "$149.9",
      image: Rectangle,
    },
  ];

  return (
    <Section>
      <Wrapper>
        <GuideContainer>
          <BeginnerSection>
            <Top>
              <h2>More Courses Like This</h2>
            </Top>
            <CourseContainer>
              {courses.map((course, index) => (
                <Card key={index}>
                  <img src={course.image} alt="Course" className="image" />
                  <h3>{course.title}</h3>
                  <p>By {course.author}</p>
                  <div className="star">
                    <img src={Rate} alt="Ratings" />
                    <small>({course.rating} Ratings)</small>
                  </div>
                  <p className="total">
                    {course.hours} Total Hours. {course.lectures} Lectures. {course.level}
                  </p>
                  <p className="price">{course.price}</p>
                </Card>
              ))}
            </CourseContainer>
          </BeginnerSection>
        </GuideContainer>
      </Wrapper>
    </Section>
  );
};

export default Guide2;
