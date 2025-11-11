import React, { useState } from "react";
import axios from "axios";
import BASE_URL from "../config";

function LogoUploader({ setFormationData }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async () => {
    if (!file) return alert("Please select a logo first.");
    const formData = new FormData();
    formData.append("file", file);
    setLoading(true);

    try {
      // 🔗 Replace this URL with your actual Render backend URL
      const res = await axios.post(
        "https://swarmai-drone-formation.onrender.com/upload-logo",
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      // ✅ The backend returns formation data (drone coordinates)
      setFormationData(res.data);
      alert("Logo uploaded successfully!");
    } catch (err) {
      console.error("Upload failed:", err);
      alert("Upload failed. Please check your backend or file format.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Upload Company Logo</h2>
      <input
        type="file"
        accept="image/*"
        onChange={(e) => setFile(e.target.files[0])}
        style={{ marginBottom: "10px" }}
      />
      <br />
      <button
        onClick={handleUpload}
        disabled={loading}
        style={{
          padding: "10px 20px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        {loading ? "Uploading..." : "Upload Logo"}
      </button>
    </div>
  );
}

export default LogoUploader;
