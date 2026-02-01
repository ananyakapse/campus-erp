import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginPage from "./components/LoginPage";
import Dashboard from "./components/Dashboard";
import ResultPage from "./components/ResultPage";
import ExamPage from "./components/ExamPage";
import FeesPage from "./components/FeesPage";
import BackSubjectsPage from "./components/BackSubjectsPage";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/result" element={<ResultPage />} />
          <Route path="/exam" element={<ExamPage />} />
          <Route path="/fees" element={<FeesPage />} />
          <Route path="/back-subjects" element={<BackSubjectsPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
