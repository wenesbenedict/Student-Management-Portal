const contactDetails = [
  {
    label: 'Email',
    value: 'students@college.edu',
    href: 'mailto:students@college.edu',
    icon: 'bi-envelope',
  },
  {
    label: 'Phone',
    value: '+91 98765 43210',
    href: 'tel:+919876543210',
    icon: 'bi-telephone',
  },
  {
    label: 'Address',
    value: 'Coimbatore, Tamil Nadu',
    icon: 'bi-geo-alt',
  },
];

function ContactSection() {
  return (
    <section id="contact" className="bg-body-tertiary py-5">
      <div className="container text-center">
        <h2 className="fw-bold mb-4">Contact Us</h2>
        <div className="row g-3 justify-content-center">
          {contactDetails.map((item) => (
            <div className="col-12 col-md-4" key={item.label}>
              <article className="card h-100">
                <div className="card-body">
                  <i className={`bi ${item.icon} fs-3 text-primary`} aria-hidden="true" />
                  <h3 className="h5 mt-2">{item.label}</h3>
                  {item.href ? (
                    <a href={item.href} aria-label={`${item.label}: ${item.value}`}>
                      {item.value}
                    </a>
                  ) : (
                    <p className="mb-0">{item.value}</p>
                  )}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
