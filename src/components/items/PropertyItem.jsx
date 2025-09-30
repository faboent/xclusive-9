import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { PropertyFilterContext } from '../../contextApi/PropertyFilterContext';
import { slugURL } from '../../utility/Utility';

const PropertyItem = ({ property, itemClass, iconsClass, btnClass, badgeText, badgeClass, btnRenderBottom, btnRenderRight, baseUrl = 'property'}) => {

    const { 
        thumb, 
        price, 
        day, 
        title, 
        desc, 
        locationIcon, 
        location, 
        amenities,  
        btnText, 
        dataSort, 
        dataStatuses, 
        dataTypes, 
        dataLocations,
        // Optional fields to support event-style cards (as in the provided screenshot)
        category, 
        categoryIcon, 
        city, 
        country, 
        eventDate, 
        eventTime, 
        tag,
    } = property; 

    // Details Slug
    const propertyURL = slugURL({url: baseUrl, slug: title}); 

    // For Random Badge
    const renderBadge = Math.random() < .5;

    // **************** Data Filter Search Code Start ****************
    const {selectedSort, dataStatus, dataType, dataLocation} = useContext(PropertyFilterContext); 

    const shouldHideSort = selectedSort !== 'All' && selectedSort !== property["dataSort"];
    const shouldHideStatus = dataStatus !== 'All' && dataStatus !== property["dataStatuses"];
    const shouldHideType = dataType !== 'All' && dataType !== property["dataTypes"];
    const shouldHideLocation = dataLocation !== 'All' && dataLocation !== property["dataLocations"];

    if (shouldHideSort || shouldHideStatus || shouldHideType || shouldHideLocation) {
        itemClass += " d-none";
    } 
    // **************** Data Filter Search Code End ****************
    
    // Derive display values with graceful fallbacks so existing data keeps working
    const displayLocation = (city || country)
        ? [city, country].filter(Boolean).join(', ')
        : location;

    const displayTopRight = city || (location ? String(location).split(',')[0] : '');

    const displayDateTime = eventDate && eventTime
        ? `${eventDate} • ${eventTime}`
        : (eventDate || eventTime || '');

    const displayDesc = desc && desc.trim().length > 0 ? desc : 'No description available';

    return (
        <>
            <div className={`property-item ${itemClass}`} 
                datastatus={dataStatuses} 
                datatype={dataTypes} 
                datalocation={dataLocations}
                datasort={dataSort}
            >
                <div className="property-item__thumb">
                    <Link to={propertyURL} state={{ thumb, title, desc, price}} className="link">
                        <img src={thumb} alt="" className="cover-img"/>
                    </Link> 
                   
                </div>
                <div className="property-item__content">   
                    {/* Header row similar to screenshot: small title left, city right */}
                    <div className="flx-between align-items-start gap-2 mb-2">
                        <h6 className="property-item__title-small">{title}</h6>
                        {displayTopRight && <span className="property-item__top-right">{displayTopRight}</span>}
                    </div>

                    {/* Category row */}
                    {(category || categoryIcon) && (
                        <p className="property-item__category d-flex gap-2 mb-3">
                            <span className={`icon ${iconsClass}`}>{categoryIcon || <i className="fas fa-camera"></i>}</span>
                            {category || 'Category'}
                        </p>
                    )}

                    {/* Big title */}
                    <h6 className="property-item__title"> 
                        <Link to={propertyURL} state={{ thumb, title, desc, price}} className="link">{title}</Link> 
                    </h6>

                    {/* Location */}
                    {(displayLocation || locationIcon) && (
                        <p className="property-item__location d-flex gap-2"> 
                            <span className={`icon ${iconsClass}`}> {locationIcon}</span>
                            {displayLocation}
                        </p>
                    )}

                    {/* Date & Time */}
                    {displayDateTime && (
                        <p className="property-item__datetime text-muted mb-2">{displayDateTime}</p>
                    )}

                    {/* Description with fallback */}
                    <p className="property-item__desc mb-3">{displayDesc}</p>

                    {/* Optional tag */}
                    {tag && (
                        <p className="property-item__tag text-muted mb-3">{tag}</p>
                    )}

                    {/* Price (keep original if present) */}
                    {(price || day) && (
                        <h6 className="property-item__price">{price}
                            <span className="day">{day}</span> 
                        </h6>
                    )}
                    <div className="property-item__bottom flx-between gap-2">
                    
                        {
                            btnRenderRight && (
                                <Link to={propertyURL} state={{ thumb, title, desc, price}} className={`simple-btn ${btnClass}`}>
                                    {btnText || 'Buy Now'}
                                    <span className="icon-right"> <i className="fas fa-arrow-right"></i> </span> 
                                </Link>
                            )
                        }
                    </div>

                    {
                        btnRenderBottom &&
                        (
                            <Link to={propertyURL} state={{ thumb, title, desc, price}} className={`simple-btn ${btnClass}`}>
                                {btnText || 'Buy Now'}
                                <span className="icon-right"> <i className="fas fa-arrow-right"></i> </span> 
                            </Link>
                        )
                    }
                </div>
            </div>   
        </>
    );
};

export default PropertyItem;





