import React from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import Design from "./assets/images/designer.png";
import Star from "./assets/logo/star.svg";

const Section = styled.section`
  margin-top: 90px;
  margin-bottom: 30px;
`;

const Wrapper = styled.section`
  max-width: 1200px;
  margin: auto;
  padding: 0 15px;
`;

const Header = styled.div`
    display: flex;
  justify-content: space-between;
  align-items: center;

  h2 {
    font-size: 24px;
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
  }
`;

const DesignerGrid = styled.div`
  display: flex;
  gap: 20px;
  justify-content: space-between;

  @media (max-width: 1080px) {
    justify-content: center;
    flex-wrap: wrap;
  }
`;

const Card = styled.div`
  background: #ffffff;
  border-radius: 16px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 12px;
  text-align: center;
  width: 23%;

  @media (max-width: 820px) {
    width: 31%;
    flex-wrap: wrap;
  }

  @media (max-width: 557px) {
    width: 100%;
    flex-wrap: wrap;
  }

  .image img {
    display: block;
    width: 100%;
    border-radius: 8px;
    margin-bottom: 15px;
  }

  h3 {
    font-size: 18px;
    font-weight: 600;
    color: #0f172a;
    margin-top: 20px;
  }

  h4 {
    font-size: 14px;
    font-weight: 400;
    color: #334155;
    margin-top: 8px;
  }

  hr {
    margin-top: 15px;
    border: 1px solid #e2e8f0;
  }

  .rating {
    display: flex;
    justify-content: space-between;
    margin-top: 15px;

    span {
      display: flex;
      align-items: center;
      gap: 5px;
      font-size: 12px;
      color: #0f172a;
    }

    .std {
      color: #334155;
    }
  }
`;

function Instructors() {
  const instructors = new Array(5).fill({
    name: "Ronald Richards",
    title: "UI/UX Designer",
    rating: "4.9",
    students: "2400 Students",
    image: Design,
  });

  const instructor = [
    { id: 1, name: "Top Instructors" },
  ];

  return (
    <Section>
      <Wrapper>
      {instructor.map((instructor) => (
      <Header key={instructor.id}>
        <h2>{instructor.name}</h2>
        <Link to={`/ins`}>See All</Link>
      </Header>
      ))}
        <DesignerGrid>
          {instructors.map((inst, index) => (
            <Card key={index}>
              <div className="image">
                <img src={inst.image} alt={inst.name} />
              </div>
              <h3>{inst.name}</h3>
              <h4>{inst.title}</h4>
              <hr />
              <div className="rating">
                <span>
                  <img src={Star} alt="star" /> {inst.rating}
                </span>
                <span className="std">{inst.students}</span>
              </div>
            </Card>
          ))}
        </DesignerGrid>
      </Wrapper>
    </Section>
  );
}

export default Instructors;
