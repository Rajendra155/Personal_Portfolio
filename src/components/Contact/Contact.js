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
                 <a href="mailto:chittirajendra777@gmail.com"  rel="noopener noreferrer">chittirajendra777@gmail.com</a>
                 </p>
            </div>
             <div className='contat-info-container'>
                <img src={Linkedin} alt="linkedin-icon" className='contact-icon linkedin' />
                <p>
                 <a href="https://www.linkedin.com/in/gutta-rajendra-babu-b6869418b/">Linkedin</a>
                 </p>
            </div>
        </div>
        </>
    )
}

export default Contact;