import React from 'react';

const FooterServiceItem = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        // You can hook this up to your mail service
    };

    return (
        <>
            <div className="footer-item">
                <h6 className="footer-item__title">Send us a message</h6>
                <form className="footer-form" onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <input type="text" className="form-control" placeholder="Your name" required />
                    </div>
                    <div className="mb-3">
                        <input type="email" className="form-control" placeholder="Your email" required />
                    </div>
                    <div className="mb-3">
                        <textarea className="form-control" rows="3" placeholder="Your message" required></textarea>
                    </div>
                    <button type="submit" className="btn-main w-100 text-white">Send Message</button>
                </form>
            </div>   
        </>
    );
};

export default FooterServiceItem;