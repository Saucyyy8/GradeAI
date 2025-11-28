import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { LandingPage } from "@/pages/LandingPage";
import { LoginPage } from "@/pages/LoginPage";
import { TeacherDashboard } from "@/pages/TeacherDashboard";
import { StudentDashboard } from "@/pages/StudentDashboard";

import { SignupPage } from "@/pages/SignupPage";
import { CreateExamPage } from "@/pages/CreateExamPage";
import { ExamDetailsPage } from "@/pages/ExamDetailsPage";
import { ExamSubmissionsPage } from "@/pages/ExamSubmissionsPage";
import { TakeExamPage } from "@/pages/TakeExamPage";
import { StudentExamResultPage } from "@/pages/StudentExamResultPage";
import { PrivacyPolicyPage } from "@/pages/PrivacyPolicyPage";
import { TermsOfServicePage } from "@/pages/TermsOfServicePage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/teacher/dashboard" element={<TeacherDashboard />} />
        <Route path="/teacher/create-exam" element={<CreateExamPage />} />
        <Route path="/teacher/exams/:id" element={<ExamDetailsPage />} />
        <Route path="/teacher/exams/:id/submissions" element={<ExamSubmissionsPage />} />
        <Route path="/student/dashboard" element={<StudentDashboard />} />
        <Route path="/student/exams/:id/take" element={<TakeExamPage />} />
        <Route path="/student/exams/:id/result" element={<StudentExamResultPage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/terms-of-service" element={<TermsOfServicePage />} />
      </Routes>
    </Router>
  );
}

export default App;
