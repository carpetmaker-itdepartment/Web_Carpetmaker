import React from 'react';
import "../css/Footer.css";
import logo from "../assets/image/CMT_Logo.png";
import { Link } from 'react-router-dom';
//icon 
import facebookIcon from "../assets/image/CMT_icon_Facebook.png";
import igIcon from "../assets/image/CMT_icon_IG.png";
import pinterasIcon from "../assets/image/CMT_icon_Pinterest.png";

function Footer() {
    
    return (
        
        <footer>
            <div className="containerFooter">
                <div className="footerBrand">
                    <img src={logo} alt="" />
                </div>
                <div className="follow">
                    <h3 className='text-white'>FOLLOW US</h3>
                    <p className='text-white'>#thecarpetmaker</p>
                </div>
                
                <div className="socialFooter">
                    <div className="iconSocial">
                        <ul>
                            <li>
                                <Link to="https://facebook.com/TheCarpetMaker/" target='_blank' className='text-white'>
                                    <img src={facebookIcon} alt="" width={30} height={30} />
                                </Link>
                            </li>
                            <li>
                                <Link to="https://www.instagram.com/thecarpetmaker/?hl=en" target='_blank'>
                                    <img src={igIcon} alt="" width={30} height={30} />
                                </Link>
                            </li>
                            <li>
                                <Link to="https://www.pinterest.com/carpetmaker" target='_blank'>
                                    <img src={pinterasIcon} alt="" width={30} height={30} />
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="termConditions text-white">
                    <p className='text-white'>Terms & Condittions</p>
                    <p className='text-white'>Copyright © 2024 the carpet maker. All Rights Reserved.</p>
                    <p className='text-white'>Designed by The Carpetmaker Thailand</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer