const UrlResult = ({ shortUrl }) => {
  if (!shortUrl) {
    return null;
  }

  return (
    <div className="result-box">
      <span>Your short URL</span>
      <a href={shortUrl} target="_blank" rel="noreferrer">
        {shortUrl}
      </a>
    </div>
  );
};

export default UrlResult;
