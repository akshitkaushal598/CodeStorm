import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Header } from "@/components/Header";
import Index from "@/pages/Index";
import NotFound from "@/pages/NotFound";
import Issues from "@/pages/Issues";
import Login from "@/pages/Login";
import Categories from "@/pages/Categories";
import Admin from "@/pages/Admin";
import ReportIssue from "@/pages/ReportIssue";
import About from "@/pages/About";
import {
  IssueDetailPage,
  ProfilePage
} from "@/pages/Placeholder";

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-civic-grey-50">
        <Header />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/report" element={<ReportIssue />} />
          <Route path="/issues" element={<Issues />} />
          <Route path="/issues/:id" element={<IssueDetailPage />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
