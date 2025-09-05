import React, { useState } from 'react';

function ConditionalRendering() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const userAuthentication = () => {
        setIsLoading(true); // start loading

        setTimeout(() => {
            setIsLoggedIn(!isLoggedIn); // toggle login state
            setIsLoading(false);       // stop loading
        }, 3000);
    };

    return (
        <div className="render-outer-div">
            <h1>Conditional Rendering</h1>
            <div className="render-inner-div">
                {isLoading ? (
                    <div className="spinner"></div>
                ) : isLoggedIn ? (
                    <>
                        <div>
                            <h2>Welcome to your dashboard :)</h2>
                            <button type="button" onClick={userAuthentication}>Logout</button>
                        </div>
                    </>
                ) : (
                    <>
                        <div>
                            <h2>Please login!</h2>
                            <button type="button" onClick={userAuthentication}>Login</button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}

export default ConditionalRendering;
