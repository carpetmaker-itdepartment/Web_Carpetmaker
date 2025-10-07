import React, { useEffect, useState } from 'react';
import "../css/Techniques.css";
import bannerHead from "../assets/imageTechniques/Banner_OurHeritage-2_1920x600px (1).png";
import imageList1 from "../assets/imageTechniques/CMT_HandTufted_Carving-1.png";
import imageList2 from "../assets/imageTechniques/CMT_HandTufted_fish.png";
import imageList3 from "../assets/imageTechniques/CMT_HandTufted_BeforeSunset.png";
import imageList4 from "../assets/imageTechniques/CMT_HandTufted_OnCanvas.png";
import imageList5 from "../assets/imageTechniques/CMT_HandTufted_Carving_Eiffel tower.png";
import imageList6 from "../assets/imageTechniques/CMT_HandTufted_Carving_PLUMERIA.png";
import imageListB1 from "../assets/imageTechniques/HW_Yellow.png";
import imageListB2 from "../assets/imageTechniques/HW_blue.png";
import imageListB3 from "../assets/imageTechniques/HW_green.png";
import LoadingPage from '../components/LoadingPage';





function Techniques() {

    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate a loading delay (e.g., fetching data)
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1000); // 3 seconds

        // Cleanup the timeout when component unmounts
        return () => clearTimeout(timer);
    }, []);


    return (
        <>
            {isLoading ? (
                <LoadingPage />
            ) : (
                <div className='Techniques'>
                    <section className='sectionTechTop'>
                        <div className="contentTechTop">
                            <div className="bannerTechTop">
                                <img className='w-100' src={bannerHead} alt="" />
                            </div>
                            <div className="contentTextTechTop">
                                <p>
                                    At The Carpet Maker, we take pride in the artistry and precision of our carpet creation techniques. <br />
                                    Each method we employ is a testament to our commitment to quality, innovation, and craftsmanship. <br />
                                    Discover the unique characteristics of our three primary techniques:
                                </p>
                            </div>
                            <hr />
                        </div>
                    </section>
                    <section className='sectionTechMid'>
                        <div className="containerTechMid">
                            <div className="detailTechMid">
                                <h1>Hand Tufted</h1>
                                <p className='textTecfirst'>
                                    Hand Tufted carpets represent a special technique that brings to life the creativity and endless possibilities <br />
                                    of design imagination. This method allows for the creation of one-of-a-kind patterns, utilizing unlimited color <br />
                                    combinations in boundless shapes and sizes. The hand-tufting process involves skilled artisans to create <br />
                                    complex and personalized designs that stand out as unique masterpieces.
                                </p>
                                <p className='textTecsecon'>
                                    Hand Tufted carpets represent a special technique that brings to life the creativity and endless possibilities
                                    of design imagination. This method allows for the creation of one-of-a-kind patterns, utilizing unlimited color
                                    combinations in boundless shapes and sizes. The hand-tufting process involves skilled artisans to create
                                    complex and personalized designs that stand out as unique masterpieces.
                                </p>
                            </div>
                            <div className="imageListTechMid">
                                <div className="containerListImageTechMid">
                                    <div className="boxImageTechMid">
                                        <img src={imageList1} alt="" />
                                    </div>
                                    <div className="boxImageTechMid">
                                        <img src={imageList2} alt="" />
                                    </div>
                                    <div className="boxImageTechMid">
                                        <img src={imageList3} alt="" />
                                    </div>
                                    <div className="boxImageTechMid">
                                        <img src={imageList4} alt="" />
                                    </div>
                                    <div className="boxImageTechMid">
                                        <img src={imageList5} alt="" />
                                    </div>
                                    <div className="boxImageTechMid">
                                        <img src={imageList6} alt="" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section className='sectionTechBottom'>
                        <div className="containerTechBottom">
                            <div className="titleTechBottom">
                                <div className="boxTextTechBottom">
                                    <h1>Hand Woven</h1>
                                    <p>
                                        Hand Woven carpets are a stylish extension of Thai local wisdom, melding with innovative techniques to <br />
                                        create pieces that blend traditional Thai weaving with a modern, international look. This technique honors the <br />
                                        rich heritage of Thai craftsmanship, incorporating detailed handwork that results in beautifully textured and <br />
                                        durable carpets. Each hand-woven piece is a labor of love, reflecting the artisan’s dedication to preserving <br />
                                        cultural heritage while embracing contemporary aesthetics.
                                    </p>
                                </div>
                            </div>
                            <div className="ImageListTechBottom">
                                <div className="boxImageBottom">
                                    <img src={imageListB1} alt="" />
                                </div>
                                <div className="boxImageBottom">
                                    <img src={imageListB2} alt="" />
                                </div>
                                <div className="boxImageBottom">
                                    <img src={imageListB3} alt="" />
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            )}
        </>
    )
}

export default Techniques