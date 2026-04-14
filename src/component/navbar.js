import React, { useState } from 'react';
import './navbar.css';


const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div>
      <div className='container navbar bg-gradient-to-r from-gray-900 to-gray-800 text-white'>
        <div className='row'>
          <div className='col-4'>
            <h4>Portfolio</h4>
          </div>
          <div className='hamburger' onClick={() => setMenuOpen(!menuOpen)}>
            ☰
          </div>
          <div className={`col-8 menu ${menuOpen ? 'open' : ''}`}>
            <ul>
              <li onClick={() => setMenuOpen(false)}><a href="#home">Home</a></li>
              <li onClick={() => setMenuOpen(false)}><a href="#project">Projects</a></li>
              <li onClick={() => setMenuOpen(false)}><a href="#skill">Skills</a></li>
              <li onClick={() => setMenuOpen(false)}><a href="#aboutme">About</a></li>
              <li onClick={() => setMenuOpen(false)}><a href="#getintouch">Contact</a></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar;
