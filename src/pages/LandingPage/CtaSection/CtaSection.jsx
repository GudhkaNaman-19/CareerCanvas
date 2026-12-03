import { ArrowRight } from "lucide-react";
import "./CtaSection.css";

function CtaSection() {
  return (
    <section className="cta-section">
      <div className="container">

        <div className="cta-banner">

          <span className="cta-eyebrow">
            Your future starts here
          </span>

          <h2>Ready to design your next opportunity?</h2>

          <p>
            Create a resume that represents who you are
            and where you want to go.
          </p>

          <button type="button" className="btn btn-cta btn-large">
            Create My Resume
            <span aria-hidden="true"> 
              <ArrowRight />
            </span>
          </button>

          <span className="cta-note">
            No account required. Start building today.
          </span>

        </div>

      </div>
    </section>
  )
}

export default CtaSection;