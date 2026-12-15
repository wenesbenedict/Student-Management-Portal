function WelcomeSection() {
  return (
    <section id="home" className="hero-section py-5 mt-5">
      <div className="container py-4 text-center">
        <h1 className="display-5 fw-bold text-primary mb-3">
          Welcome to Student Management System
        </h1>
        <p className="lead mb-3">
          A simple platform to manage student information and academic activities efficiently.
        </p>
        <p className="mx-auto mb-4 col-lg-8">
          Student Management System is designed to simplify student administration in educational
          institutions. It helps faculty members manage academic information and improve
          administrative efficiency.
        </p>
        <div className="d-flex flex-column flex-sm-row justify-content-center gap-2">
          <a href="#services" className="btn btn-primary btn-lg px-4">
            Learn More
          </a>
          <a href="#contact" className="btn btn-outline-primary btn-lg px-4">
            Contact Us
          </a>
        </div>
      </div>
    </section>
  );
}

export default WelcomeSection;
