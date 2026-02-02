import React, { useState } from "react";
import styles from "./DownloadForm.module.css";

interface DownloadFormProps {
  validateUrl?: (url: string) => boolean;
  platform?: string;
}

const BACKEND_URL = "http://localhost:5000";

const DownloadForm: React.FC<DownloadFormProps> = ({ validateUrl, platform }) => {
  const [url, setUrl] = useState("");
  const [format, setFormat] = useState("mp4");
  const [quality, setQuality] = useState("720p");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [downloadLink, setDownloadLink] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setDownloadLink(null);
    if (validateUrl && !validateUrl(url)) {
      setError(
        `Please enter a valid ${platform ? platform.charAt(0).toUpperCase() + platform.slice(1) : ""} video URL.`
      );
      return;
    }
    setError(null);
    setLoading(true);

    try {
      const response = await fetch(`${BACKEND_URL}/download`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          videoUrl: url,
          format: format === "mp3" ? "audio" : "video",
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data.error || "Download failed");
        setLoading(false);
        return;
      }
      setDownloadLink(`${BACKEND_URL}${data.file}`);
    } catch (err) {
      setError("Server error. Please try again.");
    }
    setLoading(false);
  };

  return (
    <form className={styles.downloadForm} onSubmit={handleSubmit} aria-label="Download Form">
      <label htmlFor="video-url" className={styles.label}>
        Video URL
      </label>
      <input
        id="video-url"
        type="url"
        placeholder={`Paste ${platform ? platform.charAt(0).toUpperCase() + platform.slice(1) + " " : ""}video URL`}
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        required
        className={styles.input}
      />
      {error && (
        <div style={{ color: "red", marginBottom: "0.5rem" }}>{error}</div>
      )}
      <label htmlFor="format" className={styles.label}>
        Format
      </label>
      <select
        id="format"
        value={format}
        onChange={(e) => setFormat(e.target.value)}
        className={styles.select}
      >
        <option value="mp4">MP4</option>
        <option value="mp3">MP3</option>
      </select>
      <label htmlFor="quality" className={styles.label}>
        Quality
      </label>
      <select
        id="quality"
        value={quality}
        onChange={(e) => setQuality(e.target.value)}
        className={styles.select}
        disabled={format === "mp3"}
      >
        <option value="720p">720p</option>
        <option value="480p">480p</option>
      </select>
      <button type="submit" className={styles.button} disabled={loading}>
        {loading ? "Processing..." : "Download"}
      </button>
      {downloadLink && (
        <div style={{ marginTop: "1rem" }}>
          <a
            href={`${BACKEND_URL}/force-download/${downloadLink.split('/').pop()}`}
            className={styles.button}
            style={{ textDecoration: "none", display: "inline-block" }}
            download
            target="_blank"
            rel="noopener noreferrer"
          >
            Click here to download your file
          </a>
        </div>
      )}
    </form>
  );
};

export default DownloadForm;
