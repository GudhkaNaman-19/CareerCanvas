import { Sparkles, CircleCheck } from "lucide-react";

function BuilderMockUp() {
  return (
    <div className="hero-visual">

      <div className="builder-mockup">

        <div className="mockup-header">
          <div className="mockup-window-controls" aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <span>CareerCanvas</span>

          <span className="mockup-save-status">
            <CircleCheck size={12} aria-hidden="true" />
            Saved
          </span>
        </div>

        <div className="mockup-workspace">

          <div className="mockup-sidebar">
            <p className="mockup-sidebar-title">
              Resume Sections
            </p>

            <ul className="mockup-navigation">
              <li className="active">Personal Information</li>
              <li>Professional Summary</li>
              <li>Work Experience</li>
              <li>Education</li>
              <li>Skills</li>
              <li>Projects</li>
              <li>Templates</li>
              <li>Customization</li>
            </ul>
          </div>

          <div className="mockup-preview">

            <div className="mockup-preview-toolbar">
              <span>Resume Preview</span>
              <span>A4</span>
            </div>

            <div className="mockup-resume">

              <div className="mockup-resume-header">
                <h2>Alex Morgan</h2>
                <p>Frontend Developer</p>
                <p>alex@example.com | Portfolio</p>
              </div>

              <div className="mockup-resume-section">
                <h3>Professional Summary</h3>
                <p>
                  Frontend developer passionate about
                  building responsive, accessible and
                  user-friendly web applications.
                </p>
              </div>

              <div className="mockup-resume-section">
                <h3>Work Experience</h3>
                <h4>Frontend Developer</h4>
                <p>Studio Digital | 2024 – Present</p>
                <ul>
                  <li>Developed responsive web interfaces.</li>
                  <li>Built reusable React components.</li>
                </ul>
              </div>

              <div className="mockup-resume-section">
                <h3>Education</h3>
                <h4>Bachelor of Computer Science</h4>
                <p>2020 – 2024</p>
              </div>

              <div className="mockup-resume-section">
                <h3>Skills</h3>
                <p>HTML, CSS, JavaScript, React, Git</p>
              </div>

            </div>

          </div>

        </div>

      </div>

      <div className="hero-floating-card">
        <div className="floating-card-icon">
          <Sparkles size={24} aria-hidden="true" />
        </div>
        <div>
          <strong>AI Writing Assistant</strong>
          <p>Improve your resume with AI</p>
        </div>
      </div>

    </div>
  )
}

export default BuilderMockUp;