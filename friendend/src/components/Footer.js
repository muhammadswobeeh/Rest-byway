import React from "react";
import styled from "styled-components";
import Logo from "./assets/logo/image 4.png";
import Facebook from "./assets/logo/facebook-brands.svg";
import GitHub from "./assets/logo/github-brands.svg";
import Google from "./assets/logo/google.png";
import Twitter from "./assets/logo/x-twitter-brands.svg";
import Microsoft from "./assets/logo/microsoft.png";

const FooterSection = styled.footer`
  background-color: #2c2f33;
  color: white;
  padding: 40px 20px;
`;

const Content = styled.div`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  max-width: 1200px;
  margin: auto;

  @media (max-width: 1080px) {
    flex-direction: column;
    gap: 30px;
  }
`;

const LogoSection = styled.div`
  flex: 1;

  p {
    font-size: 14px;
    font-weight: 400;
    color: #cbd5e1;
    width: 81%;
    line-height: 1.5;
    margin-top: 12px;
  }

  img {
    display: block;
  }
`;

const Links = styled.div`
  display: flex;
  justify-content: space-between;

  @media (max-width: 600px) {
    flex-direction: column;
    gap: 20px;
  }
`;

const Column = styled.div`
  margin-left: 65px;

  h3 {
    margin-bottom: 10px;
    font-size: 18px;
    font-weight: 600;
    color: #f1f5f9;
  }

  ul {
    list-style: none;
    padding: 0;
  }

  ul li {
    margin-top: 12px;
    font-size: 14px;
    font-weight: 500;
    color: #cbd5e1;
  }

  p {
    font-size: 14px;
    font-weight: 500;
    color: #cbd5e1;
    margin-top: 12px;
  }

  @media (max-width: 1080px) {
    margin-left: 0;
  }
`;

const Icons = styled.div`
  margin-top: 15px;

  img {
    width: 40px;
    height: 40px;
    margin-right: 10px;
    background: #fff;
    padding: 7px;
    border-radius: 20px;
  }
`;

function Footer() {
  return (
    <FooterSection>
      <Content>
        <LogoSection>
          <div className="logo">
            <img src={Logo} alt="Byway Logo" />
          </div>
          <p>
            Empowering learners through accessible and engaging online
            education.
            <br />
            Byway is a leading online learning platform dedicated to providing
            high-quality, flexible, and affordable educational experiences.
          </p>
        </LogoSection>
        <Links>
          <Column>
            <h3>Get Help</h3>
            <ul>
              <li>Contact Us</li>
              <li>Latest Articles</li>
              <li>FAQ</li>
            </ul>
          </Column>
          <Column>
            <h3>Programs</h3>
            <ul>
              <li>Art & Design</li>
              <li>Business</li>
              <li>IT & Software</li>
              <li>Languages</li>
              <li>Programming</li>
            </ul>
          </Column>
          <Column>
            <h3>Contact Us</h3>
            <p>Address: 123 Main Street, Anytown, CA 12345</p>
            <p>Tel: +(123) 456-7890</p>
            <p>Mail: bywayedu@webkul.in</p>
            <Icons>
              <a href="https://www.facebook.com/">
                <img src={Facebook} alt="Facebook" />
              </a>
              <a href="https://github.com/">
                <img src={GitHub} alt="GitHub" />
              </a>
              <a href="https://www.google.com/">
                <img src={Google} alt="Google" />
              </a>
              <a href="https://x.com/?lang=en">
                <img src={Twitter} alt="Twitter" />
              </a>
              <a href="https://www.microsoft.com/en-in/">
                <img src={Microsoft} alt="Microsoft" />
              </a>
            </Icons>
          </Column>
        </Links>
      </Content>
    </FooterSection>
  );
}

export default Footer;
