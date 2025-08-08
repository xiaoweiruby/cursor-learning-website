import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Features from "./pages/Features";
import Timeline from "./pages/Timeline";
import Cases from "./pages/Cases";
import CaseDetail from "./pages/CaseDetail";
import Resources from "./pages/Resources";
import About from "./pages/About";

// Placeholder components for other pages

export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
            <Route path="/timeline" element={<Timeline />} />
            <Route path="/features" element={<Features />} />
            <Route path="/cases" element={<Cases />} />
            <Route path="/cases/:id" element={<CaseDetail />} />
            <Route path="/resources" element={<Resources />} />
        </Routes>
      </Layout>
    </Router>
  );
}
