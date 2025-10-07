import React from 'react';
import "../css/SlideBar.css";
import { Link } from 'react-router-dom';
import iconFace from "../assets/image/CMT_icon_Facebook.png";
import iconIg from "../assets/image/CMT_icon_IG.png";
import iconPin from "../assets/image/CMT_icon_Pinterest.png"

function SlideBar() {
    return (
        <div>
            <div className='banner-link' style={{ top: "187px", height: "389.7px" }}>
                <div className="shortcut-link">
                    <div className="each-link">
                        <Link className='link' to="https://www.messenger.com/t/TheCarpetMaker">
                            <p class="name">Facebook</p>
                            <i className='icon icon-messenger'>
                                <img src={iconFace} alt="" />
                            </i>
                        </Link>
                    </div>
                    <div className="each-link">
                        <Link className='link' to="/Blog/NewsEvents">
                            <p class="name">Blog</p>
                            <i className='icon icon-messenger'>
                                <img src={iconIg} alt="" />
                            </i>
                        </Link>
                    </div>
                    <div className="each-link">
                        <Link className='link' to="/Events">
                            <p class="name">Events</p>
                            <i className='icon icon-messenger'>
                                <img src={iconPin} alt="" />
                            </i>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SlideBar