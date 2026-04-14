import React from 'react'
import './aboutme.css';
import profile from './img/profile.png';


const Aboutme = () => {
    return (
        <div id='aboutme' className='AB'>
            <div className='container about'>
                <div className='row'>
                    <h4>About Me</h4>
                    <h5>Get to know more about my background and experience.</h5>
                </div>
            </div>
            <div className='container aboutme'>
                <div className='row'>
                    <div className='image'>
                        <img src={profile} className='img' alt={process.env.REACT_APP_USER_NAME || 'Profile'} />
                    </div>
                    <div>
                        <h4>{process.env.REACT_APP_USER_NAME || 'Mrushik Patel'}</h4>
                        <p>I am a passionate Full Stack Web Developer dedicated to building high-quality coding solutions. I specialize in JavaScript technologies like React, crafting clean, responsive, and user-centric web applications.</p>
                        <p>My journey is driven by curiosity and a commitment to excellence. I have honed my skills through rigorous hands-on personal projects, effectively using modern tools to turn complex ideas into functional reality. I am constantly upskilling to stay at the forefront of web technology.</p>
                        <p>Beyond coding, I actively explore emerging UI concepts and innovative tools to ensure my work remains modern and impactful.</p>
                        <a href={`mailto:${process.env.REACT_APP_USER_EMAIL}`}><button className='btn'>Get In Touch</button></a>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Aboutme
