import React from 'react';
import html from '../../Assets/html.png';
import marketo from '../../Assets/marketo.png'
import css from '../../Assets/css.png';
import litmus from '../../Assets/litmus.png';
import java from '../../Assets/java.png';
import Reactjs from '../../Assets/react.jpg';
import javascript from '../../Assets/javascript.png';
import sql from '../../Assets/sql.png';
import knak from '../../Assets/knak.png';
import node from '../../Assets/node.png';
import designicon from "../../Assets/design-new.png"
import keyboardicon from '../../Assets/keyboard.png'
import testicon from '../../Assets/test.png';
import launchicon from '../../Assets/launch.png'
import './Skills.css'


const imagedata = [
    {
         image: html,
         skill:'HTML'
    },
    {
        image:css,
        skill:'CSS'
    },
    {
        image:marketo,
        skill:'Marketo'
    },
    {
        image:litmus,
        skill:'Litmus'
    },
    {
        image:java,
        skill:'Java'
    },
    {
        image:Reactjs,
        skill:'React'
    },
    {
        image:javascript,
        skill:'Javascript'
    },
    {
        image:sql,
        skill:'SQL'
    },
    {
        image:knak,
        skill:'Knak'
    },
    {
        image:node,
        skill:'Node js'
    }
]


const processdata= [
    {
        icon:designicon,
        test1:'Design',
        test2:'Create'
    },
    {
        icon:keyboardicon,
        test1:'Develop',
        test2:'Integrate'
    },
    {
        icon:testicon,
        test1:'Test',
        test2:'Analyze'
    },
    {
        icon:launchicon,
        test1:'Launch',
        test2:'Deploy'
    }
]
const Skills = () =>{
    return(

        <>
       <div className="skills-container">
           <div className="skills-title">
            <h2 >Skillset</h2>
           </div>
           <div className="skillset-grid">
            {
                imagedata.map((item,index) => (
                    <div className='skill-item'>

                        <img src={item.image} alt={item.skill} className='skill-item img' />

                        <span>{item.skill}</span>

                     </div>   
                ))
            }
       </div>
       </div>

       <div className="process-container">
        <div className='process-title'>
            <h2>Process</h2>
        </div>
        <div className='process-grid'>
            {processdata.map((item,index) => (
                <div className='process-item'>
                <img src={item.icon} alt={item.icon} className="process-icon" />
                 <h4 className='process-step-title'>{item.test1}</h4>
                 <p className='process-step-subtitle'>{item.test2}</p>
                </div>
            ))}
        </div>
       </div>

      </>

    )
}

export default Skills;