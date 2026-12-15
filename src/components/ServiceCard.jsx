function ServiceCard({ title, description, colorClass, features }) {
  return (
    <article className="card service-card h-100 text-center border shadow-sm">
      <div className="card-body p-4">
        <h3 className={`card-title h4 fw-semibold ${colorClass}`}>{title}</h3>
        <p className="card-text">{description}</p>
        <ul className="list-unstyled mb-0 d-flex flex-column gap-1">
          {features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default ServiceCard;
