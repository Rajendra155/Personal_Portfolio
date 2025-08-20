import React from 'react';
import AboutPic from '../../Assets/about-pic.jpeg';
import Experience from '../../Assets/experience.png';
import Education from '../../Assets/education.png';
import './About.css'

const data = [
    {
        icon: Experience,
        title:'Experience',
        desc1:"4+ Years",
        desc2:"Marketing Automation specialist | Email developer "
        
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
                      <p className="about-p-color">Creative and detail-oriented Email Developer with 4+ years of experience in designing and coding responsive email templates, executing dynamic campaigns, and integrating automation tools to boost user engagement. Proven success in working with leading platforms like Adobe Marketo, Salesforce Marketing Cloud, and Knak to create scalable solutions. Skilled in A/B testing, deliverability optimization, and cross-platform QA testing to ensure performance and consistency. Adept at collaborating with marketing and product teams to align design with campaign goals, resulting in higher ROI and improved customer retention. Strong foundation in web development technologies, analytics, and marketing automation strategy.</p> 
                    </div>
                </div>
            </div>
        </div>
    )
}

export default About;