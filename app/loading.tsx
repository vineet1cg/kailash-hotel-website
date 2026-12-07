export default function Loading() {
  return (
    <main id="main-content" className="loading-state" aria-busy="true" aria-label="Loading page">
      <div className="container skeleton-stack">
        <span className="skeleton-bar" style={{ width: "140px", height: "14px" }} />
        <span className="skeleton-bar" style={{ width: "min(620px, 85%)", height: "56px" }} />
        <span className="skeleton-bar" style={{ width: "min(540px, 80%)", height: "20px" }} />
        <span className="skeleton-bar" style={{ width: "min(380px, 60%)", height: "20px" }} />
      </div>
    </main>
  );
}
