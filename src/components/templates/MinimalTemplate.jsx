function MinimalTemplate({ resume }) {
  const {
    personalInfo,
    summary,
    experience,
    education,
    skills,
    projects,
    certifications,
    languages,
  } = resume;

  return (
    <div className="resume-paper resume-minimal">
      {/* Personal Information */}
      <div className="resume-header">
        <h3>{personalInfo.fullName}</h3>
        <p>{personalInfo.professionalTitle}</p>
        <p>{personalInfo.email}</p>
      </div>

      {/* Professional Summary */}
      {summary && (
        <div className="resume-section">
          <h4>Professional Summary</h4>
          <p>{summary}</p>
        </div>
      )}

      {/* Work Experience */}
      {experience.length > 0 && (
        <div className="resume-section">
          <h4>Work Experience</h4>

          {experience.map((item) => (
            <div key={item.id}>
              <strong>{item.position}</strong>

              <p>
                {item.company} | {item.startDate} –{" "}
                {item.currentlyWorking ? "Present" : item.endDate}
              </p>

              {item.description.trim() && (
                <ul>
                  {item.description
                    .split("\n")
                    .filter((line) => line.trim())
                    .map((line, index) => (
                      <li key={index}>{line}</li>
                    ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className="resume-section">
          <h4>Education</h4>

          {education.map((item) => (
            <div key={item.id}>
              <strong>{item.degree}</strong>

              {item.institution && <p>{item.institution}</p>}

              <p>
                {item.startDate} –{" "}
                {item.currentlyStudying ? "Present" : item.endDate}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Skills */}
      {skills.technical.length > 0 && (
        <div className="resume-section">
          <h4>Skills</h4>
          <p>{skills.technical.join(", ")}</p>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div className="resume-section">
          <h4>Projects</h4>

          {projects.map((item) => (
            <div key={item.id}>
              <strong>{item.name}</strong>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div className="resume-section">
          <h4>Certifications</h4>

          {certifications.map((item) => (
            <p key={item.id}>
              {item.name} – {item.date}
            </p>
          ))}
        </div>
      )}

      {/* Languages */}
      {languages.length > 0 && (
        <div className="resume-section">
          <h4>Languages</h4>

          <p>
            {languages
              .map((item) => `${item.name} (${item.proficiency})`)
              .join(", ")}
          </p>
        </div>
      )}
    </div>
  );
}

export default MinimalTemplate;