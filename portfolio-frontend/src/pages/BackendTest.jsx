
import { useEffect, useState } from "react";
import axios from "../api/axios";

function BackendTest() {
  const [message, setMessage] = useState("Connecting to backend...");
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("/test")
      .then((response) => {
        setMessage(response.data);
      })
      .catch((err) => {
        console.error("Backend connection error:", err);
        setError("Unable to connect to Spring Boot backend.");
      });
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h2>Backend Connection Test</h2>

      {error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : (
        <p style={{ color: "green" }}>{message}</p>
      )}
    </div>
  );
}

export default BackendTest;
