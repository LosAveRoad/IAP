import React from "react";
import { Link } from "react-router-dom";
import './NavBar.css'

const NavBar = () => {
    return (
        <nav className="nav-bar">   
            <h3 className="nav-element">Advanture Game</h3>
            <Link className="nav-element" to="/">Home</Link>
            <Link className="nav-element" to="/quest">Quest</Link>
        </nav>
    )
}

export default NavBar;