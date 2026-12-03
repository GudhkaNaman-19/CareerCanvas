function StepCard({ number, icon: Icon, title, description }) {
  return (
    <li className="step-card">
      <div className="step-icon" aria-hidden="true">
        <Icon size={28} strokeWidth={2} />

        <span className="step-number">
          {number}
        </span>
      </div>

      <h3>{title}</h3>

      <p>{description}</p>
    </li>
  );
}

export default StepCard;