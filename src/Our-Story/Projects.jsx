import React, { useEffect, useState } from 'react';
import "../css/Project.css";
// ------image---------
import bannerProject from "../assets/imageProjects/Banner_OurProjects_1920x600px.png";
import projectImg1 from "../assets/imageProjects/CMT_CarvingCarpet.png";
import projectImg2 from "../assets/imageProjects/PrivateJet_3.png";
import projectImg3 from "../assets/imageProjects/Luxury Yacht.png";
import imgBottom1 from "../assets/imageProjects/HowWeWork_Image-03.png";
import imgBottom2 from "../assets/imageProjects/HowWeWork_Image-02.png";
import LoadingPage from '../components/LoadingPage';



function Projects() {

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
                <div className='Projects'>
                    <section className='contenProjectTop'>
                        <div className="containerProjectTop">
                            <div className="contentProjectTopBanner">
                                <img src={bannerProject} alt="" />
                            </div>
                            <div className='detailTopProject'>
                                <div className='detailTop'>
                                    <p className='textfrist'>At The Carpet Maker, we understand that our creations are more than just carpets; <br />
                                        they are works of art transformed.
                                    </p>
                                    <p className='textseccond'>At The Carpet Maker, we understand that our creations are <br /> more than just carpets;
                                        they are works of art transformed.</p>
                                </div>
                                <hr />
                                <div className='detailTop'>
                                    <p className='textfrist'>We strive to channel the essence of the artist’s soul through the beauty and <br />
                                        craftsmanship of our carpets. Whether you’re looking for traditional or contemporary styles, <br />
                                        transitional area rugs, stair carpets, patterned carpets, indoor/outdoor carpets, wall-to-wall carpets, <br />
                                        luxury carpets, or hypoallergenic carpets, The Carpet Maker is your answer for reliable and <br />
                                        professional bespoke floor textile manufacturing.
                                    </p>
                                    <p className='textseccond'>We strive to channel the essence of the artist’s soul through the beauty and
                                        craftsmanship of our carpets. Whether you’re looking for traditional or contemporary styles,
                                        transitional area rugs, stair carpets, patterned carpets, indoor/outdoor carpets, wall-to-wall carpets,
                                        luxury carpets, or hypoallergenic carpets, The Carpet Maker is your answer for reliable and
                                        professional bespoke floor textile manufacturing.
                                    </p>
                                </div>
                                <div className="titleTopdetail">
                                    <h1>Comprehensive Range for Diverse Needs</h1>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section className='contentProjectMid'>
                        <div className='containerProjectMid'>
                            <div>
                                <p className='textfrist'>Our product range is comprehensive and diverse, providing a wide range of needs and preferences. <br />
                                    We serve a diverse customer base drawn from residential, hospitality, luxury retails, and leisure <br />
                                    sectors, including private yachts, jets, and automobiles.
                                </p>
                                <p className='textseccond'>Our product range is comprehensive and diverse, providing a wide range of needs and preferences.
                                    We serve a diverse customer base drawn from residential, hospitality, luxury retails, and leisure sectors, including private yachts, jets, and automobiles.
                                </p>
                            </div>
                            <div className="gridContentProjectMid">
                                <div>
                                    <img src={projectImg1} alt="" />
                                </div>
                                <div>
                                    <img src={projectImg2} alt="" />
                                </div>
                                <div>
                                    <img src={projectImg3} alt="" />
                                </div>
                            </div>
                        </div>
                    </section>
                    <section className='contentProjectBottom'>
                        <div className="containerProjectBottom">
                            <div className='detailProjectBottomTop'>
                                <div className='textDetailProjectBottom'>
                                    <h1>If You Can Imagine It, <br /> We Can Make It</h1>
                                    <br />
                                    <p>
                                        If you can imagine it, we can make it. The Carpet Maker team is ready to guide you through every step of your carpet journey, from concept to creation. Whether you’re looking to create a high-quality bespoke carpet from your own concept or seeking a carpet mill to produce your new collections, we are here to bring your vision to life.
                                    </p>
                                </div>
                                <div>
                                    <img src={imgBottom1} alt="" />
                                </div>
                            </div>
                            <div className='detailProjectBottomBot'>
                                <div>
                                    <img src={imgBottom2} alt="" />
                                </div>
                                <div className='textDetailProjectBottom'>
                                    <h1>Let’s Start Your Project</h1>
                                    <br />
                                    <p>We are eager to jump-start a project with you. Contact us today to discuss your ideas and requirements. Whether it’s a unique design for your home or a collection for your business, The Carpet Maker is here to turn your vision into reality.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            )}
        </>
    )
}

export default Projects