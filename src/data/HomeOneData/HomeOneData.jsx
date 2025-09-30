import React from 'react'; 

// Banner One
import BannerImg from '../../../public/assets/images/thumbs/banner-img.png'; 
export const bannerContent = {
    subtitle: 'FinTech Fusion',
    title: 'Invest today in You ',
    gradientTitle: 'Dream Home',
    desc: 'Unlock the Power of Real Estate Making Your Real Estate Dreams a Reality Real Estate here Unlock the Power of Real Estate',
    thumb: BannerImg
}

// Filter Tabs
export const filterTabs = [
    {
        id: 1,
        text: 'Rent'
    },
    {
        id: 2,
        text: 'Buy'
    },
    {
        id: 3,
        text: 'Sell'
    },
]
  

// About One Content
export const aboutStatistics = {
    icon: <i className="fas fa-users text-gradient"></i>,
    number: '4000+',
    text: 'Satisfied Clients'
}
import aboutContentThumb from '../../../public/assets/images/thumbs/about-img.png'; 
import aboutContentIcon from '../../../public/assets/images/icons/about-icon.svg'; 
export const aboutContent = {
    thumb: aboutContentThumb,
    icon: aboutContentIcon,
    title: 'Your Dream Home Awaits',
    desc: 'Real Estate is a vast industry that deals with the buying, selling, and renting of properties. It inv transactions related to residential, commercial, and industrial properties'
}


// Property Data 
import propertyThumb1 from '../../../public/assets/images/thumbs/property-1.png'; 
import propertyThumb2 from '../../../public/assets/images/thumbs/property-2.png'; 
import propertyThumb3 from '../../../public/assets/images/thumbs/property-3.png'; 
import propertyThumb4 from '../../../public/assets/images/thumbs/property-4.png'; 
import propertyThumb5 from '../../../public/assets/images/thumbs/property-5.png'; 
import propertyThumb6 from '../../../public/assets/images/thumbs/property-6.png'; 
import propertyThumb7 from '../../../public/assets/images/thumbs/property-7.png'; 
import propertyThumb8 from '../../../public/assets/images/thumbs/property-8.png'; 
import propertyThumb9 from '../../../public/assets/images/thumbs/property-9.png'; 
import propertyThumb10 from '../../../public/assets/images/thumbs/property-10.png'; 
import propertyThumb11 from '../../../public/assets/images/thumbs/property-11.png'; 
import propertyThumb12 from '../../../public/assets/images/thumbs/property-12.png'; 
export const properties = [
    {
        id: 1,
        thumb: propertyThumb1,
        price: '$300.00',
        day: '/per day',
        // Updated to match screenshot-style info
        title: 'Ashraf & Sultana',
        city: 'Kano',
        country: 'Nigeria',
        category: 'Weddings',
        categoryIcon: <i className="fas fa-camera"></i>,
        eventDate: '8/8/2024',
        eventTime: '4:00:00 PM',
        desc: '', // shows "No description available"
        tag: 'invitation',
        locationIcon: <i className="fas fa-map-marker-alt"></i>,
        location: 'Kano, Nigeria',
        amenities: [
            {
                icon: <i className="fas fa-bed"></i>,
                text: '2 Beds',
            },
            {
                icon: <i className="fas fa-bath"></i>,
                text: ' 1 Baths ',
            }
        ],
        btnText: 'Buy Now',
        dataSort: 'Newest',
        dataStatuses: 'Sell',
        dataTypes: 'Houses',
        dataLocations: "Bangladesh",
    },
    {
        id: 2,
        thumb: propertyThumb2,
        price: '$450.00',
        day: '/per day',
        title: 'Ashraf & Sultana',
        // Added event-style fields
        category: 'Weddings',
        categoryIcon: <i className="fas fa-camera"></i>,
        city: 'Kano',
        country: 'Nigeria',
        eventDate: '8/8/2024',
        eventTime: '4:00:00 PM',
        tag: 'invitation',
        desc: '',
        locationIcon: <i className="fas fa-map-marker-alt"></i>,
        location: 'Kano, Nigeria',
        amenities: [
            {
                icon: <i className="fas fa-bed"></i>,
                text: '4 Beds',
            },
            {
                icon: <i className="fas fa-bath"></i>,
                text: ' 2 Baths ',
            }
        ],
        btnText: 'Buy Now',
        dataSort: 'Best Seller',
        dataStatuses: 'Buy',
        dataTypes: 'Apartments',
        dataLocations: "Japan",
    },
    {
        id: 3,
        thumb: propertyThumb3,
        price: '$500.00',
        day: '/per day',
        title: 'Ashraf & Sultana',
        category: 'Weddings',
        categoryIcon: <i className="fas fa-camera"></i>,
        city: 'Kano',
        country: 'Nigeria',
        eventDate: '8/8/2024',
        eventTime: '4:00:00 PM',
        tag: 'invitation',
        desc: '',
        locationIcon: <i className="fas fa-map-marker-alt"></i>,
        location: 'Kano, Nigeria',
        amenities: [
            {
                icon: <i className="fas fa-bed"></i>,
                text: '4 Beds',
            },
            {
                icon: <i className="fas fa-bath"></i>,
                text: ' 3 Baths ',
            }
        ],
        btnText: 'Buy Now',
        dataSort: 'Best Match',
        dataStatuses: 'Rent',
        dataTypes: 'Office',
        dataLocations: "Korea",
    },
    {
        id: 4,
        thumb: propertyThumb4,
        price: '$600.00',
        day: '/per day',
        title: 'Ashraf & Sultana',
        category: 'Weddings',
        categoryIcon: <i className="fas fa-camera"></i>,
        city: 'Kano',
        country: 'Nigeria',
        eventDate: '8/8/2024',
        eventTime: '4:00:00 PM',
        tag: 'invitation',
        desc: '',
        locationIcon: <i className="fas fa-map-marker-alt"></i>,
        location: 'Kano, Nigeria',
        amenities: [
            {
                icon: <i className="fas fa-bed"></i>,
                text: '5 Beds',
            },
            {
                icon: <i className="fas fa-bath"></i>,
                text: ' 4 Baths ',
            }
        ],
        btnText: 'Buy Now',
        dataSort: 'Low Price',
        dataStatuses: 'Sell',
        dataTypes: 'Villa',
        dataLocations: "Singapore",
    },
    {
        id: 5,
        thumb: propertyThumb5,
        price: '$650.00',
        day: '/per day',
        title: 'Ashraf & Sultana',
        category: 'Weddings',
        categoryIcon: <i className="fas fa-camera"></i>,
        city: 'Kano',
        country: 'Nigeria',
        eventDate: '8/8/2024',
        eventTime: '4:00:00 PM',
        tag: 'invitation',
        desc: '',
        locationIcon: <i className="fas fa-map-marker-alt"></i>,
        location: 'Kano, Nigeria',
        amenities: [
            {
                icon: <i className="fas fa-bed"></i>,
                text: '6 Beds',
            },
            {
                icon: <i className="fas fa-bath"></i>,
                text: ' 4 Baths ',
            }
        ],
        btnText: 'Buy Now',
        dataSort: 'High Price',
        dataStatuses: 'Buy',
        dataTypes: 'Houses',
        dataLocations: "Germany",
    },
    {
        id: 6,
        thumb: propertyThumb6,
        price: '$700.00',
        day: '/per day',
        title: 'Ashraf & Sultana',
        category: 'Weddings',
        categoryIcon: <i className="fas fa-camera"></i>,
        city: 'Kano',
        country: 'Nigeria',
        eventDate: '8/8/2024',
        eventTime: '4:00:00 PM',
        tag: 'invitation',
        desc: '',
        locationIcon: <i className="fas fa-map-marker-alt"></i>,
        location: 'Kano, Nigeria',
        amenities: [
            {
                icon: <i className="fas fa-bed"></i>,
                text: '7 Beds',
            },
            {
                icon: <i className="fas fa-bath"></i>,
                text: ' 3 Baths ',
            }
        ],
        btnText: 'Buy Now',
        dataSort: 'Medium Price',
        dataStatuses: 'Rent',
        dataTypes: 'Apartments',
        dataLocations: "Thailand",
    },
    {
        id: 7,
        thumb: propertyThumb7,
        price: '$350.00',
        day: '/per day',
        title: 'Ashraf & Sultana',
        category: 'Weddings',
        categoryIcon: <i className="fas fa-camera"></i>,
        city: 'Kano',
        country: 'Nigeria',
        eventDate: '8/8/2024',
        eventTime: '4:00:00 PM',
        tag: 'invitation',
        desc: '',
        locationIcon: <i className="fas fa-map-marker-alt"></i>,
        location: 'Kano, Nigeria',
        amenities: [
            {
                icon: <i className="fas fa-bed"></i>,
                text: '7 Beds',
            },
            {
                icon: <i className="fas fa-bath"></i>,
                text: ' 3 Baths ',
            }
        ],
        btnText: 'Buy Now',
        dataSort: 'Best Seller',
        dataStatuses: 'Sell',
        dataTypes: 'Office',
        dataLocations: "Bangladesh",
    },
    {
        id: 8,
        thumb: propertyThumb8,
        price: '$530.00',
        day: '/per day',
        title: 'Ashraf & Sultana',
        category: 'Weddings',
        categoryIcon: <i className="fas fa-camera"></i>,
        city: 'Kano',
        country: 'Nigeria',
        eventDate: '8/8/2024',
        eventTime: '4:00:00 PM',
        tag: 'invitation',
        desc: '',
        locationIcon: <i className="fas fa-map-marker-alt"></i>,
        location: 'Kano, Nigeria',
        amenities: [
            {
                icon: <i className="fas fa-bed"></i>,
                text: '7 Beds',
            },
            {
                icon: <i className="fas fa-bath"></i>,
                text: ' 3 Baths ',
            }
        ],
        btnText: 'Buy Now',
        dataSort: 'Best Match',
        dataStatuses: 'Buy',
        dataTypes: 'Villa',
        dataLocations: "Japan",
    },
    {
        id: 9,
        thumb: propertyThumb9,
        price: '$560.00',
        day: '/per day',
        title: 'Ashraf & Sultana',
        category: 'Weddings',
        categoryIcon: <i className="fas fa-camera"></i>,
        city: 'Kano',
        country: 'Nigeria',
        eventDate: '8/8/2024',
        eventTime: '4:00:00 PM',
        tag: 'invitation',
        desc: '',
        locationIcon: <i className="fas fa-map-marker-alt"></i>,
        location: 'Kano, Nigeria',
        amenities: [
            {
                icon: <i className="fas fa-bed"></i>,
                text: '7 Beds',
            },
            {
                icon: <i className="fas fa-bath"></i>,
                text: ' 3 Baths ',
            }
        ],
        btnText: 'Buy Now',
        dataSort: 'Low Price',
        dataStatuses: 'Rent',
        dataTypes: 'Houses',
        dataLocations: "Korea",
    },
    {
        id: 10,
        thumb: propertyThumb10,
        price: '$680.00',
        day: '/per day',
        title: 'Ashraf & Sultana',
        category: 'Weddings',
        categoryIcon: <i className="fas fa-camera"></i>,
        city: 'Kano',
        country: 'Nigeria',
        eventDate: '8/8/2024',
        eventTime: '4:00:00 PM',
        tag: 'invitation',
        desc: '',
        locationIcon: <i className="fas fa-map-marker-alt"></i>,
        location: 'Kano, Nigeria',
        amenities: [
            {
                icon: <i className="fas fa-bed"></i>,
                text: '7 Beds',
            },
            {
                icon: <i className="fas fa-bath"></i>,
                text: ' 3 Baths ',
            }
        ],
        btnText: 'Buy Now',
        dataSort: 'High Price',
        dataStatuses: 'Sell',
        dataTypes: 'Apartments',
        dataLocations: "Singapore",
    },
    {
        id: 11,
        thumb: propertyThumb11,
        price: '$580.00',
        day: '/per day',
        title: 'Ashraf & Sultana',
        category: 'Weddings',
        categoryIcon: <i className="fas fa-camera"></i>,
        city: 'Kano',
        country: 'Nigeria',
        eventDate: '8/8/2024',
        eventTime: '4:00:00 PM',
        tag: 'invitation',
        desc: '',
        locationIcon: <i className="fas fa-map-marker-alt"></i>,
        location: 'Kano, Nigeria',
        amenities: [
            {
                icon: <i className="fas fa-bed"></i>,
                text: '7 Beds',
            },
            {
                icon: <i className="fas fa-bath"></i>,
                text: ' 3 Baths ',
            }
        ],
        btnText: 'Buy Now',
        dataSort: 'Newest',
        dataStatuses: 'Buy',
        dataTypes: 'Office',
        dataLocations: "Germany",
    },
    {
        id: 12,
        thumb: propertyThumb12,
        price: '$563.00',
        day: '/per day',
        title: 'Ashraf & Sultana',
        category: 'Weddings',
        categoryIcon: <i className="fas fa-camera"></i>,
        city: 'Kano',
        country: 'Nigeria',
        eventDate: '8/8/2024',
        eventTime: '4:00:00 PM',
        tag: 'invitation',
        desc: '',
        locationIcon: <i className="fas fa-map-marker-alt"></i>,
        location: 'Kano, Nigeria',
        amenities: [
            {
                icon: <i className="fas fa-bed"></i>,
                text: '7 Beds',
            },
            {
                icon: <i className="fas fa-bath"></i>,
                text: ' 3 Baths ',
            }
        ],
        btnText: 'Buy Now',
        dataSort: 'Best Seller',    
        dataStatuses: 'Rent',
        dataTypes: 'Villa',
        dataLocations: "Thailand",
    },
]


// Property Type Data
import propertyTypeIcon1 from '../../../public/assets/images/icons/property-type-icon1.svg';
import propertyTypeIcon2 from '../../../public/assets/images/icons/property-type-icon2.svg';
import propertyTypeIcon3 from '../../../public/assets/images/icons/property-type-icon3.svg';
export const propertyTypes = [ 
    {
        icon: propertyTypeIcon1,
        title: 'Seamless Solutions Your Success ',
        desc: 'Customer satisfaction is crucial for amohlodi business as it leads to customer loyalty loves positive word'
    },
    {
        icon: propertyTypeIcon2,
        title: 'Proactive Realty Services ',
        desc: 'Customer satisfaction is crucial for amohlodi business as it leads to customer loyalty loves positive word'
    },
    {
        icon: propertyTypeIcon3,
        title: 'Supreme Home Finders',
        desc: 'Customer satisfaction is crucial for amohlodi business as it leads to customer loyalty loves positive word'
    },
]


// CountUp Data
export const counts = [ 
    {
        number: '200',
        text: 'HAPPY PATIENTS'
    },
    {
        number: '20',
        text: 'SAVED HEARTS '
    },
    {
        number: '10k',
        text: 'EXPERT DOCTORS'
    },
    {
        number: '900',
        text: 'SERENITY WORK '
    },
]


// portfolio  Data
import portfolioThumb1 from '../../../public/assets/images/thumbs/portfolio1.png'; 
import portfolioThumb2 from '../../../public/assets/images/thumbs/portfolio2.png'; 
import portfolioThumb3 from '../../../public/assets/images/thumbs/portfolio3.png'; 
import portfolioThumb4 from '../../../public/assets/images/thumbs/portfolio4.png'; 
export const portfolios = [
    {
        thumb: portfolioThumb1,
        title: 'Outsourcing business',
        desc: 'Real Estate is a vast industry that deals with the buying, selling, and renting of properties',
        btnIcon: <i className="fas fa-arrow-right"></i>
    },
    {
        thumb: portfolioThumb2,
        title: 'Outsourcing business',
        desc: 'Real Estate is a vast industry that deals with the buying, selling, and renting of properties',
        btnIcon: <i className="fas fa-arrow-right"></i>
    },
    {
        thumb: portfolioThumb3,
        title: 'Outsourcing business',
        desc: 'Real Estate is a vast industry that deals with the buying, selling, and renting of properties',
        btnIcon: <i className="fas fa-arrow-right"></i>
    },
    {
        thumb: portfolioThumb4,
        title: 'Outsourcing business',
        desc: 'Real Estate is a vast industry that deals with the buying, selling, and renting of properties',
        btnIcon: <i className="fas fa-arrow-right"></i>
    },
]


// Services Offered Data
export const servicesOffered = [
    {
        id: 1,
        thumb: propertyThumb1,
        price: '₦150',
        unit: '/SESSION',
        title: 'Photography',
        desc: 'Professional photography services for personal branding and business needs.',
        linkText: 'Learn More',
        link: '/services/photography'
    },
    {
        id: 2,
        thumb: propertyThumb2,
        price: '₦200',
        unit: '/SESSION',
        title: 'Videography',
        desc: 'Cinematic video production tailored to elevate your brand storytelling.',
        linkText: 'Learn More',
        link: '/services/videography'
    },
    {
        id: 3,
        thumb: propertyThumb3,
        price: '₦120',
        unit: '/SESSION',
        title: 'Graphic Design',
        desc: 'On-brand designs for campaigns, social posts, and product launches.',
        linkText: 'Learn More',
        link: '/services/design'
    }
]


// Products Data (for simple product cards)
export const products = [
    {
        id: 1,
        thumb: propertyThumb4,
        rating: 4.5,
        price: '₦49,000',
        title: 'Sneakers',
        btnText: 'Buy Now',
        link: '/products/sneakers'
    },
    {
        id: 2,
        thumb: propertyThumb5,
        rating: 4.2,
        price: '₦22,000',
        title: 'Backpack',
        btnText: 'Buy Now',
        link: '/products/backpack'
    },
    {
        id: 3,
        thumb: propertyThumb6,
        rating: 4.8,
        price: '₦15,500',
        title: 'Headphones',
        btnText: 'Buy Now',
        link: '/products/headphones'
    }
]

// Testimonial Data
import quoteIcon from '../../../public/assets/images/icons/quote.svg';
export const testimonials = [
    {
        name: 'Sakib Fahad',
        designation: 'Content Creator',
        desc: 'Their product exceeded his my routi  expectations. The the quality and attention to detail a the a moutstanding and it has become an essential most a education the a man who can do tant clearly', 
        quote: quoteIcon
    },
    {
        name: 'John Doe',
        designation: 'Frontend Developer',
        desc: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio, autem! Consectetur illo tempora sed repudiandae eaque velit expedita, ipsa earum explicabo libero, voluptatibus aliquid odio', 
        quote: quoteIcon
    },
]

// Blog Data
import blogThumb1 from '../../../public/assets/images/thumbs/blog1.png'; 
import blogThumb2 from '../../../public/assets/images/thumbs/blog2.png'; 
import blogThumb3 from '../../../public/assets/images/thumbs/blog3.png'; 
import blogThumb4 from '../../../public/assets/images/thumbs/property-4.png'; 
import blogThumb5 from '../../../public/assets/images/thumbs/property-5.png'; 
import blogThumb6 from '../../../public/assets/images/thumbs/property-6.png'; 

export const blogs = [
    {
        id: 1,
        thumb: blogThumb1,
        admin: 'Stanio Lainto',
        meta: [
            {
                icon: <i className="fas fa-user"></i>,
                text: ' By admin'
            },
            {
                icon: <i className="fas fa-comments"></i>,
                text: 'Comments (30)'
            },
        ],
        title: 'Discover Endless Possibilities in Real Estate Live Your Best Life',
        desc: 'Real estate is a lucrative industry that involves the buying, selling, and renting of properties. It encompasses residential, commercial, and industrial properties. Real estate agents play a crucial role in facilitating transactions and helping.',
        linkText: 'Read More',
    },
    {
        id: 2,
        thumb: blogThumb2,
        date: '28 Mar',
        admin: 'John Doe',
        meta: [
            {
                icon: <i className="fas fa-user"></i>,
                text: ' By admin'
            },
            {
                icon: <i className="fas fa-comments"></i>,
                text: 'Comments (50)'
            },
        ],
        title: 'Turn Your Real Estate Dreams Into Reality Embrace the Real Estate',
        desc: 'Real estate is a lucrative industry that involves the buying, selling, and renting of properties. It encompasses residential, commercial, and industrial properties. Real estate agents play a crucial role in facilitating transactions and helping.',
        linkText: 'Read More',
    },
    {
        id: 3,
        thumb: blogThumb3,
        admin: 'Rakibul Islam',
        meta: [
            {
                icon: <i className="fas fa-user"></i>,
                text: ' By admin'
            },
            {
                icon: <i className="fas fa-comments"></i>,
                text: 'Comments (10)'
            },
        ],
        title: 'Your Journey to Home Ownership Starts Here: The Satisfaction',
        desc: 'Real estate is a lucrative industry that involves the buying, selling, and renting of properties. It encompasses residential, commercial, and industrial properties. Real estate agents play a crucial role in facilitating transactions and helping.',
        linkText: 'Read More',
    },
    {
        id: 4,
        thumb: blogThumb4,
        admin: 'Alex',
        meta: [
            {
                icon: <i className="fas fa-user"></i>,
                text: ' By admin'
            },
            {
                icon: <i className="fas fa-comments"></i>,
                text: 'Comments (10)'
            },
        ],
        title: 'Experience the Best in Real Estate Services',
        desc: 'Real estate is a lucrative industry that involves the buying, selling, and renting of properties. It encompasses residential, commercial, and industrial properties. Real estate agents play a crucial role in facilitating transactions and helping.',
        linkText: 'Read More',
    },
    {
        id: 5,
        thumb: blogThumb5,
        admin: 'Jenon Doe',
        meta: [
            {
                icon: <i className="fas fa-user"></i>,
                text: ' By admin'
            },
            {
                icon: <i className="fas fa-comments"></i>,
                text: 'Comments (10)'
            },
        ],
        title: 'Let Us Find the Perfect Property for You: Elite Realty Services',
        desc: 'Real estate is a lucrative industry that involves the buying, selling, and renting of properties. It encompasses residential, commercial, and industrial properties. Real estate agents play a crucial role in facilitating transactions and helping.',
        linkText: 'Read More',
    },
    {
        id: 6,
        thumb: blogThumb6,
        admin: 'Akramul Hoq',
        meta: [
            {
                icon: <i className="fas fa-user"></i>,
                text: ' By admin'
            },
            {
                icon: <i className="fas fa-comments"></i>,
                text: 'Comments (10)'
            },
        ],
        title: 'Investing in Real Estate Made Easy: The Door to Your New Home',
        desc: 'Real estate is a lucrative industry that involves the buying, selling, and renting of properties. It encompasses residential, commercial, and industrial properties. Real estate agents play a crucial role in facilitating transactions and helping.',
        linkText: 'Read More',
    },
]

