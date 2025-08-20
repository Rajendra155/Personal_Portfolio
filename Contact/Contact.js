import React from 'react';
import './Contact.css';
import Email from '../../Assets/email.png';
import Linkedin from '../../Assets/linkedin-contact.png';

const Contact = () =>{
    return(
        <>
        <p className='section_contact_p1'>Get in Touch</p>
        <h2 className='contact-title'>Contact me</h2>
        <div className='contact-info-upper-container'>
            <div className='contat-info-container'>
                <img src={Email} alt="linkedin-icon" className='contact-icon' />
                <p>
                 <a href="rajendrababu.g@jobsmails.com"  rel="noopener noreferrer">rajendrababu.g@jobsmails.com</a>
                 </p>
            </div>
             <div className='contat-info-container'>
                <img src={Linkedin} alt="linkedin-icon" className='contact-icon linkedin' />
                <p>
                 <a href="https://www.linkedin.com/in/rajendra-babu-g-0a3460372/">Linkedin</a>
                 </p>
            </div>
        </div>
        </>
    )
}

export default Contact;