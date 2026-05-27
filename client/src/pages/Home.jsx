import { useEffect, useState } from "react";
import { shortenUrl } from "../api/urlApi.js";
import RecentUrls from "../components/RecentUrls.jsx";
import UrlForm from "../components/UrlForm.jsx";
import UrlResult from "../components/UrlResult.jsx";

const RECENT_URLS_KEY = "mini-url-shortener-recent";

const Home = () => {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [recentUrls, setRecentUrls] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const storedUrls = localStorage.getItem(RECENT_URLS_KEY);

    if (storedUrls) {
      try {
        setRecentUrls(JSON.parse(storedUrls));
      } catch {
        localStorage.removeItem(RECENT_URLS_KEY);
      }
    }
  }, []);

  const saveRecentUrl = (newUrl) => {
    const nextUrls = [
      newUrl,
      ...recentUrls.filter((item) => item.shortUrl !== newUrl.shortUrl),
    ].slice(0, 5);

    setRecentUrls(nextUrls);
    localStorage.setItem(RECENT_URLS_KEY, JSON.stringify(nextUrls));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setShortUrl("");

    if (!url.trim()) {
      setError("Please enter a URL before shortening.");
      return;
    }

    setLoading(true);

    try {
      const data = await shortenUrl(url.trim());
      setShortUrl(data.shortUrl);
      saveRecentUrl({
        originalUrl: url.trim(),
        shortCode: data.shortCode,
        shortUrl: data.shortUrl,
      });
      setUrl("");
    } catch (apiError) {
      const message =
        apiError.response?.data?.message ||
        "Unable to shorten the URL. Please check the server and try again.";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="page-shell">
      <section className="app-card">
        <div className="header">
          <p>Mini project</p>
          <h1>Mini URL Shortener</h1>
        </div>

        <UrlForm
          url={url}
          onUrlChange={setUrl}
          onSubmit={handleSubmit}
          loading={loading}
        />

        {error && <div className="error-message">{error}</div>}

        <UrlResult shortUrl={shortUrl} />

        <RecentUrls urls={recentUrls} />
      </section>
    </main>
  );
};

export default Home;
