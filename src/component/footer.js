import React from 'react'
import './footer.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLinkedinIn, faXTwitter } from '@fortawesome/free-brands-svg-icons';
import { faArrowUp } from '@fortawesome/free-solid-svg-icons';

const Footer = () => {
    return (
        <div id='footer'>
            <div className="footer">
                <div className="footer-top">
                    <div className="footer-name">
                        <h4>{process.env.REACT_APP_USER_NAME || 'Mrushik Patel'}</h4>
                        <h5>Web Developer</h5>
                    </div>

                    <div className="footer-icons">
                        <a href='https://www.linkedin.com/in/mrushik-mandviya-b405a0318/'><FontAwesomeIcon icon={faLinkedinIn} className='lin'/></a>
                        <a href='https://x.com/MrushikPatel'><FontAwesomeIcon icon={faXTwitter} className='lin' /></a>
                    </div>

                    <div className="footer-arrow">
                        <a href='#home'><FontAwesomeIcon icon={faArrowUp}  className='arw'/></a>
                    </div>
                </div>

                <hr />

                <div className="footer-bottom">
                    <p className='fp'>© 2025 {process.env.REACT_APP_USER_NAME || 'Mrushik Patel'}. All rights reserved.</p>
                    {/* <div className="footer-links">
                        <a href="#">Privacy Policy</a>
                        <a href="#">Terms of Service</a>
                    </div> */}
                </div>
            </div>


        </div>
    )
}

export default Footer;
