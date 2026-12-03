import Brand from "./Brand.jsx";
import "./Footer.css";

function Footer() {
  return (
    <footer className="landing-footer">
      <div className="container">

        <div className="footer-main">

          <div className="footer-brand">

            <Brand />

            <p className="footer-tagline">
              Design your next opportunity.
            </p>

            <p className="footer-description">
              A modern, AI-assisted resume builder for students
              and professionals.
            </p>

          </div>

          <nav className="footer-navigation" aria-label="Product links">
            <h3>Product</h3>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#templates">Templates</a></li>
              <li><a href="#how-it-works">How It Works</a></li>
              <li><a href="/resumes">My Resumes</a></li>
            </ul>
          </nav>

          <nav className="footer-navigation" aria-label="Project links">
            <h3>Project</h3>
            <ul>
              <li>
                <a
                  href="https://github.com/GudhkaNaman-19/CareerCanvas"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a href="#privacy-notice">Privacy</a>
              </li>
            </ul>
          </nav>

          <div id="privacy-notice" className="footer-privacy">
            <h3>Your Data, Your Control</h3>
            <p>
              Your resumes are stored locally in your browser.
              When you use AI features, relevant resume content
              may be shared with the AI service.
            </p>
          </div>

        </div>

        <div className="footer-bottom">
          <p>&copy; 2026 CareerCanvas.</p>
          <p>Built with React.</p>
        </div>

      </div>
    </footer>
  )
}

export default Footer;