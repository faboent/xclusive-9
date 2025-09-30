import React from 'react';
import SectionHeading from '../common/SectionHeading';
import { servicesOffered } from '../data/HomeOneData/HomeOneData';
import ServiceItem from './items/ServiceItem';

const ServicesOffered = () => {
    return (
        <section className="property padding-y-120">
                <div className="container container-two">
                <SectionHeading 
                    headingClass="style-left style-dark flx-between align-items-end gap-3"  
                    subtitle="Services"
                    subtitleClass="" 
                    title="Services Offered" 
                    renderDesc={false}
                    desc=""
                />

                <div className="row gy-4">
                    {servicesOffered.map((service) => (
                        <div className="col-lg-4 col-sm-6" key={service.id}>
                            <ServiceItem service={service} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ServicesOffered;


