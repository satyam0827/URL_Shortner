import axios from "axios";
import { useState } from "react";
import Result from "./Result";

const UrlForm = () => {
  const [longUrl, setLongUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [loading, setLoading] = useState(false);

  const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

  const handleSubmit = async () => {
    if (!longUrl) return alert("Enter a URL");

    try {
      setLoading(true);
      const res = await axios.post(`${apiBaseUrl}/shorten`, {
        longUrl
      });
      setShortUrl(res.data.shortUrl);
    } catch (err) {
      alert("Error shortening URL");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="form-div">
      <input
        type="text"
        placeholder="Enter URL to shorten e.g. 'https://www.google.com'"
        value={longUrl}
        onChange={(e) => setLongUrl(e.target.value)}
        style={{ width: "300px" }}
      />
      <button onClick={handleSubmit} disabled={loading} id="btn">
        {loading ? "Shortening..." : "Shorten"}
      </button>

      <Result shortUrl={shortUrl} />
    </div>
  );
};

export default UrlForm;
