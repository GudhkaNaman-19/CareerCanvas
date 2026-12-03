function TemplateCard({title, badge, description, children}) {
  return (
    <article className="template-card">
      <div className="template-preview">
        {children}
      </div>

      <div className="template-information">
        <div className="template-title">
          <h3>{title}</h3>

          {badge && (
            <span className="template-badge">
              {badge}
            </span>
          )}
        </div>

        <p>{description}</p>

        <button
          type="button"
          className="btn btn-secondary"
        >
          Use Template
        </button>
      </div>
    </article>
  );
}

export default TemplateCard;