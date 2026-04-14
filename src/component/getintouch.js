import React from 'react'
import './getintouch.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';
import { faPhone } from '@fortawesome/free-solid-svg-icons';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';


const Getintouch = () => {
    return (
        <div id='getintouch'>
            <div className='contaienr get'>
                <div className='row'>
                    <h4>Get in Touch</h4>
                    <h5>Ready to start your next project? Let's discuss how we can bring your vision to life.</h5>
                </div>

                <div className='get2'>
                    <div className='col-4'>
                        <div className='itext'>
                            <div>
                                <FontAwesomeIcon icon={faEnvelope} className='icon' />
                            </div>
                            <div className='icn2'>
                                <h6>Email</h6>
                                <p className='m'>{process.env.REACT_APP_USER_EMAIL || 'email@example.com'}</p>

                            </div>
                        </div>

                        <div className='itext'>
                            <div>
                                <FontAwesomeIcon icon={faPhone} className='icon' />
                            </div>
                            <div className='icn2'>
                                <h6>Phone</h6>
                                <p>{process.env.REACT_APP_USER_PHONE || '+00 00000 00000'}</p>
                            </div>
                        </div>

                        <div className='itext'>
                            <div>
                                <FontAwesomeIcon icon={faLocationDot} className='icon' />
                            </div>
                            <div className='icn2'>
                                <h6>Location</h6>
                                <p>Gujarat, India</p>

                            </div>
                        </div>
                    </div>


                    <div className='col-8'>
                        <form
                            name="contact"
                            method="POST"
                            data-netlify="true"
                            netlify-honeypot="bot-field"
                        >
                            <input type="hidden" name="form-name" value="contact" />
                            <p hidden>
                                <label>Don’t fill this out: <input name="bot-field" /></label>
                            </p>

                            <div className='row'>
                                <div className='inpt'>
                                    <div className='inpt-gr'>
                                        <label>Name*</label>
                                        <input type='text' name="name" style={{ marginTop: '12px' }} />
                                    </div>
                                    <div className='inpt-gr'>
                                        <label>Email*</label>
                                        <input type='email' name="email" style={{ marginTop: '12px' }} />
                                    </div>

                                </div>


                                <label>Subject*</label>
                                <input type='text' name="subject" />
                                <label>Message*</label>
                                <textarea rows='6' name="message" />
                                <button>Send a Message</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Getintouch
