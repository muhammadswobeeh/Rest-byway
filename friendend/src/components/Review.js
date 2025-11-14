import React from "react";
import Icon from "./assets/images/icon.png";
import Rate1 from "./assets/images/ratings.png";
import Rate2 from "./assets/images/ratings (1).png";
import Rate3 from "./assets/images/ratings (2).png";
import Rate5 from "./assets/images/ratings (3).png";
import Rate4 from "./assets/images/ratings (4).png";
import Elips from "./assets/images/Ellipse 19.png";
import Stars from "./assets/logo/Rating.png";
import styled from "styled-components";

const Section = styled.section`
  padding: 60px 0;
`;

const Wrapper = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  gap: 70px;

  @media (max-width: 820px) {
    flex-direction: column;
  }
`;

const RateSection = styled.div`
  flex: 1;

  @media (max-width: 820px) {
    display: flex;
    align-items: center;
    flex-direction: column;
  }
`;

const Heading = styled.h2`
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 20px;
  color: #1c1d1f;
`;

const Overall = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 10px;
`;

const Star = styled.img`
  display: block;
`;

const Rating = styled.span`
  font-size: 20px;
  font-weight: 600;
  margin-right: 12px;
  color: #0f172a;
`;

const ReviewCount = styled.span`
  color: #334155;
  font-size: 14px;
  font-weight: 500;
`;

const Bars = styled.div`
  margin-bottom: 30px;
`;

const Row = styled.div`
  display: flex;
  align-items: center;
  margin-bottom: 5px;
`;

const Percentage = styled.span`
  font-size: 14px;
  font-weight: 400;
  margin-left: 15px;
  color: #334155;
`;

const MarkSection = styled.div`
  flex: 2;
  display: flex;
  flex-direction: column;
  padding: 0 20px;
`;

const ReviewCard = styled.div`
  background: #fff;
  border-radius: 16px;
  display: flex;
  flex-direction: row;
  padding: 24px;
  gap: 50px;
  margin-bottom: 16px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
  border: 1px solid #e2e8f0;

  @media (max-width: 1020px) {
    flex-direction: column;
    gap: 10px;
  }
`;

const ReviewHeader = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
`;

const Reviewer = styled.div`
  height: 80px;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 86%;
`;

const Avatar = styled.div`
  height: 80px;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 86%;
`;

const ReviewerName = styled.h3`
  font-weight: 600;
  font-size: 18px;
  color: #0f172a;
  white-space: nowrap;
  text-overflow: ellipsis;
  max-width: 150px;
`;

const ReviewContent = styled.div`
  line-height: 1.6;
`;

const ReviewRating = styled.div`
  display: flex;
  align-items: center;
`;

const ReviewDate = styled.span`
  font-size: 14px;
  font-weight: 400;
  color: #334155;
  margin-left: 20px;
`;

const ReviewText = styled.p`
  font-size: 16px;
  font-weight: 400;
  margin-top: 20px;
  color: #334155;
  width: 100%;
`;

const ButtonContainer = styled.div`
  margin-top: 20px;
`;

const ViewButton = styled.a`
  background-color: transparent;
  border: 1px solid #0f172a;
  color: #0f172a;
  padding: 15px 24px;
  border-radius: 8px;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
  cursor: pointer;
`;

function Review() {
  const reviews = [
    {
      name: "Mark Doe",
      date: "22nd March, 2024",
      rating: 5,
      text: `I was initially apprehensive, having no prior design experience.
             But the instructor, John Doe, did an amazing job of breaking down 
             complex concepts into easily digestible modules. The video lectures 
             were engaging, and the real-world examples really helped solidify 
             my understanding.`,
    },
    {
      name: "Mark Doe",
      date: "22nd March, 2024",
      rating: 5,
      text: `I was initially apprehensive, having no prior design experience. 
             But the instructor, John Doe, did an amazing job of breaking down 
             complex concepts into easily digestible modules. The video lectures 
             were engaging, and the real-world examples really helped solidify my 
             understanding.`,
    },
    {
      name: "Mark Doe",
      date: "22nd March, 2024",
      rating: 5,
      text: `I was initially apprehensive, having no prior design experience. 
             But the instructor, John Doe, did an amazing job of breaking down 
             complex concepts into easily digestible modules. The video lectures 
             were engaging, and the real-world examples really helped solidify my 
             understanding.`,
    },
  ];

  return (
    <Section>
      <Wrapper>
        <RateSection>
          <Heading>Learner Reviews</Heading>
          <Overall>
            <Star src={Icon} alt="Star Icon" />
            <Rating>4.6</Rating>
            <ReviewCount>146,951 reviews</ReviewCount>
          </Overall>

          <Bars>
            <Row>
              <Star src={Rate1} alt="5 stars" />
              <Percentage>80%</Percentage>
            </Row>
            <Row>
              <Star src={Rate2} alt="4 stars" />
              <Percentage>10%</Percentage>
            </Row>
            <Row>
              <Star src={Rate3} alt="3 stars" />
              <Percentage>5%</Percentage>
            </Row>
            <Row>
              <Star src={Rate5} alt="2 stars" />
              <Percentage>3%</Percentage>
            </Row>
            <Row>
              <Star src={Rate4} alt="1 star" />
              <Percentage>2%</Percentage>
            </Row>
          </Bars>
        </RateSection>

        <MarkSection>
          {reviews.map((review, i) => (
            <ReviewCard key={i}>
              <ReviewHeader>
                <Reviewer>
                  <Avatar>
                    <img src={Elips} alt={review.name} />
                    <ReviewerName>{review.name}</ReviewerName>
                  </Avatar>
                </Reviewer>
              </ReviewHeader>
              <ReviewContent>
                <ReviewRating>
                  <Star src={Stars} alt="Rating" />
                  <span>{review.rating}</span>
                  <ReviewDate>Reviewed on {review.date}</ReviewDate>
                </ReviewRating>
                <ReviewText>{review.text}</ReviewText>
              </ReviewContent>
            </ReviewCard>
          ))}

          <ButtonContainer>
            <ViewButton href="#">View more Reviews</ViewButton>
          </ButtonContainer>
        </MarkSection>
      </Wrapper>
    </Section>
  );
}

export default Review;
