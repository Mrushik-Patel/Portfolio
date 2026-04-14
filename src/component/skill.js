import React from 'react'
import './skill.css';


const Skill = () => {
    return (
        <div id='skill'>
            <div className='container skill'>
                <div className='row'>
                    <h4 className='sk'>Skills & Expertise</h4>
                    <h5 className='my'>A comprehensive technical toolkit designed to build robust and scalable software solutions.</h5>
                    <div className='front'>
                        <h4>Frontend Development</h4>
                    </div>
                    <div className='row cardd'>
                        <div className='col-3'>
                            <h4>React</h4>
                            <h5>Building dynamic, component-based user interfaces for modern web applications</h5>
                        </div>
                        <div className='col-3'>
                            <h4>HTML</h4>
                            <h5>Creating the semantic and accessible structural foundation for all web projects.</h5>
                        </div>
                        <div className='col-3'>
                            <h4>JS</h4>
                            <h5>Implementing core interactivity, logic, and dynamic behavior in the browser.</h5>
                        </div>
                        <div className='col-3'>
                            <h4>CSS</h4>
                            <h5>Styling responsive, visually polished, and user-friendly layouts.</h5>
                        </div>

                    </div>

                    <div className='front'>
                        <h4>Backend Development</h4>
                    </div>
                    <div className='row carddd'>
                        <div className='col-3'>
                            <h4>PHP</h4>
                            <h5>Scripting server-side logic and building robust back-end architectures.</h5>
                        </div>
                        <div className='col-3'>
                            <h4>MYSQL</h4>
                            <h5>Designing, querying, and managing relational databases to store and organize application data.</h5>
                        </div>
                        <div className='col-3'>
                            <h4>FIREBASE</h4>
                            <h5>Integrating backend-as-a-service features like real-time databases, authentication, and hosting.</h5>
                        </div>
                        <div className='col-3 Hidden'>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Skill;
