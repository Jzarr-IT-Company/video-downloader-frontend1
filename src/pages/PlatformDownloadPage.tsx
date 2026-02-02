import React from "react";
import DownloadForm from "../components/DownloadForm";

const platformValidators: Record<string, (url: string) => boolean> = {
  youtube: url =>
    /^https?:\/\/(www\.)?(youtube\.com|youtu\.be)\//i.test(url),
  facebook: url =>
    /^https?:\/\/(www\.)?facebook\.com\//i.test(url),
  twitter: url =>
    /^https?:\/\/(www\.)?twitter\.com\//i.test(url),
  instagram: url =>
    /^https?:\/\/(www\.)?instagram\.com\//i.test(url),
  tiktok: url =>
    /^https?:\/\/(www\.)?tiktok\.com\//i.test(url),
  linkedin: url =>
    /^https?:\/\/(www\.)?linkedin\.com\//i.test(url),
  dailymotion: url =>
    /^https?:\/\/(www\.)?dailymotion\.com\//i.test(url),
  pinterest: url =>
    /^https?:\/\/(www\.)?pinterest\.com\//i.test(url),
};

interface PlatformDownloadPageProps {
  platform: string;
}

const PlatformDownloadPage: React.FC<PlatformDownloadPageProps> = ({ platform }) => {
  const validateUrl = platformValidators[platform] || (() => true);

  return (
    <div style={{ maxWidth: 600, margin: "2rem auto", padding: "1rem" }}>
      <h1 style={{ textTransform: "capitalize", textAlign: "center" }}>
        {platform} Video Downloader
      </h1>
      <DownloadForm validateUrl={validateUrl} platform={platform} />
    </div>
  );
};

export default PlatformDownloadPage;
