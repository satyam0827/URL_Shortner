import "../App.css"

const Result = ({ shortUrl }) => {
  if (!shortUrl) return null;

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(shortUrl);
      alert("Short URL copied!");
    } catch (err) {
      alert("Failed to copy");
    }
  };

  return (
    <div style={{ marginTop: "20px" }}>
      <p style={{color: "white"}}>
        Short URL:{" "}
        <a href={shortUrl} target="_blank" rel="noreferrer">
          {shortUrl}
        </a>
      </p>
      <button onClick={copyToClipboard} >Copy</button>
    </div>
  );
};

export default Result;
