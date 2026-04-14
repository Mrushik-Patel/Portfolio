import React from 'react'
import './project.css';
import stock from './img/stock.png';
import bgmi from './img/Construction.jpg';
import port from './img/port.png';




const Project = () => {
    return (
        <div id='project'>
            <div className='container my-project'>
                <div className='row'>
                    <h4>My Projects</h4><h5>A collection of my recent work, showcasing my skills and expertise in web development.</h5>
                </div>
            </div>

            {/* Main Projects Section */}
            <div className='container project'>
                <div className='row'>
                    <div className='col-lg-4 col-md-4 col-sm-12 mb-4'>
                        <div className='card h-100'>
                            <img src={stock} className='img' alt="Stock Management System" />
                            <div className="card-body">
                                <h4>Stock Management System 📦</h4>
                                <h5>A comprehensive inventory tracking solution with real-time stock updates and transaction reporting.</h5>
                                <div className="tags">
                                    <span>PHP</span>
                                    <span>MySQL</span>
                                    <span>Bootstrap</span>
                                    <span>CSS</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='col-lg-4 col-md-4 col-sm-12 mb-4'>
                        <div className='card h-100'>
                            <img src={bgmi} className='img' alt="Construction Portal" />
                            <div className="card-body">
                                <h4>Construction Business Portal</h4>
                                <h5>A professional, responsive multi-page website designed for a construction business.</h5>
                                <div className="tags">
                                    <span>React</span>
                                    <span>HTML</span>
                                    <span>CSS</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className='col-lg-4 col-md-4 col-sm-12 mb-4'>
                        <div className='card h-100'>
                            <img src={port} className='img' alt="Portfolio" />
                            <div className="card-body">
                                <h4>Personal Portfolio</h4>
                                <h5>A responsive portfolio designed to professionally showcase skills, projects, and contact details.</h5>
                                <div className="tags">
                                    <span>HTML</span>
                                    <span>CSS</span>
                                    <span>BOOTSTRAP</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Live Demo Projects Section */}
                {/* <div className='row' style={{ marginTop: '30px' }}>
                    <div className='col-4'>
                        <div className='card'>
                            <img src={real} className='img' alt="Desi Chai Wala" />
                            <h4>Desi Chai Wala</h4>
                            <h5>A premium landing page for a local tea brand with modern aesthetics.</h5>
                            <span>HTML5</span>
                            <span>CSS3</span>
                            <span>Design</span>
                            <br />
                            <a href='/projects/chai-wala/index.html' target='_blank' style={{ textDecoration: 'none' }}>
                                <button className='btn-live' style={{ marginTop: '10px', padding: '5px 15px', borderRadius: '20px', border: '1px solid white', background: 'rgba(255,255,255,0.1)', color: 'white', cursor: 'pointer', width: '100%' }}>View Live Site</button>
                            </a>
                        </div>
                    </div>

                    <div className='col-4'>
                        <div className='card'>
                            <img src={bgmi} className='img' alt="Saraswati Tuition" />
                            <h4>Saraswati Tuition</h4>
                            <h5>Clean and trustworthy educational website for a coaching center.</h5>
                            <span>HTML5</span>
                            <span>CSS3</span>
                            <span>Professional</span>
                            <br />
                            <a href='/projects/tuition/index.html' target='_blank' style={{ textDecoration: 'none' }}>
                                <button className='btn-live' style={{ marginTop: '10px', padding: '5px 15px', borderRadius: '20px', border: '1px solid white', background: 'rgba(255,255,255,0.1)', color: 'white', cursor: 'pointer', width: '100%' }}>View Live Site</button>
                            </a>
                        </div>
                    </div>

                    <div className='col-4'>
                        <div className='card'>
                            <img src={port} className='img' alt="TaskMaster" />
                            <h4>TaskMaster App</h4>
                            <h5>A sleek React-based task management application with dark mode.</h5>
                            <span>React JS</span>
                            <span>Glassmorphism</span>
                            <span>Interactive</span>
                            <br />
                            <a href='/projects/todo/index.html' target='_blank' style={{ textDecoration: 'none' }}>
                                <button className='btn-live' style={{ marginTop: '10px', padding: '5px 15px', borderRadius: '20px', border: '1px solid white', background: 'rgba(255,255,255,0.1)', color: 'white', cursor: 'pointer', width: '100%' }}>View Live App</button>
                            </a>
                        </div>
                    </div>
                </div> */}

                <div className='view'>
                    <a href='https://github.com/Mrushik-Patel'><button>View More On GitHub</button></a>
                </div>
            </div>
        </div>
    );
};

export default Project;
