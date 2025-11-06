import React, { useState } from "react";
import axios from "axios";

function App() {
  const [file, setFile] = useState(null);
  const [summary, setSummary] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return alert("Upload a PDF first!");
    const formData = new FormData();
    formData.append("file", file);
    const res = await axios.post("http://127.0.0.1:5000/summarize", formData);
    setSummary(res.data.summary);
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Inter, sans-serif" }}>
      <h1>🧠 Research Paper Explainer</h1>
      <form onSubmit={handleSubmit}>
        <input type="file" accept=".pdf" onChange={(e) => setFile(e.target.files[0])} />
        <button type="submit">Summarize</button>
      </form>

      {summary && (
        <div style={{ marginTop: "20px" }}>
          <h3>Summary:</h3>
          <p>{summary}</p>
        </div>
      )}
    </div>
  );
}

export default App;