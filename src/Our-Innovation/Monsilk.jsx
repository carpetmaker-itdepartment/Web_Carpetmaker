import React, { useEffect, useState } from 'react';
import "../css/Monsilk.css";
import bannerMonsilk from "../assets/imageMonsilk/Monsilk_Head-Banner_1920x600px.png";
import Mainphoto from "../assets/imageMonsilk/Monsilk_MainPhoto.png";
import iconContent from "../assets/imageMonsilk/Group 212.png";
import imgBootom1 from "../assets/imageMonsilk/Matrix-Mist_Expand.png";
import imgBottom2 from "../assets/imageMonsilk/What is Monsilk.png";
import imgBottom3 from "../assets/imageMonsilk/Monsilk_Upcycled Masterpiece.png";
import imgBottom4 from "../assets/imageMonsilk/Monsilk_Earth Carpet.png";
import imgBottom5 from "../assets/imageMonsilk/Monislk_Outdoor.png";
import imgBottom6 from "../assets/imageMonsilk/upcycling_process_revise.png";
import imgBottom7 from "../assets/imageMonsilk/Monsilk_Precess_1.png";
import imgBottom8 from "../assets/imageMonsilk/Monsilk_Precess_2.png";
import imgBottom9 from "../assets/imageMonsilk/Monsilk_Precess_3.png";
import imgBottom10 from "../assets/imageMonsilk/Monsilk_Properties1.png";
import imgBottom11 from "../assets/imageMonsilk/Monsilk_Certificate.png";
import video from "../assets/videos/Monsilk Upcycling Shorten 08.2024.mp4";
import LoadingPage from '../components/LoadingPage';
import play from "../assets/videos/Monsilk VDO Cover.png";




function Monsilk() {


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

    const handlePlay = () => {
        setIsPlaying(true);
        const video = document.getElementById('video');
        video.play();
    };


    return (
        <>
            {isLoading ? (
                <LoadingPage />
            ) : (
                <div className='Monsikl'>
                    <section className='contentMonsilkTop'>
                        <div className='containerMonsilkTop'>
                            <div className='boxImgMonsilk'>
                                <img src={bannerMonsilk} alt="" />
                            </div>
                            <div className='monsilkcontentTOP'>
                                <h1 className='text-center'>MONSILK<label>™</label> Upcycling</h1>
                                <p>
                                    A Sustainable Solution to Plastic Pollution
                                </p>
                            </div>
                            <hr />
                        </div>
                    </section>
                    <section className='sectionContentMonsilkMId'>
                        <div>
                            <div className='boximgMonsilkMid'>
                                <img src={Mainphoto} alt="" />
                            </div>
                            <div className='boxTextContentMonsilk'>
                                <div>
                                    <h1>The Issue</h1>
                                </div>
                                <div>
                                    <p><img src={iconContent} alt="" />  Plastic pollution in our oceans is a pressing issue. </p>
                                    <p><img src={iconContent} alt="" />  By 2050, there could be more plastic than fish in the sea.</p>
                                    <p><img src={iconContent} alt="" />  Plastic packaging and irresponsible disposal practices are major contributors. </p>
                                    <p><img src={iconContent} alt="" />  Plastic makes up 80% of all marine debris, harming marine life.</p>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section className='sectionContentMonsilkBottom'>
                        <div className="containerSectionMonsilkBottom">
                            <div>
                                <div className='imgTextContentBottom'>
                                    <div className='boxImgMonsilkBottom'>
                                        <img src={imgBootom1} alt="" />
                                    </div>
                                    <div className='boxTextMonsilkBottom'>
                                        <h1>Our Commitment</h1>
                                        <p>At The Carpet Maker, we recognized the urgency of this problem and launched our <span>MONSILK<label>™</label></span> project to be a part of the solution.<span>MONSILK<label>™</label></span> stands for <span>M</span>ind <span>O</span>ur <span>N</span>ature & Soft as <span>Silk</span>, reflecting our commitment to environmental conservation and innovation.</p>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className='imgTextContentBottom imgGridWarw'>
                                    <div className='boxTextMonsilkBottom'>
                                        <h1>What is MONSILK<label>™</label>?</h1>
                                        <span>Carpets Made from Recycled Plastic:</span>
                                        <p>
                                            Our MONSILK™ carpets are crafted using yarn derived from recycled plastic bottles collected from the ocean. This not only helps reduce plastic waste but also transforms it into beautiful, functional products.
                                        </p>
                                    </div>
                                    <div className='boxImgMonsilkBottom'>
                                        <img src={imgBottom2} alt="" />
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div className="contentGridMonsilkBottom">
                                    <div className='contentBottom4'>
                                        <div className='d-flex justify-content-center'>
                                            <img src={imgBottom3} alt="" />
                                        </div>
                                        <div className=' mt-5'>
                                            <p>
                                                <span>Upcycled Masterpieces:</span> Each MONSILK<label>™</label> carpet is a work of art made from upcycled materials. The process involves converting discarded plastic bottles into high-quality yarn, demonstrating that waste can be turned into something valuable and aesthetically pleasing.
                                            </p>
                                        </div>
                                    </div>
                                    <div className='contentBottom4'>
                                        <div className='d-flex justify-content-center'>
                                            <img src={imgBottom4} alt="" />
                                        </div>
                                        <div className=' mt-5'>
                                            <p>
                                                <span>Earth Carpet:</span> Our Earth carpet is a prime example of MONSILK<label>™</label>’s impact. It upcycles 1,128 plastic bottles (600 ml each), showcasing our dedication to reducing plastic pollution and promoting sustainability.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='containerBox5'>
                                <div className='imgTextBox5'>
                                    <div className='boxImageBottom5'>
                                        <img src={imgBottom5} alt="" />
                                    </div>
                                   {/* <div className='textBox5'>
                                        <h1>Introducing <br /> the latest innovation, <br /> brings All imagination <br /> to reality</h1>
                                        <h2>MONSILK<label>™</label> Outdoor Carpets, </h2>
                                        <p>the ideal solution for both indoor and outdoor flooring needs. Crafted with advanced upcycling innovation, these carpets are designed to withstand harsh conditions while providing luxurious comfort. A standout feature of MONSILK™ Outdoor Carpets is the availability of custom colors, allowing you to personalize your space with endless design possibilities.</p>
                                    </div> */}
                                </div>
                                <hr />
                            </div>
                            <div className='containerBox6'>
                                <img src={imgBottom6} alt="" />
                            </div>
                            <div className='containerBox7 mb-5'>
                                <div className='gridBox7'>
                                    <div className='gridBox7Boximg'>
                                        <img src={imgBottom7} alt="" />
                                    </div>
                                    <div className='textBox7'>
                                        <h1>1</h1>
                                        <h1>Collection</h1>
                                        <p>Plastic bottles are collected and cleaned from the Gulf of Thailand.</p>
                                    </div>
                                </div>
                                <div className='gridBox7'>
                                    <div className='gridBox7Boximg'>
                                        <img src={imgBottom8} alt="" />
                                    </div>
                                    <div className='textBox7'>
                                        <h1>2</h1>
                                        <h1>Transformation</h1>
                                        <p>The bottles are transformed into chips and spun into our special yarn using our innovative approach.</p>
                                    </div>
                                </div>
                                <div className='gridBox7'>
                                    <div className='gridBox7Boximg'>
                                        <img src={imgBottom9} alt="" />
                                    </div>
                                    <div className='textBox7'>
                                        <h1>3</h1>
                                        <h1>Customization</h1>
                                        <p>The yarn is available in a variety of shades, with our Pommai Box (Pom box) offering 64 options for customization.</p>
                                    </div>
                                </div>
                            </div>
                            <hr />
                            <div className='detailLine'>
                                <h1>Unique Properties of MONSILK<label>™</label> Yarn</h1>
                            </div>
                            <div className='containerBox8'>
                                <div>
                                    <img src={imgBottom10} alt="" />
                                </div>
                            </div>
                            <div className="containerBox9">
                                <div>
                                    <div className='imgContainerBox9'>
                                        <img src={imgBottom11}   alt="" />
                                    </div>
                                    <div className='textContainerBox9'>
                                        <p>
                                            MONSILK<label>™</label> has been certified with Upcycling Circular Economy 2022 and verified by The <br />
                                            Industrial Environment Institute of The Federation of Thai Industries, meeting the TGO <br />
                                            Guidance of Carbon Footprint Standard.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className='containerBox10'>
                                <div>
                                    <div className='videoBox10'>
                                        {!isPlaying && (
                                            <>
                                                <img src={play} alt="Cover" className="cover-image" />
                                                <button className="play-button" onClick={handlePlay}>▶</button>
                                            </>
                                        )}
                                        <video id='video' loop controls style={{ display: isPlaying ? 'block' : 'none' }}>
                                            <source src={video} type='video/mp4' />
                                        </video>
                                    </div>
                                </div>
                            </div>
                            <div className="containerBox11">
                                <div>
                                    <div>
                                        <h1>Join Us</h1>
                                        <p>
                                            Our MONSILK<label>™</label> carpets are more than just decorations; they are a statement of sustainability and a <br />
                                            contribution to a cleaner planet. With MONSILK, you can create your own masterpiece while being a part of a <br />
                                            sustainable future. Join us in turning waste into art and protecting our oceans for generations to come.
                                        </p>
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

export default Monsilk