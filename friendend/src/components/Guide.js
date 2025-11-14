import React from "react";
import styled from "styled-components";
import { Link } from "react-router-dom";
import Rectangle from "./assets/images/Rectangle 1080.png";
import Rate from "./assets/logo/ratings.png";

// Styled Components
const Section = styled.section`
  margin-top: 90px;
`;

const Wrapper = styled.div`
  max-width: 1200px;
  margin: auto;
  padding: 20px 15px;
`;

const TopRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;

  h2 {
    font-size: 24px;
    font-weight: 600;
    color: #0f172a;
    margin-bottom: 20px;
  }

  a {
    text-decoration: none;
    color: #0000ee;
    position: relative;
    top: -9px;
    font-weight: 500;
  }

  @media (max-width: 600px) {
    align-items: center;
    gap: 10px;
  }
`;

const CourseGrid = styled.div`
  display: flex;
  gap: 20px;
  margin-top: 20px;
  justify-content: space-between;

  @media (max-width: 980px) {
    flex-wrap: wrap;
    justify-content: center;
  }
`;

const Card = styled.div`
  background: white;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 13px;
  width: 23%;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-4px);
  }

  @media (max-width: 1080px) {
    width: 30%;
  }

  @media (max-width: 820px) {
    width: 48%;
  }

  @media (max-width: 557px) {
    width: 100%;
  }

  img {
    width: 100%;
    border-radius: 8px;
    display: block;
  }

  h3 {
    font-size: 18px;
    margin: 10px 0;
    color: #0f172a;
  }

  p {
    font-size: 14px;
    color: #334155;
    margin: 5px 0;
  }

  .rating {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-top: 10px;

    img {
      width: 80px;
    }

    small {
      font-size: 12px;
      color: #334155;
    }
  }

  strong {
    font-size: 20px;
    font-weight: 600;
    color: #0f172a;
    display: block;
    margin-top: 10px;
  }
`;

const Guide = () => {
  const categories = [
    { id: 1, name: "Top Course" },
  ];

  const courses = [
    {
      id: 1,
      title: "Beginner’s Guide to Design",
      author: "Ronald Richards",
      image: Rectangle,
      icon: Rate,
      rating: 1200,
      hours: 22,
      lectures: 155,
      level: "Beginner",
      price: "$149.9",
    },
    {
      id: 2,
      title: "Beginner’s Guide to Trade",
      author: "Cristiano",
      image: Rectangle,
      icon: Rate,
      rating: 1200,
      hours: 18,
      lectures: 120,
      level: "Beginner",
      price: "$149.9",
    },
    {
      id: 3,
      title: "Beginner’s Guide to Devops",
      author: "Messi",
      image: Rectangle,
      icon: Rate,
      rating: 1200,
      hours: 22,
      lectures: 155,
      level: "Beginner",
      price: "$149.9",
    },
    {
      id: 4,
      title: "Beginner’s Guide to Cyber",
      author: "Neymar",
      image: Rectangle,
      icon: Rate,
      rating: 1200,
      hours: 22,
      lectures: 155,
      level: "Beginner",
      price: "$149.9",
    },
  ];

  return (
    <Section>
      <Wrapper>
        {categories.map((cat) => (
          <TopRow key={cat.id}>
            <h2>{cat.name}</h2>
            <Link to={`/about/${cat.id}`}>See All</Link>
          </TopRow>
        ))}

        <CourseGrid>
          {courses.map((course) => (
            <Card key={course.id}>
              <Link to={`/about/${course.id}`} style={{ textDecoration: "none" }}>
                <img src={course.image} alt={course.title} />
                <h3>{course.title}</h3>
                <p>By {course.author}</p>
                <div className="rating">
                  <img src={course.icon} alt="Rating" />
                  <small>({course.rating} Ratings)</small>
                </div>
                <p>
                  {course.hours} Total Hours. {course.lectures} Lectures. {course.level}
                </p>
                <strong>{course.price}</strong>
              </Link>
            </Card>
          ))}
        </CourseGrid>
      </Wrapper>
    </Section>
  );
};

export default Guide;
