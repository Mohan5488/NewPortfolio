import React from 'react'
import NavBar from '../components/NavBar/NavBar'
import ModelViewer from '../ModelViewer'
import '../pages/Home.css'
import {Typewriter} from "react-simple-typewriter"
const Home = () => {
  return (
    <div>
        <NavBar/>
        <div className='home' style={{backgroundColor:"#090917", width:"100%", height:"100vh", position:"relative"}}>
            <div className='left'>
                <h1>Hi, I am</h1>
                <h2>Krishna Mohan</h2>
                <h3 style={{ fontSize: '32px', color: '#854CE6', marginBottom: '15px', fontWeight:"600" }}>
                    <span style={{color:"white"}}>I am a </span>
                    <Typewriter 
                    words={['React Developer', 'Backend Engineer','Problem Solver','AI Enthusiast']}
                    loop={true}
                    cursor
                    cursorStyle='|'
                    typeSpeed={70}
                    deleteSpeed={50}
                    delaySpeed={1500}
                    />
                </h3>
                <p style={{color:"#b1b2b3"}}>I focus on building feasible products that are both smart and scalable, designed to be genuinely helpful in solving real-world problems. With a strong technical foundation and hands-on experience in AI, ML, and full-stack development, I aim to bridge innovation with practicality.</p>
                <a href="/AIML_Krishna_Resume.pdf" target="_blank" rel="noopener noreferrer">
                    <button className='resume-btn'>Check Resume</button>
                </a>
            </div>
            <div className='right'>
                <div className='home-3d'>
                    <ModelViewer/>
                </div>
            </div>
        </div>
    </div>
  )
}
export default Home