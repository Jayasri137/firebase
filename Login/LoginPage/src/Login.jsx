import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { FcGoogle } from "react-icons/fc";
import { FaUser, FaLock } from "react-icons/fa";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth, googleProvider } from "./firebase";
import {toast} from "react-toastify"
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged } from "firebase/auth";

const Container = styled.div`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #3d333d;
`;

const LoginBox = styled.div`
  width: 350px;
  height:450px;
  padding: 30px;
  background: white;
  text-align: center;
`;

const Title = styled.h2`
  margin-bottom: 20px;
`;

const InputWrapper = styled.div`
  position: relative;
  margin: 10px 0;
`;

const InputIcon = styled.div`
  position: absolute;
  top: 12px;
  left: 16px;
  font-size: 16px;
`;

const Input = styled.input`
  width: 80%;
  padding: 12px 12px 12px 40px; 
  border: 1px solid #dcdde1;
  border-radius: 8px;
  
`;

const Button = styled.button`
  width: 90%;
  padding: 12px;
  margin-top: 15px;
  background: #0984e3;
  color: #fff;
  font-size: 16px;
  border: none;
  border-radius: 8px;
  cursor: pointer;

  &:hover {
    background: #74b9ff;
  }
`;

const Divider = styled.div`
  margin: 20px 0;
  display: flex;
  align-items: center;
  text-align: center;
  color: #7f8c8d;
  font-size: 14px;

  &::before, &::after {
    content: "";
    flex: 1;
    border-bottom: 1px solid #dcdde1;
  }

`;

const GoogleButton = styled.button`
  width: 90%;
  padding: 12px;
  margin-top: 15px;
  background: #ffffff;
  color: black;
  font-size: 16px;
  border: 1px solid black;
  border-radius: 8px;
  cursor: pointer;

  &:hover {
    background: #f1f2f6;
  }
`;

function LoginPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        navigate("/Logout");
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const googleLogin = () => {
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth,googleProvider).then(async(result) => {
      console.log(result);
      if(result.user){
        toast.success("User logged in successfully",{
          position:"top-center",
        })
        window.location.href="/Logout";
      }
    })
      }
  
  return (
    <Container>
      <LoginBox>
        <Title>Login</Title>
        <form>
          <InputWrapper>
            <InputIcon>
              <FaUser />
            </InputIcon>
            <Input
              type="email"
              placeholder="Username"
              required
            />
          </InputWrapper>

          <InputWrapper>
            <InputIcon>
              <FaLock />
            </InputIcon>
            <Input
              type="password"
              placeholder="Password"
              required
            />
          </InputWrapper>

          <Button type="submit">Login</Button>
        </form>
        <Divider>OR</Divider>
        <GoogleButton onClick={googleLogin}>
          <FcGoogle /> Sign in with Google
        </GoogleButton>
      </LoginBox>
    </Container>
  );
}
export default  LoginPage;