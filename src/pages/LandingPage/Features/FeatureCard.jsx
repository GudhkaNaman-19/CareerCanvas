function FeatureCard({icon: Icon, title, description}) {
  return (
    <article className="feature-card">
      <div className="feature-icon" aria-hidden="true">
        <Icon size={24} strokeWidth={2} />
      </div>
      <h3>{title}</h3>
      <p>
        {description}
      </p>
    </article>
  )
}

export default FeatureCard;