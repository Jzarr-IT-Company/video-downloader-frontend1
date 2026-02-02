import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
const HomePage = lazy(() => import("./pages/HomePage"));
const DownloadPage = lazy(() => import("./pages/DownloadPage"));
const HowTo = lazy(() => import("./pages/HowTo"));
const Blog = lazy(() => import("./pages/Blog"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const PlatformDownloadPage = lazy(() => import("./pages/PlatformDownloadPage"));

const platforms = [
  "youtube",
  "facebook",
  "twitter",
  "instagram",
  "tiktok",
  "linkedin",
  "dailymotion",
  "pinterest",
];

const App: React.FC = () => (
  <Router>
    <Layout>
      <Suspense fallback={<div role="status" aria-live="polite">Loading...</div>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/download" element={<DownloadPage />} />
          <Route path="/howto" element={<HowTo />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          {platforms.map((platform) => (
            <Route
              key={platform}
              path={`/${platform}`}
              element={<PlatformDownloadPage platform={platform} />}
            />
          ))}
        </Routes>
      </Suspense>
    </Layout>
  </Router>
);

export default App;
