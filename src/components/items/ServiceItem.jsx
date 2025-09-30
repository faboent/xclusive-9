import React from 'react';
import PropertyItem from './PropertyItem';

const ServiceItem = ({ service }) => {
    // Map service fields to the shape expected by PropertyItem
    const mapped = {
        thumb: service.thumb,
        price: service.price,
        day: service.unit,
        title: service.title,
        desc: service.desc,
        locationIcon: <i className="fas fa-tags"></i>,
        location: '',
        amenities: [],
        btnText: service.linkText || 'Learn More',
        dataSort: 'Newest',
        dataStatuses: 'Sell',
        dataTypes: 'Services',
        dataLocations: 'Nigeria',
        category: 'Services',
        categoryIcon: <i className="fas fa-briefcase"></i>,
        tag: '',
    };

    return (
        <PropertyItem 
            property={mapped} 
            itemClass=""
            iconsClass=""
            btnClass=""
            badgeText=""
            badgeClass=""
            btnRenderBottom={false}
            btnRenderRight={true}
            baseUrl="services"
        />
    );
};

export default ServiceItem;


