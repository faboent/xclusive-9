import React from "react";
import { aboutContent, aboutStatistics } from "../data/HomeOneData/HomeOneData";
import Button from "../common/Button";
import SectionHeading from "../common/SectionHeading";

import CountUp from "react-countup";

const About = () => {
  return (
    <>
      {/* ======================== About Section Start ========================== */}
      <section className="about padding-y-120">
        <div className="container container-two">
          <div className="row gy-4 align-items-center">
            <div className="col-lg-6">
              <div className="about-thumb">
                <img src={aboutContent.thumb} alt="" />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="about-content">
                <SectionHeading
                  headingClass="style-left"
                  subtitleClass=""
                  subtitle="Hi, I'm Alika Maya"
                  title="Empowering Lives Through Style & Inspiration"
                  renderDesc={false}
                  desc=""
                  renderButton={false}
                  buttonClass="btn-main"
                  buttonText="View More"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ======================== About Section End ========================== */}
    </>
  );
};

export default About;
