// app/routes/art.tsx
export default function ArtPortfolio() {
  return (
    <div className="portfolio-section">
      <header className="portfolio-header">
        <h1 className="portfolio-title">Art Gallery</h1>
        <p className="portfolio-subtitle">
          Welcome to my creative space. Explore my sketches, digital art, and designs:
        </p>
      </header>
      
      <div className="gallery-grid">
        {/* Example Art Piece */}
        <article className="art-card">
          <div className="art-image-placeholder">
            <span>[ Art Piece Image ]</span>
          </div>
          <div className="art-card-body">
            <h3 className="art-card-title">Artwork Title</h3>
            <p className="art-card-meta">Digital Painting, 2026</p>
          </div>
        </article>
      </div>
    </div>
  );
}