import React, { useEffect, useState } from 'react';
import "../css/AboutUs.css";
import bannerAbout from "../assets/imageAboutUs/AboutUs_Head-Banner_1920x600px.png";
import collection from "../assets/imageAboutUs/CMT_Collection6.1.png";
import redyarn from "../assets/imageAboutUs/CMT_AboutUs_RedYarn.png";
import carving from "../assets/imageAboutUs/CMT_AboutUs_Carving.png";
import painting from "../assets/imageAboutUs/CMT_AboutUs_Painting.png";
import monsilk from "../assets/imageAboutUs/AboutUs_CMT_Monsilk.png";
import aboutCarpet from "../assets/imageAboutUs/AboutUs_CMT_Carpet.png";
import outDoor from "../assets/imageAboutUs/CMT_AboutUs_Monsilk_Outdoor.png";
import LoadingPage from '../components/LoadingPage';
import { Link } from 'react-router-dom';





function AboutUs() {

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
                <div className='abouts'>
                    <section className='contentHallTop'>
                        <div className='containerHallTop'>
                            <div>
                                <img src={bannerAbout} alt="" />
                            </div>
                            <div>
                                <p>
                                    The Carpet Maker <br />
                                    is renowned as a premier high-end bespoke carpet <br />
                                    manufacturer, trusted for over three decades. Our commitment to excellence is <br />
                                    evident in every carpet we create, reflecting the rich cultural heritage and <br />
                                    expertise of the craftsmen of Northeastern Thailand.
                                </p>
                            </div>
                            <hr />
                        </div>
                    </section>
                    <section>
                        <div className="containerContentAbouUs">
                            <div className="contents5">
                                <div className="responSive cardImg2">
                                    <img className='card-img-left' src={collection} alt="" />
                                    <div className="card-body">
                                        <h5 className="card-title aboutUstitle">A Legacy of Excellence</h5>
                                        <p className="card-text">
                                            With a reputation built on quality and innovation, The Carpet Maker has been honored with prestigious awards such as the Prime Minister’s Export Awards, ISO 9001:2015 System Certification, and the Design Excellence Award (DEmark). We are also proud recipients of the Thailand Trust Mark and the IMO-TIFF 2005 International Export Awards, showcasing our dedication to excellence in craftsmanship and sustainability.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section className='contentProjectMid bg-white'>
                        <div className='containerAboutMid'>
                            <div>
                                <p className='fs-1 text-center crafInno'>
                                    Craftsmanship and Innovation
                                </p>
                            </div>
                            <div className="gridContentAboutsMid">
                                <div>
                                    <img src={redyarn} alt="" />
                                    <p className='textGridProjectMid mt-4'>
                                        Our carpets are crafted using the highest
                                        quality materials, including MONSILK™,
                                        wool, silk, and bamboo, ensuring
                                        exceptional durability and beauty.
                                    </p>
                                </div>
                                <div>
                                    <img src={carving} alt="" />
                                    <p className='textGridProjectMid mt-4'>
                                        We cater to a diverse clientele, from top
                                        fashion brands and residential settings to
                                        private yachts, jets, and even royal
                                        residences and palaces.
                                    </p>
                                </div>
                                <div>
                                    <img src={painting} alt="" />
                                    <p className='textGridProjectMid mt-4'>
                                        Our commitment to continuous
                                        improvement is reflected in every step of
                                        our process, ensuring that each carpet is
                                        a masterpiece of artistry and innovation.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section className='bgSectioAbout contentProjectBottom'>
                        <div className="containerProjectBottom">
                            <div className='aboutTextpading detailProjectBottomTop'>
                                <div>
                                    <h1>Our Commitment <br /> to Sustainability</h1>
                                    <p className='textAboutUscontents'>
                                        At The Carpet Maker, we measure our success
                                        by our customers’ delight and our employees’
                                        quality of life.
                                        This philosophy extends to our commitment to
                                        sustainability, exemplified by our innovative
                                        MONSILK™ technology. MONSILK™ is a
                                        revolutionary process that transforms plastic
                                        waste into luxurious carpets, embodying our
                                        dedication to conserving the beauty of our
                                        planet’s oceans.
                                    </p>
                                </div>
                                <div>
                                    <img src={monsilk} alt="" />
                                </div>
                            </div>
                            <div className='aboutTextpading detailProjectBottomBot'>
                                <div>
                                    <img src={aboutCarpet} alt="" />
                                </div>
                                <div>
                                    <h1>Our Products <br /> and Services</h1>
                                    <p className='textAboutUscontents'>
                                        We offer a wide range of products and services, including hand-tufted hand-woven, each a work of art that reflects the essence of the artist’s soul. Our Alfresco™ range provides high-quality indoor and outdoor carpets with special properties, designed to exceed your expectations in both design and imagination.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section>
                        <div className="containerContentAbouUs">
                            <div className="contents5">
                                <div className="detailGridabout">
                                    <div className="card-body">
                                        <h5 className="card-title aboutUstitle">We never stop <br /> developing our products.</h5>
                                        <p className="card-text">
                                            Introducing MONSILK Outdoor Carpets, the ideal solution for both indoor and outdoor flooring needs. Crafted with advanced upcycling innovation, these carpets are designed to withstand harsh conditions while providing luxurious comfort. They feature UV stabilization to resist fading, water repellency to keep it dry, and stain resistance for effortless maintenance.
                                        </p>
                                        <div>
                                            <Link to="/OurInnovation/Monsilk" className=' text-decoration-underline fs-4'>Read more</Link>
                                        </div>
                                    </div>
                                    <img className=' imageOurDoor' src={outDoor} alt="" />
                                </div>
                            </div>
                        </div>
                    </section>
                    <section className='contentBottomAbout'>
                        <div className="containerBottomAbout">
                            <div>
                                <h1>Join Us <br /> in Creating <br /> a Better Planet</h1>
                                <p>We are eager to collaborate with you on your next project, whether it’s creating a high-quality carpet for your leisure space, enhancing the luxury of your yacht, or refashioning your shop space with a bespoke carpet. Contact us today to start your journey with The Carpet Maker.</p>
                            </div>
                        </div>
                    </section>
                </div>
            )}
        </>
    )
}

export default AboutUs