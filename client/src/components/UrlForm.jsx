const UrlForm = ({ url, onUrlChange, onSubmit, loading }) => {
  return (
    <form className="url-form" onSubmit={onSubmit}>
      <label htmlFor="url-input">Enter a long URL</label>
      <div className="input-row">
        <input
          id="url-input"
          type="url"
          placeholder="https://example.com/very-long-link"
          value={url}
          onChange={(event) => onUrlChange(event.target.value)}
          disabled={loading}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Shortening..." : "Shorten"}
        </button>
      </div>
    </form>
  );
};

export default UrlForm;
