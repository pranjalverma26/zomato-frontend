import React, { useState } from "react";
import axios from "axios";
import "./Dashboard.css";
import {
  FaUpload,
  FaSignOutAlt,
  FaInfoCircle,
  FaUserCircle,
} from "react-icons/fa";

const API_URL = process.env.REACT_APP_API_URL;

export default function Dashboard() {
  const user = JSON.parse(localStorage.getItem("hr_user"));

  const [activeView, setActiveView] = useState("upload");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState(null);
  const [error, setError] = useState(null);

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files.length > 0) {
      setFile(e.dataTransfer.files[0]);
      setMessage(null);
      setError(null);
    }
  };

  const handleFileSelect = (e) => {
    if (e.target.files.length > 0) {
      setFile(e.target.files[0]);
      setMessage(null);
      setError(null);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("excelFile", file);

    try {
      setLoading(true);
      setProgress(0);
      setMessage(null);
      setError(null);

      await axios.post(`${API_URL}/upload/excel`, formData, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("hr_token")}`,
        },
        onUploadProgress: (event) => {
          const percent = Math.round(
            (event.loaded * 100) / event.total
          );
          setProgress(percent);
        },
      });

      setMessage("File successfully uploaded to GitHub Raw layer.");
      setFile(null);
    } catch (err) {
      setError(
        err.response?.data?.message || "Upload failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <div className="layout">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="sidebar-user">
          <FaUserCircle size={60} />
          <h3>{user?.username || "User"}</h3>
        </div>

        <ul>
          <li
            className={activeView === "upload" ? "active" : ""}
            onClick={() => setActiveView("upload")}
          >
            <FaUpload /> Upload Data
          </li>

          <li
            className={activeView === "instructions" ? "active" : ""}
            onClick={() => setActiveView("instructions")}
          >
            <FaInfoCircle /> Instructions
          </li>
        </ul>

        <button className="logout-btn" onClick={logout}>
          <FaSignOutAlt /> Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="main">
        <div className="header">
          <h1>Medallion Ingestion Portal</h1>
          <p>Raw (GitHub) → Bronze → Silver → Gold</p>
        </div>

        {/* Upload View */}
        {activeView === "upload" && (
          <div
            className="full-upload-zone"
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
          >
            <h2>Drag & Drop Your Dataset Here</h2>
            <p>Excel (.xlsx) or CSV only</p>

            <input type="file" onChange={handleFileSelect} />

            {file && <p className="file-name">{file.name}</p>}

            {loading && (
              <>
                <div className="spinner"></div>
                <div className="progress-bar">
                  <div
                    className="progress"
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
                <p>{progress}%</p>
              </>
            )}

            {message && <div className="success-msg">{message}</div>}
            {error && <div className="error-msg">{error}</div>}

            <button
              className="upload-btn"
              disabled={!file || loading}
              onClick={handleUpload}
            >
              {loading ? "Uploading..." : "Upload to GitHub"}
            </button>
          </div>
        )}

        {/* Instructions View */}
        {activeView === "instructions" && (
          <div className="instruction-panel">
            <h2>How This Works</h2>
            <ol>
              <li>Upload Excel or CSV file.</li>
              <li>File is pushed to GitHub Raw layer.</li>
              <li>Fabric notebook ingests into Bronze.</li>
              <li>Pipeline transforms data to Silver and Gold.</li>
              <li>Gold layer is used for reporting.</li>
            </ol>

            <h3>Guidelines</h3>
            <ul>
              <li>restaurant_id column must exist.</li>
              <li>No duplicate primary keys.</li>
              <li>Recommended file size under 50MB.</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}