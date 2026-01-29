import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import LoginRegister from "./pages/Register/LoginRegister";
import CoordinatorDashboard from "./pages/Coordinator";
import Tutor from "./pages/Tutor";
import TutorRegister from "./pages/Register/TutorRegister";
import Parental from "./pages/Parental";
import ParentalRegister from "./pages/Register/ParentalRegister";
import Studant from "./pages/Student/index";
import ChatTutor from"./pages/Student/ChatTutor";
import StudentRegister from "./pages/Register/StudentRegister";
import Anamnese from "./pages/Student/Anamnese";



import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/login-register" element={<LoginRegister />} />
        <Route path="/coordinator" element={<CoordinatorDashboard />} />
        <Route path="/student" element={<Studant />} />
        <Route path="/anamnese" element={<Anamnese />} />
        <Route path="/student-register" element={<StudentRegister />} />
        <Route path="/chat-tutor" element={<ChatTutor />} />
        <Route path="/tutor" element={<Tutor />} />
        <Route path="/tutor-register" element={<TutorRegister />} />
        <Route path="/parental" element={<Parental />} />
        <Route path="/parental-register" element={<ParentalRegister />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
