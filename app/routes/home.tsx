import { Link } from "react-router";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Katie | Portfolio" },
    { name: "description", content: "Welcome to my personal art and coding portfolio." },
  ];
}

export default function Home() {
  return (
    <div className="profile-container">
      
      {/* Intro Bio Section */}
      <section className="profile-hero">
        <h1 className="profile-name">Hi, I'm Katie</h1>
        <p className="profile-bio">
          Welcome to my digital space. I'm a creator working at the intersection of 
          software development and visual art. I build clean, functional web applications 
          and explore expression through digital paintings and sketches.
        </p>
      </section>

      {/* Main Profile Info with Clear Headings */}
      <section className="profile-details">
        <div className="detail-block">
          <h2 className="section-heading">My Approach</h2>
          <p className="detail-text">
            I believe that logic and creativity go hand in hand. Designing clean user 
            interfaces requires an artistic eye, while structuring maintainable code 
            demands technical rigor. Bringing both halves together is my favorite challenge.
          </p>
        </div>

        <div className="detail-block">
          <h2 className="section-heading">Current Focus</h2>
          <p className="detail-text">
            Right now, I'm diving deep into modular web layouts, type-safe development 
            environments, and mastering light study work in digital illustrations.
          </p>
        </div>
      </section>

      {/* Navigation Split Cards with CTA Buttons */}
      <section className="portfolio-split">
        <div className="split-card">
          <div className="split-card-content">
            <h3 className="card-heading">Coding Portfolio</h3>
            <p className="split-card-text">
              Explore my engineering projects, interactive tools, open-source experiments, 
              and technical stacks.
            </p>
          </div>
          <Link to="/coding" className="portfolio-btn primary-btn">
            View Projects
          </Link>
        </div>

        <div className="split-card">
          <div className="split-card-content">
            <h3 className="card-heading">Art Gallery</h3>
            <p className="split-card-text">
              Browse through my personal creative collection including traditional sketches, 
              paintings, and digital art pieces.
            </p>
          </div>
          <Link to="/art" className="portfolio-btn secondary-btn">
            Explore Gallery
          </Link>
        </div>
      </section>
    </div>
  );
}