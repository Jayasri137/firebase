import React, { useEffect, useState } from "react";
import styled from "styled-components";
import { signOut, onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";

const Container = styled.div`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #3d333d;
`;

const LogoutBox = styled.div`
  width: 350px;
  padding: 30px;
  background: white;
  text-align: center;
  border-radius: 12px;
`;

const Title = styled.h2`
  
`;

const ProfileImage = styled.img`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  margin-bottom: 10px;
`;

const Email = styled.p`
  
`;

const Button = styled.button`
  padding: 10px;
  background: black;
  color: #fff;
  border-radius: 8px;
  cursor: pointer;
`;

 function LogoutPage() {
 const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      alert("Logged out successfully");
      window.location.href = "/"; 
    } catch (error) {
      console.error("Error logging out:", error);
    }
  };

  return (
    <Container>
      <LogoutBox>
        <Title>Welcome {user?.displayName} !!!</Title>
        <ProfileImage src={user?.photoURL} alt="Profile" />
        <Email>{user?.email}</Email>
        <Button onClick={handleLogout}>Logout</Button>
      </LogoutBox>
    </Container>    
  );
}
export default LogoutPage;