import React, { useEffect, useState } from 'react';
import "../css/Events.css";
import bannerEvents from "../assets/imageArchitec/Head-Banner_ ARCHITECTEXPO.webp";
import invition from "../assets/imageEvent/e-invitation-card_CMT_No-Talk_22.04.24.jpg";
import architec from "../assets/imageEvent/CMT_Architect2024-1.png";
import arc1 from "../assets/imageEvent/CMT_Architect2024-2.png";
import arc2 from "../assets/imageEvent/CMT_Architect2024-3.png";
import arc3 from "../assets/imageEvent/CMT_Architect2024-4.png";
import architec1 from "../assets/imageEvent/CMT_Architect2023-1.png";
import architec2 from "../assets/imageEvent/CMT_Architect2023-2.png";
import arc4 from "../assets/imageEvent/CMT_Architect2023-3.png";
import arc5 from "../assets/imageEvent/CMT_Architect2023-4.png";
import arc6 from "../assets/imageEvent/CMT_Architect2023-5.png";
import LoadingPage from '../components/LoadingPage';

import imageNew1 from "../assets/imageArchitec/1_ArchitectExpo_2025.webp";
import imageNew2 from "../assets/imageArchitec/2_AOTF_Booth.webp";
import arc1new from "../assets/imageArchitec/3_BoothFront.webp";
import arc2new from "../assets/imageArchitec/4_CMT_Tornado.webp";
import arc3new from "../assets/imageArchitec/5_CMT_Tornado_Closeup.webp";


function ArchitectExpo() {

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
                <div className='Events'>
                    <section className='contentEvents'>
                        <div className="containerEvents">
                            <div className="bannerEvents">
                                <img className='w-100' src={bannerEvents} alt="" />
                            </div>

                            <div className="boxEventNEW">
                                <div className='boxTextandImageNEW'>
                                    <div className="boxTextEvents2New">
                                        <h1>Architect Expo 2025</h1>
                                        <h2>at Impact Challenger Hall, <br />
                                            Bangkok, Thailand
                                        </h2>
                                        <p>
                                            29 Apr - 4 May 2025 <br />
                                            This year, The Carpet Maker unveils an <br />
                                            exclusive collection that merges artistry, <br />
                                            sustainability, and innovation. We showcased <br />
                                            The Hanuman, Midnight Ruins, Tornado (V2), <br />
                                            Eiffel, Sunrise, and Matrix Mist, each a <br />
                                            stunning example of exceptional <br />
                                            craftsmanship and design.
                                        </p>
                                    </div>
                                    <div>
                                        <img className='w-100' src={imageNew1} alt="" />
                                    </div>
                                </div>
                            </div>
                            <div className="boxEventNEW2">
                                <div className='boxTextandImageNEW2'>
                                    <div>
                                        <img className='w-100' src={imageNew2} alt="" />
                                    </div>
                                    <div className="boxTextEvents2New2">
                                        <h2>
                                            We are also <br/> proud to introduce <br/> Art on the Floor, 
                                        </h2>
                                        <p>
                                            our sub-brand featuring printed carpets that transform floors and walls into vibrant works of art. With bold patterns, rich colors, and intricate details, we offer limitless possibilities for style and customization.
                                        </p>
                                    </div>
                                    
                                </div>
                            </div>

                            <div className="boxEvent3">
                                <div className="boxTextAndImage3">
                                    <div className="boxtitleEvent3">
                                        <h2>
                                            The centerpiece of our exhibit <br/> was “Tornado”, 
                                        </h2>
                                        <p>
                                            a dynamic design crafted from our eco-friendly MONSILK™ yarn. Its multicolored <br/>
                                            swirling pattern which captures the movement of a tornado, transforms any space <br/>
                                            into a visual masterpiece.
                                        </p>
                                    </div>
                                    <div className="boxImageEvent3">
                                        <div>
                                            <img className='w-100' src={arc1new} alt="" />
                                        </div>
                                        <div>
                                            <img className='w-100' src={arc2new} alt="" />
                                        </div>
                                        <div>
                                            <img className='w-100' src={arc3new} alt="" />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <hr/>

                            <div className="boxEvent1">
                                <div className='boxTextandImage'>
                                    <div className='imageEvents1'>
                                        <img className='w-100' src={invition} alt="" />
                                    </div>
                                    <div className="boxTextEvents1">
                                        <h1>Architect Expo 2024</h1>
                                        <h2>at Impact Challenger Hall, <br />
                                            Bangkok, Thailand
                                        </h2>
                                        <p>
                                            Continuing the momentum from our debut, <br />
                                            in May 2024, we proudly returned to the <br />
                                            Architect Expo at the renowned Impact <br />
                                            Challenger Hall in Bangkok, Thailand.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="boxEvent2">
                                <div className='boxTextandImage2'>
                                    <div className="boxTextEvents2">
                                        <h1>This year, our theme, <br />
                                            “Better Carpet <br />
                                            for a Better Planet,”</h1>
                                        <p>
                                            resonated more than ever as we showcased our latest innovations in sustainable design. Our booth invited visitors to explore our best collections: MONSILK<label>™</label>, Alfresco<label>™</label>, and a stunning array of printed carpets. These collections blended artistic precision with eco-conscious materials, pushing the boundaries of what is possible in carpet design.
                                        </p>
                                    </div>
                                    <div>
                                        <img className='w-100' src={architec} alt="" />
                                    </div>
                                </div>
                            </div>
                            <div className="boxEvent3">
                                <div className="boxTextAndImage3">
                                    <div className="boxtitleEvent3">
                                        <p>
                                            The centerpiece of our exhibit was “The BEAR Truth,” <br />
                                            a masterpiece crafted from The Carpet Maker’s innovative upcycled yarn, MONSILK™.
                                        </p>
                                    </div>
                                    <div className="boxImageEvent3">
                                        <div>
                                            <img className='w-100' src={arc1} alt="" />
                                        </div>
                                        <div>
                                            <img className='w-100' src={arc2} alt="" />
                                        </div>
                                        <div>
                                            <img className='w-100' src={arc3} alt="" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <hr />
                            <div className="boxEvent4">
                                <div className='boxTextandImage4'>
                                    <div className="boxTextEvents4">
                                        <h1>Architect Expo 2023</h1>
                                        <h2>at Impact Challenger Hall, <br /> Bangkok, Thailand</h2>
                                        <p>
                                            We embarked on our journey to the Architect Expo for the first time, setting the stage with a powerful message centered around global warming awareness.
                                        </p>
                                    </div>
                                    <div>
                                        <img className='w-100' src={architec1} alt="" />
                                    </div>
                                </div>
                            </div>
                            <div className="boxEvent5">
                                <div className='boxTextandImage5'>
                                    <div>
                                        <img className='w-100' src={architec2} alt="" />
                                    </div>
                                    <div className="boxTextEvents5">
                                        <h1>Our booth <br /> was a reflection <br /> of our deep  commitment <br /> to sustainability, </h1>
                                        <p>
                                            with upcycling carpets taking center stage. These innovative carpets, crafted from recycled materials, highlighted our dedication to reducing environmental impact while offering the highest quality and most luxurious designs.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="boxEvent3">
                                <div className="boxTextAndImage3">
                                    <div className="boxtitleEvent3">
                                        <p>
                                            Visitors also had the opportunity to witness the exquisite craftsmanship <br />
                                            behind our diverse range of carpets.
                                        </p>
                                    </div>
                                    <div className="boxImageEvent3">
                                        <div>
                                            <img className='w-100' src={arc4} alt="" />
                                        </div>
                                        <div>
                                            <img className='w-100' src={arc5} alt="" />
                                        </div>
                                        <div>
                                            <img className='w-100' src={arc6} alt="" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <hr />
                        </div>
                    </section>
                </div>
            )}
        </>
    )
}

export default ArchitectExpo