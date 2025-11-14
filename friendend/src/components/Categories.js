import React from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import Astrology from "./assets/logo/Group 136 (1).svg";
import Development from "./assets/logo/Group 136.svg";
import Marketing from "./assets/logo/Group 136 (2).svg";
import Physics from "./assets/logo/Group 136 (3).svg";

const Section = styled.section`
  margin-top: 90px;
`;

const Wrapper = styled.div`
  max-width: 1200px;
  margin: auto;
  width: 90%;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;

  h1 {
    font-size: 24px;
    margin-bottom: 20px;
    color: #0f172a;
  }

  a {
   text-decoration: none;
    color: #0000ee;
    position: relative;
    font-weight: 500;
}
  }

  @media (max-width: 600px) {
    align-items: center;
    gap: 10px;
  }
`;

const CategoriesContainer = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 30px;
  margin-top: 20px;
  margin-bottom: 20px;

  @media (max-width: 820px) {
    justify-content: center;
    flex-wrap: wrap;
  }
`;

const CategoryItem = styled.div`
  background-color: #ffffff;
  border: 1px solid #e0e0e0;
  border-radius: 12px;
  padding: 25px;
  width: 270px;
  text-align: center;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);

  img {
    display: block;
    margin: 0 auto 10px;
  }

  h2 {
    font-size: 24px;
    margin: 10px 0 5px;
    color: #0f172a;
  }

  p {
    font-size: 16px;
    color: #6c757d;
  }

  @media (max-width: 600px) {
    width: 100%;
  }
`;

const categorie = [
  { id: 1, name: "Top Categories" },
];

function Categories() {
  return (
    <Section>
      <Wrapper>
      {categorie.map((categorie) => (
      <Header key={categorie.id}>
        <h2>{categorie.name}</h2>
        <Link to="/categories2">See All</Link>
      </Header>
      ))}
        <CategoriesContainer>
          <CategoryItem>
            <img src={Astrology} alt="Astrology" />
            <h2>Astrology</h2>
            <p>11 Courses</p>
          </CategoryItem>
          <CategoryItem>
            <img src={Development} alt="Development" />
            <h2>Development</h2>
            <p>12 Courses</p>
          </CategoryItem>
          <CategoryItem>
            <img src={Marketing} alt="Marketing" />
            <h2>Marketing</h2>
            <p>12 Courses</p>
          </CategoryItem>
          <CategoryItem>
            <img src={Physics} alt="Physics" />
            <h2>Physics</h2>
            <p>14 Courses</p>
          </CategoryItem>
        </CategoriesContainer>
      </Wrapper>
    </Section>
  );
}

export default Categories;
