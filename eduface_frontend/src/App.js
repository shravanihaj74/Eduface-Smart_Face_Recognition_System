
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from "./Components/Landing/Landing";
import StudentLogin from "./Components/Login/StudentLogin";
import TeacherLogin from "./Components/Login/TeacherLogin";
import StudentRegistration from "./Components/Register/StudentRegistration";
import StudentDashboard from "./Components/Dashboard/StudentDashboard";
import TeacherRegistration from "./Components/Register/TeacherRegistration";
import TeacherDashboard from './Components/Dashboard/TeacherDashboard';
import CameraCapture from './Components/Camera/CameraCapture';
import CameraAttendence from './Components/Camera/CameraAttendance';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/student-login" element={<StudentLogin />} />
        <Route path="/teacher-login" element={<TeacherLogin />} />
        <Route path="/student-register" element={<StudentRegistration />} />
        <Route path="/student-dashboard" element={<StudentDashboard />} />
        <Route path="/teacher-register" element={<TeacherRegistration />} />
        <Route path="/camera" element={<CameraCapture />} />
        <Route path="/attendence-camera" element={<CameraAttendence />} />
        <Route path="/teacher-login" element={<TeacherLogin />} />
        <Route path="/teacher-dashboard" element={<TeacherDashboard />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;

