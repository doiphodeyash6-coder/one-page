import React from 'react';

const services = [
  { title: 'Web Dev', desc: 'React apps', icon: 'fa-code' },
  { title: 'Design', desc: 'Modern UI', icon: 'fa-paint-brush' },
  { title: 'Consulting', desc: 'Expert help', icon: 'fa-brain' }
];
const Content = () => {
  return (
    <section id="services" className="services-section py-5">
      <div className="container">
     <h2 className="text-center mb-5 fw-bold text-white">Our Services</h2>

        <div className="row g-4">
  {services.map((service, index) => (
    <div key={index} className="col-md-4" data-aos="zoom-in">
      <div className="service-card text-center p-4">
        <i className={`fas ${service.icon} fa-3x mb-3`}></i>
        <h5>{service.title}</h5>
        <p>{service.desc}</p>
      </div>
    </div>
  ))}
</div>
      </div>
    </section>
  );
};

export default Content;