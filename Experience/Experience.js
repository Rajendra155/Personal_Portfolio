import React from 'react';
import { FaBriefcase, FaGraduationCap } from 'react-icons/fa';
import './Experience.css';

const experiencedata = [

     {
        title:'Email Developer',
        period:'Jun 2021 - Present',
        Company:'JPMorgan chase',
        location:'USA',
        description:'again description'

    },
    {
        title:'Student Web Developer',
        period: 'July 2024 - December 2024',
        Company:'BGSU',
        location:'Ohio',
        description:'description goes here'

    },
   
    {
        title:'Marketing Automation Specialist | Email developer',
        period:'Aug 2019 - Aug 2023',
        Company:'Magna Infotech',
        location:'India',
        description:'again description'
    }
]

const Experience = () =>{
    return(
       <div className='experience-container'>
        <h1>Experience & Education</h1>
        <div className="outer-container">
        <div className='work-container'>
            {experiencedata.map((item,index) => (
                <div className='display-card'>

                    <div className='icon-title'>
                    <FaBriefcase className='card-icon' />
                    <h3 className='e-title'>{item.title}</h3>
                    </div>

                    <div className="periodbadge">
                      {item.period}
                    </div>

                    <div className='companyinfo'>
                      <span className='company'>{item.Company}</span>
                      <span className='seperator'>•</span>
                       <span className='location'>{item.location}</span>
                    </div>
                </div>
            ))}

        </div>

        <div className='work-container'>
                <div className='display-card'>

                    <div className='icon-title'>
                    <FaGraduationCap className='card-icon' />
                    <h3 className='e-title'>Master's degree</h3>
                    </div>

                    <div className='periodbadge'>
                        May 2025
                    </div>

                    <div className='companyinfo'>
                        <span className='company'>Bowling Green State University</span>
                    </div>
                </div>
            </div>

        </div>
       </div>
    )
}

export default Experience;