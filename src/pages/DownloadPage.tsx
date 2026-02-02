import React from "react";
import DownloadForm from "../components/DownloadForm";
import FAQ from "../components/FAQ";

const DownloadPage: React.FC = () => (
  <div style={{ textAlign: "center" }}>
    <h1>Download Video</h1>
    <DownloadForm />
    <FAQ />
  </div>
);

export default DownloadPage;
