// app/routes/coding.tsx
export default function CodingPortfolio() {
  return (
    <div className="portfolio-section">
      <header className="portfolio-header">
        <h1 className="portfolio-title">Coding Projects</h1>
        <p className="portfolio-subtitle">
          Welcome to my development portfolio. Here is a look at what I've been building:
        </p>
      </header>
      
      <div className="project-grid">
        {/* Example Project Card */}
        <article className="project-card">
          <div className="project-card-body">
            <h3 className="project-card-title">Project Name</h3>
            <p className="project-card-description">
              A brief description of the stack and what the app does.
            </p>
            <div className="project-tags">
              <span className="project-tag">React Router</span>
              <span className="project-tag">TypeScript</span>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}