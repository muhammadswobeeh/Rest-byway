import React, { useState, useEffect } from "react";
import styled, { createGlobalStyle } from "styled-components";
import { useNavigate } from "react-router-dom";
import logoMain from "./assets/logo/logo.svg";
import logoAlt from "./assets/logo/logo1.svg";

const GlobalStyle = createGlobalStyle`
  * { margin:0; padding:0; box-sizing:border-box; }
  body { font-family: "Inter", sans-serif; background: #f8fafc; }
`;

const PageWrapper = styled.div` 
  max-width:1200px; 
  margin:auto; 
  padding:20px; 
`;
const HeaderWrapper = styled.header` 
  padding:10px 0; 
  border-bottom:1px solid #e2e8f0; 
`;
const HeaderContainer = styled.div` 
  display:flex; 
  align-items:center; 
  justify-content:space-between; 
  max-width:1200px; 
  margin:auto; 
`;
const Left = styled.div` 
  display:flex;
  align-items:center;
  gap:10px; 
`;
const LogoImage = styled.img` 
  display:block; 
`;
const Title = styled.h2` 
  font-size:16px; 
  font-weight:500; 
  color:#334155; 
`;
const Right = styled.div` 
  display:flex; 
  align-items:center; 
  gap:20px; 
`;
const RightImage = styled.img` 
  display:block; 
`;
const Button = styled.button` 
  border:1px solid #334155; 
  padding:10px 15px; 
  color:#334155; 
  background:transparent; 
  cursor:pointer; 
  font-size:14px; 
  border-radius:4px;
  &:hover { opacity:0.8; } 
`;
const ButtonPrimary = styled(Button)` 
  background-color:#334155; 
  color:#fff; 
  border:1px solid #334155; 
`;
const CategoryList = styled.div` 
  display:flex; 
  flex-wrap:wrap; 
  gap:20px; 
  margin-top:20px; 
`;
const CategoryCard = styled.div` 
  width:250px; 
  background:#fff; 
  border:1px solid #ddd; 
  border-radius:12px; 
  padding:20px; 
  text-align:center; 
  box-shadow:0 2px 5px rgba(0,0,0,0.1); 

  h3{
   color:red;
   margin-top:8px;
  }
  p{
   color:gray;
   margin-top:10px
  } 
`;

function Categories2() {
  const [loggedInUser, setLoggedInUser] = useState(null);
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const user = localStorage.getItem("user");
    if(user) setLoggedInUser(user);

    fetch("http://127.0.0.1:8000/api/categories/")
      .then(res => res.json())
      .then(data => {
        console.log("Fetched categories:", data);
        setCategories(data);
      })
      .catch(err => console.error("Error fetching:", err));
  }, []);

  return (
    <>
      <GlobalStyle />
      <HeaderWrapper>
        <HeaderContainer>
          <Left>
            <a href="/"><LogoImage src={logoMain} alt="Logo" /></a>
            <Title>Byway</Title>
          </Left>
          <Right>
            <a href="/"><RightImage src={logoAlt} alt="Alt Logo" /></a>
            {!loggedInUser && <>
              <Button onClick={()=>navigate("/login")}>Log In</Button>
              <ButtonPrimary onClick={()=>navigate("/signup")}>Sign Up</ButtonPrimary>
            </>}
          </Right>
        </HeaderContainer>
      </HeaderWrapper>

      <PageWrapper>
        <h2>All Categories</h2>
        <CategoryList>
          {categories.map(cat => (
            <CategoryCard key={cat.id}>
              {cat.icon && <img src={cat.icon} alt={cat.name} width="60" />}
              <h3>{cat.name}</h3>
              <p>{cat.courses_count} Courses</p>
            </CategoryCard>
          ))}
        </CategoryList>
      </PageWrapper>
    </>
  );
}

export default Categories2;
