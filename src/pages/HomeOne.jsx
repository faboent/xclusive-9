import React from 'react';
import TopHeader from '../common/TopHeader';
import Header from './../common/Header';
import Banner from '../components/Banner';
import About from '../components/About';
import ContentHub from '../components/ContentHub';
import ServicesOffered from '../components/ServicesOffered';
import Products from '../components/Products';
import Property from '../components/Property';
import PropertyType from '../components/PropertyType';
import VideoPopup from '../components/VideoPopup';
import Counter from './../components/Counter';
import Portfolio from '../components/Portfolio';
import Testimonial from './../components/Testimonial';
import Blog from './../components/Blog';
import FooterTwo from './../common/FooterTwo';
import Message from './../components/Message';
import MobileMenu from '../common/MobileMenu';
import OffCanvas from '../common/OffCanvas';
import PageTitle from '../common/PageTitle';
import SimpleTestimonials from '../components/SimpleTestimonials';

const HomeOne = () => {
    return (
        <>
         <PageTitle title="CityScape - Home Page" />
            <OffCanvas/>
            <MobileMenu/>
            
            <main className="body-bg">

                {/* Top header */}
                {/* <TopHeader/> */}

                {/* Header */}
                {/* <Header 
                    headerClass="" 
                    logoBlack={true}
                    logoWhite={false}
                    headerMenusClass=""
                    btnClass="btn btn-outline-light d-lg-block d-none"
                    btnLink="/property"
                    btnText="Sell Property"
                    spanClass="icon-right text-gradient" 
                    showHeaderBtn={true}
                    showOffCanvasBtn={true}
                    offCanvasBtnClass=""
                    showContactNumber={false}
                /> */}

                {/* Banner */}
                {/* <Banner/> */}
                
                {/* About */}
                <About/>
              

                <Portfolio/>

                {/* Property */}
                <Property/>

                <ContentHub/>

                   {/* Services Offered */}
                   <ServicesOffered/>

                

                  
                <SimpleTestimonials />

                   {/* Products */}
                   <Products/>




                {/* FooterTwo */}
                <FooterTwo/>
                
            </main>
        </>
    );
};

export default HomeOne;