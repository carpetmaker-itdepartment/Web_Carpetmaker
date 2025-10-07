import React, { useEffect, useState } from 'react';
import "../css/Isancreativefestival.css";
import bannerEvents from "../assets/imageIsancreativefestival/Head-Banner_ IsanCreativeFestival.webp";
import invition from "../assets/imageIsancreativefestival/1_Poster.webp";
import architec from "../assets/imageIsancreativefestival/2_Isan Creative Festival TCDC.webp";
import architec2 from "../assets/imageIsancreativefestival/3_Team.webp";

import g1 from "../assets/imageIsancreativefestival/4_Process.webp";
import g2 from "../assets/imageIsancreativefestival/5_OpeningDisplay.webp";
import g3 from "../assets/imageIsancreativefestival/6_ExhibitionSignage.webp";
import g4 from "../assets/imageIsancreativefestival/7_Reserved animals.webp";
import g5 from "../assets/imageIsancreativefestival/8_CarpetCloseup.webp";
import g6 from "../assets/imageIsancreativefestival/9_Dr.Singh-1.webp";
import g7 from "../assets/imageIsancreativefestival/10_Dr.Singh-2.webp";
import g8 from "../assets/imageIsancreativefestival/11_ThaiSea.webp";
import g9 from "../assets/imageIsancreativefestival/12_Dr.Singh-ArtCentre.webp";
import play from "../assets/videos/VDO Cover.png";
import videoEvent from "../assets/videos/MQDC-RISC-at-TCDC.mp4";





import LoadingPage from '../components/LoadingPage';


function Isancreativefestival() {

    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate a loading delay (e.g., fetching data)
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1000); // 3 seconds

        // Cleanup the timeout when component unmounts
        return () => clearTimeout(timer);
    }, []);


    // video
    const [isPlaying, setIsPlaying] = useState(false);

    const handlePlayQvira = () => {
        setIsPlaying(true);
        const video = document.getElementById('video');
        video.play();
    };

    return (
        <>
            {isLoading ? (
                <LoadingPage />
            ) : (
                <div className='Eventsfestival'>
                    <section className='contentEventsfestival'>
                        <div className="containerEventsfestival">
                            <div className="bannerEventsfestival">
                                <img className='w-100' src={bannerEvents} alt="" />
                            </div>

                            <div className="boxEvent1festival">
                                <div className='boxTextandImagefestival'>
                                    <div className='imageEvents1festival'>
                                        <img className='w-100' src={invition} alt="" />
                                    </div>
                                    <div className="boxTextEvents1festival">
                                        <h2>
                                            Interlacing, <br />
                                            Intertwining, <br />
                                            Coalescing through <br />
                                            Contemporary <br />
                                            Textile Art for <br />
                                            Biodiversity
                                            <h3>TCDC Khon Kaen</h3>
                                        </h2>
                                        <p>
                                            28 June – 6 July 2025 <br />
                                            The Carpet Maker proudly presents a collection of <br />
                                            10 Woven-Tufted carpets crafted from MONSILK™, <br />
                                            an innovative yarn made by upcycling ocean <br />
                                            plastic. Designed to tell the story of Thailand’s <br />
                                            endangered animals, this collection merges <br />
                                            traditional regional textile patterns with a <br />
                                            commitment to sustainability.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="boxEvent2festival">
                                <div className='boxTextandImage2festival'>
                                    <div className="boxTextEvents2festival">
                                        <h1>
                                            Created by <br />
                                            Assoc. Prof. Dr. Singh <br />
                                            Intrachooto <br />
                                            and team,
                                        </h1>
                                        <p>
                                            these unique pieces blend cultural heritage with modern eco-consciousness, turning waste into meaningful art.
                                        </p>
                                    </div>
                                    <div>
                                        <img className='w-100' src={architec} alt="" />
                                    </div>
                                </div>
                            </div>
                            <div className="boxEvent2festival2">
                                <div className='boxTextandImage2festival2'>
                                    <div>
                                        <img className='w-100' src={architec2} alt="" />
                                    </div>
                                    <div className="boxTextEvents2festival2">
                                        <h1>
                                            This exhibition is part of <br />the Isan Creative <br />Festival 2025
                                        </h1>
                                        <p>
                                            and has been selected to represent Thailand at the UN SDGs High-Level Political Forum in New York, as part of “Upcycling for a Better Planet” (14–23 July 2025).
                                        </p>
                                    </div>

                                </div>
                            </div>
                            <div className="boxtitleEvent3festival">
                                <p>
                                    Crafted using The Carpet Maker’s distinctive Woven-Tuft technique, this collection celebrates <br />biodiversity and showcases the power of sustainable Thai design.
                                </p>
                            </div>

                            <div className='imageFlex'>
                                <div className='boxEventFestgrid'>
                                    <div className='boximagegrid'>
                                        <img className='w-100' src={g1} alt="" />
                                    </div>
                                    <div className='boximagegrid'>
                                        <img className='w-100' src={g2} alt="" />
                                    </div>
                                    <div className='boximagegrid'>
                                        <img className='w-100' src={g3} alt="" />
                                    </div>
                                    <div className='boximagegrid'>
                                        <img className='w-100' src={g4} alt="" />
                                    </div>
                                    <div className='boximagegrid'>
                                        <img className='w-100' src={g5} alt="" />
                                    </div>
                                    <div className='boximagegrid'>
                                        <img className='w-100' src={g6} alt="" />
                                    </div>
                                    <div className='boximagegrid'>
                                        <img className='w-100' src={g7} alt="" />
                                    </div>
                                    <div className='boximagegrid'>
                                        <img className='w-100' src={g8} alt="" />
                                    </div>
                                    <div className='boximagegrid'>
                                        <img className='w-100' src={g9} alt="" />
                                    </div>
                                </div>
                            </div>

                            <div className='eventVideo'>
                                {!isPlaying && (
                                    <>
                                        <img src={play} alt="Cover" className="cover-imageevent" />
                                        <button className="play-button" onClick={handlePlayQvira}>▶</button>
                                    </>
                                )}
                                <video max-width={1024} id='video' loop controls style={{ display: isPlaying ? 'block' : 'none' }}>
                                    <source src={videoEvent} type='video/mp4' />
                                </video>
                            </div>

                            <hr />
                        </div>
                    </section>
                </div>
            )}
        </>
    );
}
export default Isancreativefestival
