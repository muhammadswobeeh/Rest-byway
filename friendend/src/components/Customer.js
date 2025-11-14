import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';

import Vector from './assets/logo/Vector.svg';
import Left from './assets/logo/button (1).svg';
import Right from './assets/logo/button.svg';
import Jane from './assets/images/jane.png';
import Span2 from './assets/images/span-2.svg';
import Span3 from './assets/images/span-3.svg';
import Span4 from './assets/images/span-4.svg';
import Span5 from './assets/images/span-5.svg';
import Span6 from './assets/images/span-6.svg';

const Section = styled.section`
  margin-top: 90px;
  background: #f8fafc;
  padding: 30px 0;
`;

const Wrapper = styled.section`
  max-width: 1200px;
  margin: auto;
  padding: 0 15px;
`;

const CustomerHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  h2 {
    font-size: 24px;
    font-weight: 600;
    color: #000000;
    width: 25%;

    @media (max-width: 1080px) {
      width: 100%;
    }
  }

  div {
    display: flex;
    gap: 20px;

    @media (max-width: 820px) {
      gap: 10px;
    }
  }
`;

const Button = styled.button`
  background-color: transparent;
  border: none;
  cursor: pointer;

  img {
    height: 30px;

    @media (max-width: 820px) {
      height: 24px;
    }
  }
`;

const CarouselContainer = styled.div`
  position: relative;
  overflow: hidden;
`;

const CarouselTrack = styled.div`
  display: flex;
  transition: transform 0.5s ease-in-out;
`;

const Slide = styled.div`
  display: flex;
  min-width: 100%;
  justify-content: space-between;

  @media (max-width: 820px) {
    flex-direction: column;
    align-items: center;
  }
`;

const Card = styled.div`
  margin-top: 30px;
  background: white;
  padding: 20px;
  width: 32%;

  @media (max-width: 1080px) {
    flex: 0 0 29.4%;
  }

  @media (max-width: 820px) {
    width: 90%;
    margin-bottom: 20px;
  }

  p {
    font-size: 16px;
    margin-top: 10px;
    font-weight: 400;
    color: #000000;
    width: 94%;

    @media (max-width: 820px) {
      font-size: 15px;
      width: 85%;
    }
  }
`;

const Author = styled.div`
  display: flex;
  align-items: center;
  margin-top: 20px;

  @media (max-width: 820px) {
    flex-direction: row;
  }
`;

const ImgWrapper = styled.div`
  img {
    width: 50px;
    height: 50px;
    border-radius: 50%;

    @media (max-width: 820px) {
      width: 40px;
      height: 40px;
    }
  }
`;

const Info = styled.div`
  margin-left: 10px;

  h3 {
    font-size: 18px;
    font-weight: 600;
    color: #000000;

    @media (max-width: 820px) {
      font-size: 16px;
    }
  }

  h4 {
    font-size: 14px;
    font-weight: 400;
    color: #334155;

    @media (max-width: 820px) {
      font-size: 13px;
    }
  }
`;

function Customer() {
  const trackRef = useRef();
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      text: `"Byway's tech courses are top-notch! As someone who's always
              looking to stay ahead in the rapidly evolving tech world, I
              appreciate the up-to-date content and engaging multimedia."`,
      image: Jane,
    },
    {
      text: `"ipsum dolor, sit amet consectetur adipisicing elit
              Repudiandae nulla id, necessitatibus adipisci enim, dolore
              reiciendis aliquid voluptates dolorem itaque quis nobis."`,
      image: Span2,
    },
    {
      text: `"Non modi enim in nobis impedit asperiores quibusdam
              doloremqueSimilique esse illum id cum,the rapidly evolving
              tech worl molestiae quibusdam Dolor, nostrum."`,
      image: Span3,
    },
    {
      text: `"Esse pariatur,dolorum laboriosam quas,architecto harum
              nisi, dolores rem debitis tenetur atque nihil explicabo
              praesentium est atDistinctio eum vel possimus cupiditate."`,
      image: Span4,
    },
    {
      text: `"Quos corrupti dolorum distinctio, dolorem repudiandae
              cumque officia Quaerat vel dolores recusandae dolores neque
              earum molestiae alias ratione, eaque, laudantium quas
              facere."`,
      image: Span5,
    },
    {
      text: `"Eveniet voluptate perspiciatis dolores architecto fugiat
              quibusdam quos assumenda, nemo qui iste velit suscipit magni
              nulla rerum dolorem accusantium hic molestias."`,
      image: Span6,
    },
  ];

  const getSlides = () => {
    const groupSize = 3;
    const grouped = [];
    for (let i = 0; i < testimonials.length; i += groupSize) {
      grouped.push(testimonials.slice(i, i + groupSize));
    }
    return grouped;
  };

  useEffect(() => {
    const track = trackRef.current;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
  }, [currentIndex]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % getSlides().length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + getSlides().length) % getSlides().length);
  };

  return (
    <Section>
      <Wrapper>
        <CustomerHeader>
          <h2>What Our Customers Say About Us</h2>
          <div>
            <Button onClick={handlePrev}>
              <img src={Left} alt="Previous" />
            </Button>
            <Button onClick={handleNext}>
              <img src={Right} alt="Next" />
            </Button>
          </div>
        </CustomerHeader>

        <CarouselContainer>
          <CarouselTrack ref={trackRef}>
            {getSlides().map((slideGroup, index) => (
              <Slide key={index}>
                {slideGroup.map((testimonial, idx) => (
                  <Card key={idx}>
                    <div className="vec">
                      <img src={Vector} alt="quote" />
                    </div>
                    <p>{testimonial.text}</p>
                    <Author>
                      <ImgWrapper>
                        <img src={testimonial.image} alt="author" />
                      </ImgWrapper>
                      <Info>
                        <h3>Jane Doe</h3>
                        <h4>Designer</h4>
                      </Info>
                    </Author>
                  </Card>
                ))}
              </Slide>
            ))}
          </CarouselTrack>
        </CarouselContainer>
      </Wrapper>
    </Section>
  );
}

export default Customer;
