import React from 'react';
import SectionHeading from '../common/SectionHeading';
import { products } from '../data/HomeOneData/HomeOneData';
import ProductItem from './items/ProductItem';

const Products = () => {
    return (
        <section className="testimonial-simple padding-y-60">
      <div className="container container-two">
      <SectionHeading
          headingClass="section-heading style-left"
          subtitle="Products"
          subtitleClass=""
          title="Our Products"
          renderDesc={false}
          desc=""
          renderButton={false}
        />


                <div className="row gy-4">
                    {products.map((product) => (
                        <div className="col-lg-4 col-sm-6" key={product.id}>
                            <ProductItem product={product} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Products;


