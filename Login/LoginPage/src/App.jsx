import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LoginPage from "./Login";
import LogoutPage from "./Logout";
//import Profile from "./Profile";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/Logout" element={<LogoutPage />} />
      </Routes>
    </Router>
  );
}

export default App;
