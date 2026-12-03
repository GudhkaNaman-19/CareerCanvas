import { PencilLine, Sparkles, Download } from "lucide-react";
import StepCard from "./StepCard.jsx";
import "./HowItWorks.css";

const steps = [
  {
    id: "add-information",
    icon: PencilLine,
    title: "Add Your Information",
    description:
      "Enter your personal details, work experience, education, skills, and other professional information.",
  },
  {
    id: "enhance-customize",
    icon: Sparkles,
    title: "Enhance & Customize",
    description:
      "Improve your content with AI assistance and personalize your resume with professional templates.",
  },
  {
    id: "preview-download",
    icon: Download,
    title: "Preview & Download",
    description:
      "Review your resume in real time and download it in PDF or Word format.",
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="how-it-works-section">
      <div className="container">

        <div className="section-heading">
          <span className="section-eyebrow">How It Works</span>

          <h2>Your next resume in three simple steps</h2>

          <p>
            From your first draft to your final download,
            CareerCanvas makes resume building straightforward.
          </p>
        </div>

        <ol className="steps-grid">

          {
            steps.map((step, index) => {
              return <StepCard
                key={index}
                number={index + 1}
                icon={step.icon}
                title={step.title}
                description={step.description}
              /> 
            })
          }

        </ol>

      </div>
    </section>
  )
}

export default HowItWorks;