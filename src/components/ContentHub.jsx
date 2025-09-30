import React from 'react';

const circleStyle = {
    width: '96px',
    height: '96px',
    borderRadius: '9999px',
    border: '3px solid rgba(0,0,0,0.6)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all .2s ease',
};

const ContentHub = () => {
    return (
        <section className="padding-y-120" style={{background: '#efedf3'}}> 
            <div className="container">
                <div className="text-center">
                    <p style={{letterSpacing: '6px', color: '#7e61ff', fontWeight: 800, fontSize: '42px', marginBottom: '10px'}}>TAGLINE</p>
                    <p style={{color: '#ff9b55', fontSize: '28px', marginBottom: '28px'}}>Empowering entrepreneurs to build brands they love</p>
                    <h2 style={{fontWeight: 800, color: '#12141D', marginBottom: '28px'}}>Content Hub</h2>

                    <div className="d-flex justify-content-center gap-4">
                        <a href="https://instagram.com" target="_blank" rel="noreferrer"
                           style={circleStyle}
                           onMouseOver={(e)=>{e.currentTarget.style.transform='translateY(-2px)';}}
                           onMouseOut={(e)=>{e.currentTarget.style.transform='translateY(0)';}}
                        >
                            <i className="fab fa-instagram" style={{fontSize: '34px'}}></i>
                        </a>
                        <a href="https://youtube.com" target="_blank" rel="noreferrer"
                           style={circleStyle}
                           onMouseOver={(e)=>{e.currentTarget.style.transform='translateY(-2px)';}}
                           onMouseOut={(e)=>{e.currentTarget.style.transform='translateY(0)';}}
                        >
                            <i className="fab fa-youtube" style={{fontSize: '36px'}}></i>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ContentHub;


