import React from 'react'
import { Link } from 'react-router'

function Sidebar() {
    return (
        <div className="sidebar">
            <h2>Mini Projects</h2>
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/props">Props</Link></li>
                <li><Link to="/state">State</Link></li>
                <li><Link to="/event-handling">Event Handling</Link></li>
                <li><Link to="/conditional-rendering">Conditional Rendering</Link></li>
                <li><Link to="/todo">List & Keys</Link></li>
            </ul>
        </div>
    )
}

export default Sidebar;
