import React from 'react';
import './Projects.css';
import Project1 from '../../Assets/project1.png';
import Project2 from '../../Assets/project2.png';
import Project3 from '../../Assets/project3.png';
import Project4 from '../../Assets/project4.png';
import Email1 from '../../Assets/promotionalemail1.png'
import Email2 from '../../Assets/expedia.png';
import Email3 from '../../Assets/wag.jpg';
import Email4 from '../../Assets/Nike.png'

const projectdata =[
    {
        name:'BGSU Cyberpage',
        image:Project1,
        githublink: "https://github.com/Deluxecoder12/BGSU_CyberPage",
        demolink:"https://deluxecoder12.github.io/BGSU_CyberPage/#/"
    },
    {
        name:'Passkey Authentication',
        image:Project2,
        githublink:'https://github.com/Rajendra155/CS6910_MS_Project_Passkey',
        demolink:'https://passkey-frontend.onrender.com/'
    },
    {
        name:'User Interface',
        image:Project3,
        githublink:"https://github.com/Rajendra155/CS6910_MS_Final_project_old/tree/main",
        demolink:"https://tubular-biscochitos-fb1c59.netlify.app/"
    },
    {
        name:'Promotional Email',
        image:Email1,
        githublink:'https://github.com/Rajendra155/Email-development-Promotional-email',
        demolink:'https://rajendra155.github.io/Email-development-Promotional-email/'
    },
    {
        name:'Promotional Email',
        image:Email2,
        githublink:'https://github.com/Rajendra155/Email-development-Expedia-email',
        demolink:'https://rajendra155.github.io/Email-development-Expedia-email/'
    },
    {
      name:'Plusdemic',
      image:Project4,
      githublink:'https://github.com/Rajendra155/Pandemic',
      demolink:'https://magenta-banoffee-eabe69.netlify.app/'
    },
    {
        name:'Email',
        image:Email3,
        githublink:'https://github.com/Rajendra155/Email-dev_Wag',
        demolink:'https://gilded-licorice-366148.netlify.app/'
    },
    {
        name:'Transactional Email',
        image:Email4,
        githublink:'https://github.com/Rajendra155/Email_Design-4',
        demolink:'https://stunning-kitsune-4ef8bf.netlify.app/'
    }
]


const Projects = () =>{
    return(
       <div>
             <p className='project_section_p1'>Browse My Recent</p>
            <h1 className='title-project'>Projects</h1>

         <div className="experience-project-container">
    

            {projectdata.map((item,index) => (
                <div className='details-container'>
                    <div className="project-sticker">{item.name}</div>
                    <img src={item.image} alt={item.image} className="project-img" />
                    <div className='buttons-container'>
                       <button className='project-btn' onClick={() => window.open(item.githublink)}>Github</button>
                        <button className='project-btn' onClick={ () => window.open(item.demolink)}>Live Demo</button>
                    </div>
                </div>
            ))}
         </div>
       </div>
    )
}

export default Projects;