import React from 'react';

const ProductItem = ({ product }) => {
    const { thumb, rating, price, title, btnText } = product;

    return (
        <div className="product-card">
            <div className="product-card__thumb">
                <img src={thumb} alt="" className="cover-img"/>
            </div>
            <div className="product-card__content">
                <p className="product-card__rating d-flex align-items-center gap-2 mb-2">
                    <span className="text-warning"><i className="fas fa-star"></i></span>
                    <span className="fw-semibold">{rating}</span>
                </p>
                <h6 className="product-card__price mb-2">{price}</h6>
                <h5 className="product-card__title mb-4">{title}</h5>
                <button className="btn-main">{btnText || 'Buy Now'}</button>
            </div>
        </div>
    );
};

export default ProductItem;


