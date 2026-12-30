import React, { useState } from "react";
import "./App.css";

const API_URL = "https://official-joke-api.appspot.com/random_joke";

function App() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchJoke = async () => {
    setLoading(true);
    setJoke(null);
    setError("");

    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Request failed");
      const data = await response.json();
      if (data.error || !(data.setup || data.joke)) {
        throw new Error("Invalid response");
      }
      setJoke(data);
    } catch {
      setError("Could not fetch a joke. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container">
      <div className="card">
        <h1>Random Joke</h1>
        <p className="subtitle">Click the button to fetch a fresh one.</p>
        <button className="fetch-btn" onClick={fetchJoke} disabled={loading}>
          {loading ? "Fetching..." : "Fetch joke"}
        </button>
        <div className="result" aria-live="polite">
          {!joke && !error && !loading && (
            <p className="subtitle">No joke yet.</p>
          )}
          {joke && (
            <>
              <p>{joke.setup || joke.joke}</p>
              {joke.punchline && <p className="punchline">{joke.punchline}</p>}
            </>
          )}
          {error && (
            <>
              <p className="error">{error}</p>
              <button className="retry-btn" onClick={fetchJoke}>Try again</button>
            </>
          )}
        </div>
      </div>
    </main>
  );
}

export default App;
