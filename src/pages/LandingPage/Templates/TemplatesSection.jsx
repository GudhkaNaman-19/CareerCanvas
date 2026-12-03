import TemplateCard from "./TemplateCard.jsx";
import ClassicTemplate from "../../../components/templates/ClassicTemplate.jsx";
import ModernTemplate from "../../../components/templates/ModernTemplate.jsx";
import MinimalTemplate from "../../../components/templates/MinimalTemplate.jsx";
import sampleResume from "../../../data/sampleResume.js";
import "./TemplatesSection.css"

const templates = [
  {
    id: "classic",
    title: "Classic",
    badge: "ATS-Friendly Layout",
    description:
      "A traditional, professional resume layout.",
    component: ClassicTemplate,
  },
  {
    id: "modern",
    title: "Modern",
    badge: "Contemporary",
    description:
      "A stylish two-column resume layout.",
    component: ModernTemplate,
  },
  {
    id: "minimal",
    title: "Minimal",
    badge: "Clean & Simple",
    description:
      "A simple layout with clean typography.",
    component: MinimalTemplate,
  },
];

function TemplatesSection() {
  return (
    <section id="templates" className="templates-section">
      <div className="container">

        <div className="section-heading">
          <span className="section-eyebrow">Resume Templates</span>

          <h2>Find a template that fits your story</h2>

          <p>
            Start with a professional template and customize
            it to match your personality and career goals.
          </p>
        </div>

        <div className="templates-grid">

          {
            templates.map((template) => {
              const Template = template.component;

              return (
                <TemplateCard
                  key={template.id}
                  title={template.title}
                  badge={template.badge}
                  description={template.description}
                >
                  <Template resume={sampleResume} />
                </TemplateCard>
              )
            })
          }

        </div>

      </div>
    </section>
  )
}

export default TemplatesSection;