const RecentUrls = ({ urls }) => {
  if (!urls.length) {
    return null;
  }

  return (
    <section className="recent-section">
      <h2>Last 5 shortened URLs</h2>
      <ul>
        {urls.map((item) => (
          <li key={`${item.shortCode}-${item.shortUrl}`}>
            <a href={item.shortUrl} target="_blank" rel="noreferrer">
              {item.shortUrl}
            </a>
            <p>{item.originalUrl}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default RecentUrls;
