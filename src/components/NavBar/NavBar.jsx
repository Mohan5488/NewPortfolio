import React from 'react'
import '../NavBar/NavBar.css'

const NavBar = () => {
  return (
    <nav>
      <div className='logo'>
        <h1>Krishna Mohan</h1>
      </div>
      <div>
        <ul className='nav-links'>
          <li><a className="nav-a" href="#">Home</a></li>
          <li><a className="nav-a" href="#skills">Skills</a></li>
          <li><a className="nav-a" href="#education">Education</a></li>
          <li><a className="nav-a" href="#project">Project</a></li>
          <li><a className="nav-a" href="#contact">Contact</a></li>
        </ul>
      </div>
      <div className='buttons'>
        <button>
          <a
            style={{ color: '#854CE6', textDecoration: 'none' }}
            href="https://github.com/Mohan5488"
            target="_blank"
            rel="noopener noreferrer"
          >
            Github Profile
          </a>
        </button>
      </div>
    </nav>
  )
}

export default NavBar
