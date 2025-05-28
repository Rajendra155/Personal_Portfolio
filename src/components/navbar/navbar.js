import React from 'react';
import './navbar.css'

const Navbar = () =>{
    return(
     <div class="nav-bar">
        <div class="logo">Rajendra Gutta</div>

        <div class="nav-menu">
            <ul>
                <li><a href="#about">About</a></li>
                 <li><a href="#skills">Skills</a></li>
                <li><a href="#project">Projects</a></li>
                
                <li><a href="#experience">Experiences</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </div>
     </div>
    )
}

export default Navbar;