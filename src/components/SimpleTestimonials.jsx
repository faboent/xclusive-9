import React from 'react';
import SectionHeading from '../common/SectionHeading';
import { testimonials } from '../data/HomeOneData/HomeOneData';

const SimpleTestimonials = () => {
  return (
    <section className="testimonial-simple padding-y-60">
      <div className="container container-two">
        <SectionHeading
          headingClass="section-heading style-left"
          subtitle="Happy Clients"
          subtitleClass=""
          title="What our clients say"
          renderDesc={false}
          desc=""
          renderButton={false}
        />

        <div className="row g-4">
          {testimonials.map((t, idx) => (
            <div className="col-md-6" key={idx}>
              <div className="testimonial-item style-simple h-100">
                <div className="testimonial-item__top flx-between">
                  <div className="testimonial-item__info">
                    <h6 className="testimonial-item__name">{t.name}</h6>
                    <span className="testimonial-item__designation">{t.designation}</span>
                  </div>
                  {t.quote && <img src={t.quote} alt="" />}
                </div>
                <p className="testimonial-item__desc mt-3">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SimpleTestimonials;


