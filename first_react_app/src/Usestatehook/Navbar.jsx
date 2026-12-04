import React from 'react';
import '../css/Nav.css';

function Navbar() {
    return (
        <nav className="navbar">

            <h2 className="logo">MyWebsite</h2>

            <ul className="nav-links">
                <li>Home</li>
                <li>About</li>
                <li>Services</li>
                <li>Contact</li>
            </ul>

        </nav>
    );
}

export default Navbar;