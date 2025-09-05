import React, { useState } from 'react';
import { Moon } from 'lucide-react';
import { Sun } from 'lucide-react';

function EventHandling() {
    const [isDark, setIsDark] = useState(true);

    const toggleTheme = () => {
        setIsDark(!isDark);
    }
    return (
        <>
            <h1 className='event-handing-heading'>Event Handling</h1>
            <div className='event-parent-div' style={{ backgroundColor: isDark ? "black" : "white" }}>
                {
                    isDark ?
                        (
                            <span title='change to light'>
                                <Sun className='icon' onClick={toggleTheme}/>
                            </span>
                        ) :
                        (
                            <span title='change to dark'>
                                <Moon className='icon dark' onClick={toggleTheme}/>
                            </span>
                        )
                }
                <div className='event-child-div'>
                    <h2 style={{ color: isDark ? "white" : "black" }} onClick={toggleTheme}>Toggle Theme App</h2>
                </div>
            </div>
        </>
    )
}

export default EventHandling;
