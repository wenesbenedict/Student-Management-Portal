import ServiceCard from './ServiceCard.jsx';

const services = [
  {
    title: 'Student Records',
    description: 'Maintain student personal and academic information in an organized manner.',
    colorClass: 'text-primary',
    features: ['Personal details', 'Academic history', 'Document storage'],
  },
  {
    title: 'Attendance',
    description: 'Monitor student attendance and maintain attendance records.',
    colorClass: 'text-success',
    features: ['Daily attendance', 'Class-wise records', 'Attendance summaries'],
  },
  {
    title: 'Examination',
    description: 'Manage examination schedules, results and academic performance.',
    colorClass: 'text-danger',
    features: ['Exam schedules', 'Student results', 'Performance tracking'],
  },
];

function ServicesSection() {
  return (
    <section id="services" className="py-5">
      <div className="container">
        <h2 className="text-center fw-bold mb-5">Our Services</h2>
        <div className="row g-4">
          {services.map((service) => (
            <div className="col-12 col-md-6 col-lg-4" key={service.title}>
              <ServiceCard {...service} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
