import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom';
import logo from "../assets/image/CMT_Logo.png";
import logomini from "../assets/image/logomini.png";
import "../css/Navbar.css";
import "../css/Responsive.css";
import en from "../assets/image/en.svg";
import iconFace from "../assets/image/CMT_icon_Facebook.png";
import iconIg from "../assets/image/CMT_icon_IG.png";
import iconPinteras from "../assets/image/CMT_icon_Pinterest.png";


function Navbar() {
    const [navSize, setnavSize] = useState("10rem");
    const [navNone, setNavNone] = useState("none");
    const [navBlock, setNavBlock] = useState("block");
    const [navSocial, setNavSocial] = useState("block");
    const listenScrollEvent = () => {
        window.scrollY > 1 ? setnavSize("5rem") : setnavSize("10rem");
        window.scrollY > 10 ? setNavNone("block") : setNavNone("none");
        window.scrollY > 10 ? setNavBlock("none") : setNavBlock("block");
        window.scrollY > 10 ? setNavSocial("none") : setNavSocial("block");
    };
    useEffect(() => {
        window.addEventListener("scroll", listenScrollEvent);
        return () => {
            window.removeEventListener("scroll", listenScrollEvent);
        };
    }, []);

    //   ----- toggle -----
    const [navActive, setNavActive] = useState(false);
    const [iconToggle, setIconToggle] = useState("nav__toggler");
    const navToggle = () => {
        setNavActive(!navActive)
        // Icon Toggler
        if (iconToggle === "nav__toggler") {
            setIconToggle("nav__toggler toggle");
        } else setIconToggle("nav__toggler");
    };
    const closeMenu = () => setNavActive(false);

    // ----- dropdown ----
    const [openSubmenu1, setOpenSubmenu1] = useState(false);
    const [openSubmenu2, setOpenSubmenu2] = useState(false);
    const [openSubmenu3, setOpenSubmenu3] = useState(false);
    const [openSubmenu4, setOpenSubmenu4] = useState(false);
    const [openSubmenu5, setOpenSubmenu5] = useState(false);



    const toggleOpen = () => {
        setOpenSubmenu1(!openSubmenu1)
    }
    const toggleOpen1 = () => {
        setOpenSubmenu2(!openSubmenu2)
    }
    const toggleOpen2 = () => {
        setOpenSubmenu3(!openSubmenu3)
    }
    const toggleOpen3 = () => {
        setOpenSubmenu4(!openSubmenu4)
    }
    const toggleOpen4 = () => {
        setOpenSubmenu5(!openSubmenu5)
    }

    // ---- activelink 
    const [activeSubmenu, setActiveSubmenu] = useState(null);

    const toggleSubmenu = (submenu) => {
        setActiveSubmenu(activeSubmenu === submenu ? null : submenu);
    };

    // ---- disabled
    const handleClick = (e) => {
        const { linkDisabled } = this.state
        if (linkDisabled) e.preventDefault()
    }


    return (
        <div className='navbarHeader'>
            <div className="block-wrapper" >
                <div className='top-header'
                    style={{
                        height: navSize,
                        transition: "all 0.3s"
                    }}>
                    <div className='top-logo'>
                        <div>
                            <Link to="/" style={{ display: navBlock }}>
                                <img className='logo' src={logo} alt="" />
                            </Link>
                        </div>
                        <div className='container-miniLogo'>
                            <Link to="/" style={{ display: navNone }}>
                                <img className='minilogo' src={logomini} alt="" width={600} />
                            </Link>
                        </div>
                    </div>
                    <div className="top-main">
                        <div className="top-list">
                            <div className="top-social" style={{ display: navSocial }}>
                                <div className="social-list" >
                                    <div className="all-social">
                                        <ul>
                                            <li>
                                                <Link to="https://facebook.com/TheCarpetMaker/" className='text-white' target='_blank'>
                                                    <img src={iconFace} alt="" className='w-100' />
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="https://www.instagram.com/thecarpetmaker/?hl=en" target='_blank'>
                                                    <img src={iconIg} alt="" className='w-100' />
                                                </Link>
                                            </li>
                                            <li>
                                                <Link to="https://www.pinterest.com/carpetmaker" target='_blank'>
                                                    <img src={iconPinteras} alt="" className='w-100' />
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                            {/* -------- */}
                            <div className="top-link" >
                                <div className="top-menu">
                                    <ul className={`nav main-list ${activeSubmenu === "OurStory" ? 'active' : ''}`}>
                                        <li>
                                            <NavLink to="OurStory" style={{ pointerEvents: "none", cursor: "pointer" }} className='ourStory'> OUR STORY </NavLink>
                                            <div className="drop-menu">
                                                <ul>
                                                    <li><NavLink activeclass="active" to="/OurStory/Heritage" >OUR HERITAGE</NavLink></li>
                                                    <li><NavLink to="/OurStory/Projects" >OUR PROJECTS</NavLink></li>
                                                    <li><NavLink to="/OurStory/HomeWeWork">HOW WE WORK</NavLink></li>
                                                    <li><NavLink to="/OurStory/Halloffame">HALL OF FAME</NavLink></li>
                                                    <li><NavLink to="/OurStory/AboutUs">ABOUT US</NavLink></li>
                                                </ul>
                                            </div>
                                        </li>
                                        <li>
                                            <NavLink onClick={() => toggleSubmenu('OurInnovation')} activeclass="active" to="/OurInnovation" >OUR INNOVATION</NavLink>
                                            <div className="drop-menu">
                                                <ul>
                                                    <li><NavLink to="/OurInnovation/Monsilk" >MONSILK<label>™</label></NavLink></li>
                                                    <li><NavLink to="/OurInnovation/Alfresco" >ALFRESCO<label>™</label></NavLink></li>
                                                    <li><NavLink to="/OurInnovation/Qvira" >QVIRA</NavLink></li>
                                                </ul>
                                            </div>
                                        </li>
                                        <li>
                                            <NavLink style={{ pointerEvents: "none", cursor: "pointer" }} onClick={() => toggleSubmenu('OurCreation')} activeclass="active" to="/OurCreation" >OUR CREATION</NavLink>
                                            <div className="drop-menu">
                                                <ul>
                                                    <li><NavLink to="/OurCreation/Techniques">Techniques</NavLink></li>
                                                    <li><NavLink to="/OurCreation/Materials">Materials</NavLink></li>
                                                </ul>
                                            </div>
                                        </li>
                                        <li><NavLink to="/Collections">COLLECTIONS</NavLink></li>
                                        <li><NavLink style={{ pointerEvents: "none", cursor: "pointer" }} onClick={() => toggleSubmenu('Events')} activeclass="active" to="/Events">EVENTS</NavLink>
                                            <div className="drop-menu">
                                                <ul>
                                                    <li><NavLink to="/Events/ArchitectExpo">ARCHITECT EXPO</NavLink></li>
                                                    <li><NavLink to="/Events/Isancreativefestival">ISAN CREATIVE FESTIVAL</NavLink></li>
                                                    <li className="csr"><NavLink to="/Events/Csr" activeclass="active" style={{ pointerEvents: "none", cursor: "pointer" }}>CSR & COLLABRATION</NavLink>
                                                        <div className="drop-menu2">
                                                            <div className='drop-menu2-1'>
                                                                <li><NavLink to="/Events/Csr&collabration/Communitysupport">COMMUNITY SUPPORT</NavLink></li>
                                                                <li><NavLink to="/Events/Csr&collabration/Educationalinstitute">EDUCATIONAL INSTITUTE</NavLink></li>
                                                                <li><NavLink to="/Events/Csr&collabration/Donation">DONATION</NavLink></li>
                                                            </div>
                                                        </div>
                                                    </li>
                                                </ul>
                                            </div>
                                        </li>
                                        <li><NavLink to="/ContactUs">CONTACT US</NavLink></li>
                                    </ul>
                                </div>
                                <div className="top-view">
                                    <ul>
                                        <li>
                                            <Link>
                                                <img src={en} alt="" width={38} height={38} style={{ borderRadius: "100%" }} />
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div onClick={navToggle} className={iconToggle}>
                        <div className="line1"></div>
                        <div className="line2"></div>
                        <div className="line3"></div>
                    </div>
                </div>
            </div>
            {/* --------- responsive menu ---------- */}
            <div className={`activeMenu ${navActive && 'menuActive'}`}>
                <div className="all-social-drop">
                    <ul>
                        <li>
                            <Link onClick={() => { closeMenu(), navToggle() }} to="https://facebook.com/TheCarpetMaker/" target='_blank' className='text-white'>
                                <img src={iconFace} width={28} height={28} alt="" />
                            </Link>
                        </li>
                        <li>
                            <Link onClick={() => { closeMenu(), navToggle() }} to="https://www.instagram.com/thecarpetmaker/?hl=en" target='_blank'>
                                <img src={iconIg} width={28} height={28} alt="" />
                            </Link>
                        </li>
                        <li>
                            <Link onClick={() => { closeMenu(), navToggle() }} to="https://www.pinterest.com/carpetmaker" target='_blank'>
                                <img src={iconPinteras} width={28} height={28} alt="" />
                            </Link>
                        </li>
                    </ul>
                </div>
                <ul className='activeMenu-Ul'>
                    <li className="nav-item">
                        <div className='ourStory'>OUR STORY </div>
                        <a onClick={toggleOpen} className='toggleSubmenu'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#BBBDC0" className="bi bi-chevron-compact-down" viewBox="0 0 16 16">
                                <path fillRule="evenodd" d="M1.553 6.776a.5.5 0 0 1 .67-.223L8 9.44l5.776-2.888a.5.5 0 1 1 .448.894l-6 3a.5.5 0 0 1-.448 0l-6-3a.5.5 0 0 1-.223-.67" />
                            </svg>
                        </a>
                    </li>
                    <li className=' p-0'>
                        {openSubmenu1 && (
                            <ul className='dropList'>
                                <li><Link onClick={() => { closeMenu(), navToggle() }} to="/OurStory/Heritage">OUR HERITAGE</Link></li>
                                <li><Link onClick={() => { closeMenu(), navToggle() }} to="/OurStory/Projects">OUR PROJECTS</Link></li>
                                <li><Link onClick={() => { closeMenu(), navToggle() }} to="/OurStory/HomeWeWork">HOW WE WORK</Link></li>
                                <li><Link onClick={() => { closeMenu(), navToggle() }} to="/OurStory/Halloffame">HALL OF FAME</Link></li>
                                <li><Link onClick={() => { closeMenu(), navToggle() }} to="/OurStory/AboutUs">ABOUT US</Link></li>
                            </ul>
                        )}
                    </li>
                    {/* ############### */}
                    <li className="nav-item">
                        <Link className='linkDrop' onClick={() => { closeMenu(), navToggle() }} to="/OurInnovation">OUR INNOVATION </Link>
                        <a onClick={toggleOpen1} className='toggleSubmenu'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#BBBDC0" className="bi bi-chevron-compact-down" viewBox="0 0 16 16">
                                <path fillRule="evenodd" d="M1.553 6.776a.5.5 0 0 1 .67-.223L8 9.44l5.776-2.888a.5.5 0 1 1 .448.894l-6 3a.5.5 0 0 1-.448 0l-6-3a.5.5 0 0 1-.223-.67" />
                            </svg>
                        </a>
                    </li>
                    <li className=' p-0'>
                        {openSubmenu2 && (
                            <ul className='dropList'>
                                <li><Link onClick={() => { closeMenu(), navToggle() }} to="/OurInnovation/Monsilk">MONSILK<label>™</label></Link></li>
                                <li><Link onClick={() => { closeMenu(), navToggle() }} to="/OurInnovation/Alfresco">ALFRESCO<label>™</label></Link></li>
                                <li><Link onClick={() => { closeMenu(), navToggle() }} to="/OurInnovation/Qvira">QVIRA</Link></li>
                            </ul>
                        )}
                    </li>
                    {/* ############## */}
                    <li className="nav-item">
                        <Link style={{ pointerEvents: "none", cursor: "pointer" }} className='linkDrop' onClick={() => { closeMenu(), navToggle() }} to="/OurCreation">OUR CREATION </Link>
                        <a onClick={toggleOpen2} className='toggleSubmenu'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#BBBDC0" className="bi bi-chevron-compact-down" viewBox="0 0 16 16">
                                <path fillRule="evenodd" d="M1.553 6.776a.5.5 0 0 1 .67-.223L8 9.44l5.776-2.888a.5.5 0 1 1 .448.894l-6 3a.5.5 0 0 1-.448 0l-6-3a.5.5 0 0 1-.223-.67" />
                            </svg>
                        </a>
                    </li>
                    <li className=' p-0'>
                        {openSubmenu3 && (
                            <ul className='dropList'>
                                <li><Link onClick={() => { closeMenu(), navToggle() }} to="/OurCreation/Techniques">Techniques</Link></li>
                                <li><Link onClick={() => { closeMenu(), navToggle() }} to="/OurCreation/Materials">Materials</Link></li>
                            </ul>
                        )}
                    </li>
                    {/* ############### */}
                    <li className="nav-item">
                        <Link className='linkDrop' onClick={() => { closeMenu(), navToggle() }} to="/Collections">COLLECTIONS </Link>
                    </li>
                    <li className="nav-item">
                        <Link style={{ pointerEvents: "none", cursor: "pointer" }} className='linkDrop' onClick={() => { closeMenu(), navToggle() }} to="/Events">EVENTS </Link>
                        <a onClick={toggleOpen3} className='toggleSubmenu'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#BBBDC0" className="bi bi-chevron-compact-down" viewBox="0 0 16 16">
                                <path fillRule="evenodd" d="M1.553 6.776a.5.5 0 0 1 .67-.223L8 9.44l5.776-2.888a.5.5 0 1 1 .448.894l-6 3a.5.5 0 0 1-.448 0l-6-3a.5.5 0 0 1-.223-.67" />
                            </svg>
                        </a>
                    </li>
                    <li className=' p-0'>
                        {openSubmenu4 && (
                            <ul className='dropList'>
                                <li><Link onClick={() => { closeMenu(), navToggle() }} to="/Events/ArchitectExpo">ARCHITECT EXPO</Link></li>
                                <li><Link onClick={() => { closeMenu(), navToggle() }} to="/Events/Isancreativefestival">ISAN CREATIVE FESTIVAL</Link></li>
                                <li>
                                    <Link style={{ pointerEvents: "none", cursor: "pointer" }} className='linkDrop' onClick={() => { closeMenu(), navToggle() }} to="/Events">EVENTS </Link>
                                    <a onClick={toggleOpen4} className='toggleSubmenu'>
                                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#BBBDC0" className="bi bi-chevron-compact-down" viewBox="0 0 16 16">
                                            <path fillRule="evenodd" d="M1.553 6.776a.5.5 0 0 1 .67-.223L8 9.44l5.776-2.888a.5.5 0 1 1 .448.894l-6 3a.5.5 0 0 1-.448 0l-6-3a.5.5 0 0 1-.223-.67" />
                                        </svg>
                                    </a>
                                </li>
                                <li className='p-0'>
                                    {openSubmenu5 && (
                                        <ul className='dropList'>
                                            <li><Link onClick={() => { closeMenu(), navToggle() }} to="/Events/Csr&collabration/Communitysupport">COMMUNITY SUPPORT</Link></li>
                                            <li><Link onClick={() => { closeMenu(), navToggle() }} to="/Events/Csr&collabration/Educationalinstitute">EDUCATIONAL INSTITUTE</Link></li>
                                            <li><Link onClick={() => { closeMenu(), navToggle() }} to="/Events/Csr&collabration/Donation">DONATION</Link></li>
                                        </ul>
                                    )}
                                </li>
                            </ul>
                        )}
                    </li>

                    {/* ############### */}
                    <li className="nav-item">
                        <Link className='linkDrop' onClick={() => { closeMenu(), navToggle() }} to="/ContactUs">CONTACT US </Link>
                    </li>
                    <li className="nav-item py-1">
                        <Link>
                            <img src={en} alt="" width={35} height={35} style={{ borderRadius: "100%" }} />
                        </Link>
                    </li>
                </ul>
            </div>

        </div >
    )
}

export default Navbar