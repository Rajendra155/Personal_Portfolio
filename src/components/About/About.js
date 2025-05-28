import React from 'react';
import AboutPic from '../../Assets/about-pic.jpeg';
import Experience from '../../Assets/experience.png';
import Education from '../../Assets/education.png';
import './About.css'

const data = [
    {
        icon: Experience,
        title:'Experience',
        desc1:"3+ Years",
        desc2:"Front end developer | Email developer "
        
    },
    {
        icon: Education,
        title:'Education',
        desc1:"Masters Degree",
        desc2:"from Bowling Green State University"
    }
]
const About = () =>{
    return(
        <div>
           <p className='section_text_p1'>Get To Know More</p>
           <h1 className='title-about'>About Me</h1>

            <div className='about-container'>
                <div className='about-pic-container'>
                    <img src={AboutPic} alt="about-image" className='about-img'/>
                </div>

                <div className='about-details-container'>
                    <div className='about_container'>
                        {data.map( (item,index) => (
                            <div key={index} className='details-container'>
                             <img src={item.icon} alt="icons" className="about-icon" />
                             <h3>{item.title}</h3>
                             <p className="about-p-color">{item.desc1}</p>
                             <p className="about-p-color">{item.desc2}</p>
                            </div>
                        ))}

                    
                    </div>
                  <div className='text-container'>
                      <p className="about-p-color">Versatile Frontend and Email Developer with 3+ years of experience building responsive web interfaces
                        and dynamic, high-performing email templates using HTML, CSS, and JavaScript across platforms like 
                        Marketo and Salesforce. Skilled in creating scalable, accessible, and brand-aligned designs with 
                        strong cross-client compatibility. Known for resolving rendering issues, developing reusable modules, 
                        and optimizing workflows through modular design and automation.</p> 
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About;