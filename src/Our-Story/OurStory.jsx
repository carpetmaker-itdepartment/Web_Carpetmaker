import React, { useEffect, useState } from 'react'
import { Link, Route, Routes } from 'react-router-dom';
import "../css/OurStory.css";
import HWKbanner from "../assets/imageOurstory/How_We_Work_Banner_Revise.jpg";
import LoadingPage from '../components/LoadingPage';



function OurStory() {

    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate a loading delay (e.g., fetching data)
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2000); // 3 seconds

        // Cleanup the timeout when component unmounts
        return () => clearTimeout(timer);
    }, []);


    return (
        <>
            {isLoading ? (
                <LoadingPage />
            ) : (
                <div className='ourStoryContent'>
                    <section className='sectionContentTop'>
                        <div className="story-detail boxOur">
                            <div className="block-wrapper">
                                <div className="section-content">
                                    <div className="caption">
                                        <div className="text">
                                            <h2><strong>OUR HERITAGE </strong></h2>
                                        </div>
                                        <div className="detail">
                                            <p>Established in 1986 by our founder Mr. Soonthorn Kraitrakul, The <br /> Carpet Maker
                                                arose from his innate fascination with the intricacy and <br /> exquisite craftsmanship of villagers in Northeastern Thailand.
                                            </p>
                                        </div>
                                        <div className="linkReadMore" >
                                            <Link to="/OurStory/Heritage" className="popup-link lock-scroll toggle-pop" data-pop="popup-whoweare" href="#popup-whoweare">Read More</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="detailMid">
                            <img src={HWKbanner} alt="" />
                        </div>
                        <div className="story-detail boxOur">
                            <div className="block-wrapper">
                                <div className="section-content">
                                    <div className="caption">
                                        <div className="text">
                                            <h2><strong>HOW WE WORK </strong></h2>
                                        </div>
                                        <div className="detail">
                                            <p>We know our creation is more than just a carpet. It is a work of art <br /> transformed. Channel the essence of the artist's soul through the <br /> opulence of our carpets.</p>
                                        </div>
                                        <div className="linkReadMore" >
                                            <Link to="/OurStory/HomeWeWork" className="popup-link lock-scroll toggle-pop" data-pop="popup-whoweare" href="#popup-whoweare">Read More</Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section className='section-content sectionContentBottom'>
                        <div className='creation-list'>
                            <div className='block-creation-list '>
                                <div className="listGrid">
                                    <div className='block-item border-0'>
                                        <div className="block-image" style={{ backgroundImage: "url(https://www.thecarpetmaker.com/application/files/3815/3257/9181/whyus-img03.jpg) " }}>
                                            <div className='block-text'>
                                                <div className="title">Synergy with Artists</div>
                                                <Link className='creation-link' data-toggle="modal" data-target="#modalCenterSTR"></Link>
                                            </div>
                                        </div>
                                    </div>
                                    {/* --- */}
                                    <div className='block-item border-0'>
                                        <div className="block-image" style={{ backgroundImage: "url(https://www.thecarpetmaker.com/application/files/9715/3258/0116/whyus-img04.jpg) " }}>
                                            <div className='block-text'>
                                                <div className="title">Hall of fame</div>
                                                <Link to="/OurStory/Halloffame" className='creation-link' data-toggle="modal" data-target="#modalCenterTEX"></Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            )}
        </>
    )
}

export default OurStory