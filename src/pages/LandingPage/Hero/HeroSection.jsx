import { Sparkles, CircleCheck } from "lucide-react";
import BuilderMockUp from "./BuilderMockUp";
import "./HeroSection.css";

function HeroSection() {
  return (
    <section className="hero-section">
      <div className="container hero-container">

        <div className="hero-content">

          <div className="hero-badge">
            <Sparkles size={16} aria-hidden="true" />
            AI-Powered Resume Builder
          </div>

          <h1 className="hero-title">
            Design your next <span>opportunity.</span>
          </h1>

          <p className="hero-description">
            Create professional, personalized resumes with
            AI-powered assistance, customizable templates,
            and real-time previews. Build a resume that
            reflects your skills, experience, and ambitions.
          </p>

          <div className="hero-actions">
            <button type="button" className="btn btn-primary btn-large">
              Create My Resume
            </button>

            <a href="#templates" className="btn btn-secondary btn-large">
              Explore Templates
            </a>
          </div>

          <div className="hero-highlights">
            <span>
              <CircleCheck size={16} aria-hidden="true" />
              No sign-up required
            </span>

            <span>
              <CircleCheck size={16} aria-hidden="true" />
              Customizable templates
            </span>

            <span>
              <CircleCheck size={16} aria-hidden="true" />
              PDF and Word export
            </span>
          </div>

        </div>

        <BuilderMockUp />

      </div>
    </section>
  )
}

export default HeroSection;