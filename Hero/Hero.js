import React from 'react';
import './Hero.css';
import ProfileImg from '../../Assets/profile-pic.png';
import Linkedin from '../../Assets/linkedin.png';
import Github from '../../Assets/github.png';

const Hero = () =>{
    return(
     <div class="section">
        <div class="section_pic_container">
            <img className="profile-img" src={ProfileImg} alt="profile-image" />
        </div>
        <div class="section_text">
            <div className='section_text_p1'>Hello, I'm</div>
            <h1 className="title">Rajendra Gutta</h1>
            <div className='section_text_p2'>Frontend Developer</div>

        <div className='btn-container'>
             <a href="/Rajendra_babu_Gutta_Email_Devloper_Resume.pdf" download="Rajendra_babu_Gutta_Email_Devloper_Resume.pdf">
            <button className='btn btn-color-1'>Download CV</button>
            </a>

            <a href="#contact">
            <button className='btn btn-color-2'>Contact info</button>
            </a>
        </div>

        <div className="socilas-container">
         <a href="https://www.linkedin.com/in/rajendra-babu-g-0a3460372/"><img src={Linkedin} alt="linkedin-social-icon" className="icon" /></a>
         <a href="https://github.com/Rajendra155"><img src={Github} alt="github-social-icon" className="icon" /></a>
        </div>
        </div>
     </div>
    )
}

export default Hero;