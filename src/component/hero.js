import React from 'react';
import './hero.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowDown } from '@fortawesome/free-solid-svg-icons';

const Hero = () => {
  return (
    <div id='home'>
      <div className='container Hero'>
        <div className='row'>
          <h4>Hi, I'm <span>{process.env.REACT_APP_USER_NAME?.split(' ')[0] || 'Mrushik'}</span>,<br />Web Developer</h4>
          <h5>I build high-performance, responsive websites and applications focused on delivering exceptional user experiences.</h5>
          <div className='bbt'>
            {/* <a href='https://github.com/'><button>View My Work</button></a> */}
            <a href={`mailto:${process.env.REACT_APP_USER_EMAIL}?subject=Project%20Inquiry%20from%20Portfolio`} className='btn'>Let's Work Together</a><br />

            {/* <FontAwesomeIcon icon={faLinkedinIn} />
            <FontAwesomeIcon icon={faXTwitter} /> */}
            <a href='#project'><FontAwesomeIcon icon={faArrowDown} className="arrow-icon" /></a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
