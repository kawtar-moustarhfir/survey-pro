import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/admin/login";
import Dashboard from "./pages/admin/Dashboard";
import Surveys from "./pages/admin/Surveys";
import CreateSurvey from "./pages/admin/CreateSurvey";
import EditSurvey from "./pages/admin/EditSurvey";
import SurveyDetails from "./pages/admin/SurveyDetails";
import Questions from "./pages/admin/Questions";
import Responses from "./pages/admin/Responses";
import Results from "./pages/admin/Results";
import ParticipantHome from "./pages/participant/ParticipantHome";
import SurveyForm from "./pages/participant/SurveyForm";
import NotFound from "./pages/NotFound";
import AdminLayout from "./pages/admin/AdminLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<AdminLayout><Dashboard /></AdminLayout>} />
        <Route path="/surveys" element={<AdminLayout><Surveys /></AdminLayout>} />
        <Route path="/create-survey" element={<AdminLayout><CreateSurvey /></AdminLayout>} />
        <Route path="/edit-survey/:id" element={<AdminLayout><EditSurvey /></AdminLayout>} />
        <Route path="/surveys/:id" element={<AdminLayout><SurveyDetails /></AdminLayout>} />
        <Route path="/questions" element={<AdminLayout><Questions /></AdminLayout>} />
        <Route path="/responses" element={<AdminLayout><Responses /></AdminLayout>} />
        <Route path="/results" element={<AdminLayout><Results /></AdminLayout>} />
        <Route path="/participant" element={<ParticipantHome />} />
        <Route path="/survey/:id" element={<SurveyForm />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;