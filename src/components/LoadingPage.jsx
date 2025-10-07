import React from 'react';
import "../css/LoadingPage.css";
import logo from "../assets/image/logomini.png";

function LoadingPage() {
    return (
        <div className='loadingPage'>
            {/* <img className='w-50' src={logo} alt="" /> */}
            <div class="gooey">
                <span class="dot"></span>
                <div class="dots">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
            </div>
        </div>
    )
}

export default LoadingPage