import React from 'react';
import { Link } from 'react-router-dom';

const PortfolioItem = ({ portfolio }) => {
    const {thumb, title, desc, btnIcon} = portfolio; 

    return (
        <div className="portfolio-item">
            <div className="portfolio-item__thumb">
                <img src={thumb} alt="" className="cover-img"/>
            </div>
        </div>    
    );
};

export default PortfolioItem;