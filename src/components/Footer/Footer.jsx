import React from 'react'
import '../Footer/Footer.css'
const Footer = () => {
  return (
    <footer className="container">
        <div>
            <h3>B. Krishna Mohan</h3>
        </div>
        <div className="icons" style={{ marginTop: "20px", fontSize: "1.5rem" }}>
            <a href="https://www.linkedin.com/in/krishna-mohan-2a2971259/" target="_blank"><i className="fab fa-linkedin-in" style={{ marginRight: "15px"}}></i></a>
            <a href="https://github.com/Mohan5488" target="_blank"><i className="fa-brands fa-github" style={{ marginRight: "15px" }}></i></a>
            <a href="https://www.instagram.com/krishna_5488_/?hl=en" target="_blank"><i className="fa-brands fa-instagram" style={{ marginRight: "15px" }}></i></a>
            <a href="https://x.com/BudumuruMohan" target="_blank"><i className="fa-brands fa-twitter"></i></a>
            <a href="https://www.facebook.com/krishna.budumuru.5" target="_blank"><i className='fa-brands fa-facebook'></i></a>
        </div>
        <div className='copy'>
            <p>                &copy; Krishnabudumuru7@gmail.com All Rights Reserved
            </p>
        </div>
    </footer>
  )
}

export default Footer