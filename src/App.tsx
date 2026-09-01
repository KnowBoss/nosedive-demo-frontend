import { useEffect, useState } from "react";

type HealthResponse = { timestamp: string };

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";
const healthUrl = `${apiBaseUrl.replace(/\/$/, "")}/health`;

export function App() {
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [timestamp, setTimestamp] = useState("");

  useEffect(() => {
    fetch(healthUrl)
      .then(async (response) => {
        if (!response.ok) throw new Error(`Health check returned ${response.status}`);
        return (await response.json()) as HealthResponse;
      })
      .then(({ timestamp: value }) => {
        setTimestamp(value);
        setStatus("ready");
      })
      .catch(() => setStatus("error"));
  }, []);

  return (
    <main style={{ fontFamily: "system-ui, sans-serif", margin: "4rem auto", maxWidth: 560 }}>
      <h1>Sandbox health</h1>
      {status === "loading" && <p>Checking the API…</p>}
      {status === "ready" && <p>Healthy at <time dateTime={timestamp}>{timestamp}</time></p>}
      {status === "error" && <p>Unable to reach the health API at {healthUrl}.</p>}
    </main>
  );
}
