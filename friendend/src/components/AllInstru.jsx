import React from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import Design from "./assets/images/designer.png";
import Star from "./assets/logo/star.svg";
import Footer from "./Footer";
import Header1 from "./Header";

// Styled Components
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
`;

const DesignerGrid = styled.div`
  display: flex;
  gap: 20px;
  justify-content: space-between;
  flex-wrap: wrap;
  margin-bottom: 40px;

  @media (max-width: 1080px) {
    justify-content: center;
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
  }

  @media (max-width: 557px) {
    width: 100%;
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
  const instructors = [
    {
      name: "Ronald Richards",
      title: "UI/UX Designer",
      rating: "4.9",
      students: "2400 Students",
      image: Design,
    },
    {
      name: "Emma Watson",
      title: "Web Developer",
      rating: "4.6",
      students: "3000 Students",
      image: Design,
    },
    {
      name: "Chris Evans",
      title: "Frontend Engineer",
      rating: "4.8",
      students: "2700 Students",
      image: Design,
    },
    {
      name: "Maya Patel",
      title: "Backend Developer",
      rating: "4.9",
      students: "2100 Students",
      image: Design,
    },
    {
        name: "Maya",
        title: "Backend Developer",
        rating: "4.9",
        students: "2100 Students",
        image: Design,
      },
      {
        name: "Patel",
        title: "Backend Developer",
        rating: "4.9",
        students: "2100 Students",
        image: Design,
      },
      {
        name: "Jackson",
        title: "Backend Developer",
        rating: "4.9",
        students: "2100 Students",
        image: Design,
      },
      {
        name: "Mubashir",
        title: "Backend Developer",
        rating: "4.9",
        students: "2100 Students",
        image: Design,
      },
      {
        name: "John",
        title: "Backend Developer",
        rating: "4.9",
        students: "2100 Students",
        image: Design,
      },
      {
        name: "Rashik",
        title: "Backend Developer",
        rating: "4.9",
        students: "2100 Students",
        image: Design,
      },
      {
        name: "Zara",
        title: "Backend Developer",
        rating: "4.9",
        students: "2100 Students",
        image: Design,
      },
      {
        name: "Abraham",
        title: "Backend Developer",
        rating: "4.9",
        students: "2100 Students",
        image: Design,
      },
  ];

  return (
   <>
    <Header1 />
    <Section>
      <Wrapper>
        <Header>
          <h2>Top Instructors</h2>
          <Link to="">See All</Link>
        </Header>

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
    <Footer />
   </>
  );
}

export default Instructors;
