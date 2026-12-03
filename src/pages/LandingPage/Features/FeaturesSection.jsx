import { Sparkles, Eye, LayoutTemplate, SlidersHorizontal, Download, FolderOpen } from "lucide-react";
import FeatureCard from "./FeatureCard";
import "./FeatureSection.css";

const features = [
  {
    id: "ai-assistance",
    icon: Sparkles,
    title: "AI-Powered Assistance",
    description:
      "Improve your resume content with AI-powered suggestions.",
  },
  {
    id: "live-preview",
    icon: Eye,
    title: "Live Preview",
    description:
      "See your resume update in real time as you make changes.",
  },
  {
    id: "templates",
    icon: LayoutTemplate,
    title: "Professional Templates",
    description:
      "Choose from professionally designed resume templates.",
  },
  {
    id: "customization",
    icon: SlidersHorizontal,
    title: "Easy Customization",
    description:
      "Personalize fonts, colors, spacing, and resume layouts.",
  },
  {
    id: "export",
    icon: Download,
    title: "PDF & Word Export",
    description:
      "Download your finished resume in PDF or Word format.",
  },
  {
    id: "local-storage",
    icon: FolderOpen,
    title: "Local Storage",
    description:
      "Save and manage multiple resumes directly in your browser.",
  },
];

function FeaturesSection() {
  return (
    <section id="features" className="features-section">
      <div className="container">

        <div className="section-heading">
          <span className="section-eyebrow">Features</span>

          <h2>Everything you need to build your resume</h2>

          <p>
            Powerful yet simple tools to help you create a
            professional resume with confidence.
          </p>
        </div>

        <div className="features-grid">

          {
            features.map((feature) => {
              return <FeatureCard 
                key={feature.id}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
              />
            })
          }

        </div>

      </div>
    </section>
  )
}

export default FeaturesSection;