import React from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom"; // ✅ useNavigate added
import Chevron from "./assets/logo/chevron.svg";
import Rate from "./assets/images/Rating.png";
import Elips from "./assets/images/Ellipse 5.png";
import Glob from "./assets/images/globe-02.png";
import Cource from "./assets/images/image 4.png";
import Icon from "./assets/images/image 13.png";
import styled from "styled-components";
import Head from "./Head";
import CourseMenu from "./CourceMenu";
import Instruct from "./Instruct";
import Syllabus from "./Syllabus";
import Review from "./Review";
import Customer2 from "./Customer2";
import Guide2 from "./Guide2";
import Footer2 from "./Footer2";

const Section = styled.section`
  background: #f8fafc;
  padding: 50px 0;
`;

const Wrapper = styled.section`
  max-width: 1200px;
  width: 90%;
  margin: 0 auto;
`;

const Container = styled.div`
  display: flex;
  position: relative;
  max-width: 1200px;
  margin: auto;

  @media (max-width: 800px) {
    flex-direction: column;
  }
`;

const UserContent = styled.div`
  flex: 1;
`;

const Breadcrumb = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 30px;
  font-size: 14px;
  flex-wrap: wrap;

  a {
    color: #334155;
    text-decoration: none;
  }

  span {
    color: #2563eb;
  }

  .separator {
    margin: 0 10px;
    color: #666;

    img {
      vertical-align: middle;
    }
  }

  @media (max-width: 510px) {
    span:last-child {
      width: 100%;
      margin-top: 8px;
    }
  }
`;

const CourseTitle = styled.h1`
  font-size: 40px;
  font-weight: 700;
  color: #0f172a;
  margin-bottom: 20px;
`;

const CourseDescription = styled.p`
  font-size: 16px;
  color: #334155;
  margin-bottom: 30px;
  line-height: 1.6;
  width: 60%;

  @media (max-width: 820px) {
    width: 95%;
  }
`;

const Stats = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 25px;
`;

const Rating = styled.div`
  display: flex;
  align-items: center;
  margin-right: 20px;

  .top {
    display: flex;
    align-items: center;
    margin-right: 10px;
  }

  .score {
    font-size: 16px;
    font-weight: 500;
    margin-right: 5px;
    color: #fec84b;
  }

  .count {
    color: #334155;
    font-size: 14px;
  }

  .stars img {
    display: block;
  }

  @media (max-width: 996px) {
    flex-direction: column;

    .top {
      margin-bottom: 6px;
    }
  }
`;

const Instructor = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 20px;

  .avatar {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    margin-right: 12px;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  .info {
    font-size: 14px;

    span {
      color: #334155;
    }

    a {
      color: #2563eb;
      text-decoration: none;
      font-weight: 500;
    }
  }
`;

const Languages = styled.div`
  display: flex;
  align-items: center;
  font-size: 14px;

  .globe {
    margin-right: 8px;
  }

  span {
    color: #334155;
  }
`;

const Card = styled.div`
  width: 100%;
  max-width: 380px;
  background-color: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  padding: 25px;
  position: absolute;
  right: 0;

  img.image {
    width: 100%;
    height: auto;
    display: block;
  }

  @media (max-width: 1260px) {
    position: static;
    margin: 0 auto;
  }
`;

const Product = styled.div`
  padding: 20px;

  .price {
    display: flex;
    align-items: center;
    margin-bottom: 20px;

    .current {
      font-size: 24px;
      font-weight: 600;
      margin-right: 10px;
      color: #0f172a;
    }

    .original {
      font-size: 16px;
      color: #94a3b8;
      text-decoration: line-through;
      margin-right: 10px;
    }

    .discount {
      font-size: 16px;
      color: #00c853;
      font-weight: 500;
    }
  }
`;

const ButtonWrapper = styled.div`
  padding: 0 20px 20px;
  border-bottom: 1px solid #eee;
`;

const PrimaryButton = styled.button`
  display: block;
  width: 100%;
  padding: 14px;
  margin-bottom: 10px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  background-color: #0f172a;
  color: white;
  border: 1px solid #0f172a;
  cursor: pointer;

  &:hover {
    background-color: #1e293b;
  }
`;

const SecondaryButton = styled.button`
  display: block;
  width: 100%;
  padding: 14px;
  margin-bottom: 10px;
  text-align: center;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  background-color: white;
  color: #0f172a;
  border: 1px solid #020617;
  cursor: pointer;
`;

const Share = styled.div`
  padding: 20px;

  h4 {
    font-size: 16px;
    font-weight: 500;
    margin-bottom: 15px;
  }

  .icon img {
    display: block;
    max-width: 100%;
    height: auto;
  }

  @media (max-width: 320px) {
    padding: 15px;

    h4 {
      font-size: 14px;
      margin-bottom: 10px;
    }

    .icon img {
      width: 215px;
    }
  }
`;

const courseData = [
  {
    id: 1,
    title: "Introduction to User Experience Design",
    author: "Ronald Richards",
    image: "/assets/images/Rectangle 1080.png",
    icon: "/assets/images/ratings.png",
    rating: 1200,
    hours: 22,
    lectures: 155,
    level: "Beginner",
    price: "$149.9",
    description:
      "This course is meticulously crafted to provide you with a foundational understanding of the principles, methodologies, and tools that drive exceptional user experiences in the digital landscape.",
  },
  {
    id: 2,
    title: "Introduction to User Experience Trade",
    author: "Cristiano",
    image: "assets/images/Rectangle 1080.png",
    icon: "assets/images/ratings.png",
    rating: 1200,
    hours: 18,
    lectures: 120,
    level: "Beginner",
    price: "$149.9",
    description:
      "Trade remains an important driver of economic prosperity that has lifted millions out of poverty. The OECD provides data, insights and tools to monitor trade and supply chain resilience and sustainability.",
  },
  {
    id: 3,
    title: "Introduction to User Experience Devops",
    author: "Messi",
    image: "assets/images/Rectangle 1080.png",
    icon: "assets/images/ratings.png",
    rating: 1200,
    hours: 22,
    lectures: 155,
    level: "Beginner",
    price: "$149.9",
    description:
      "The DevOps methodology aims to shorten the systems development lifecycle and provide continuous delivery with high software quality. It emphasizes collaboration, automation",
  },
  {
    id: 4,
    title: "Introduction to User Experience Cyber",
    author: "Neymar",
    image: "assets/images/Rectangle 1080.png",
    icon: "assets/images/ratings.png",
    rating: 1200,
    hours: 22,
    lectures: 155,
    level: "Beginner",
    price: "$149.9",
    description:
      "Cyber refers to anything related to computer networks and the internet. It encompasses the vast realm of online activities, technologies, and interactions",
  },
];

function About() {
  const { id } = useParams();
  const navigate = useNavigate(); // ✅ hook

  const course = courseData.find((c) => c.id === parseInt(id));

  if (!course) return <p>Course not found.</p>;

  // ✅ Buy Now handler
  const handleBuyNow = async () => {
    navigate("/buy"); // navigate to Buy page

    try {
      const token = localStorage.getItem("access"); // token you got at login
      const payload = { course_id: course.id };
    
      await axios.post("http://127.0.0.1:8000/api/buy/", payload, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        withCredentials: true, // important for CSRF if you use session auth
      });
    
      navigate("/buy");
    } catch (error) {
      console.error("Error purchasing course:", error.response?.data || error);
      alert("Failed to complete purchase");
    }
  };

  return (
    <>
      <Head />
      <Section>
        <Wrapper>
          <Container>
            <UserContent>
              <Breadcrumb>
                <a href="/">Home</a>
                <span className="separator">
                  <img src={Chevron} alt="" />
                </span>
                <a href="/">Categories</a>
                <span className="separator">
                  <img src={Chevron} alt="" />
                </span>
                <span>{course.title}</span>
              </Breadcrumb>

              <CourseTitle>{course.title}</CourseTitle>
              <CourseDescription>{course.description}</CourseDescription>

              <Stats>
                <Rating>
                  <span className="score">4.6</span>
                  <div className="stars">
                    <img src={Rate} alt="Stars" />
                  </div>
                  <span className="count">
                    ({course.rating} ratings) | {course.hours} Total Hours.{" "}
                    {course.lectures} Lectures. {course.level} level
                  </span>
                </Rating>
              </Stats>

              <Instructor>
                <div className="avatar">
                  <img src={Elips} alt={course.author} />
                </div>
                <div className="info">
                  <span>Created by </span>
                  <a href="#">{course.author}</a>
                </div>
              </Instructor>

              <Languages>
                <span className="globe">
                  <img src={Glob} alt="Languages" />
                </span>
                <span>English, Spanish, Italian, German</span>
              </Languages>
            </UserContent>

            <Card>
              <img className="image" src={Cource} alt="Course" />
              <Product>
                <div className="price">
                  <span className="current">{course.price}</span>
                  <span className="original">$299.9</span>
                  <span className="discount">50% Off</span>
                </div>
              </Product>
              <ButtonWrapper>
                <PrimaryButton>Add To Cart</PrimaryButton>
                <SecondaryButton onClick={handleBuyNow}>
                  Buy Now
                </SecondaryButton>
              </ButtonWrapper>
              <Share>
                <h4>Share</h4>
                <div className="icon">
                  <img src={Icon} alt="Share Icon" />
                </div>
              </Share>
            </Card>
          </Container>
        </Wrapper>
      </Section>
      <CourseMenu />
      <Customer2 />
      <Guide2 />
      <Footer2 />
    </>
  );
}

export default About;
