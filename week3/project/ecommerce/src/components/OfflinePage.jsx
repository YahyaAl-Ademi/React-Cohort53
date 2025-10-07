export default function OfflinePage() {
  return (
    <div className="offline-container">
      <h1>You are offline</h1>
      <p>
        Check your internet connection. Then refresh.
      </p>
      <div className="offline-buttons">
        <button onClick={() => window.location.reload()}>Refresh</button>
      </div>
    </div>
  );
}
