import React, { useEffect, useState } from 'react'
import "../css/OurInnovation.css";
import monsilk from "../assets/imageInnovation/Linksto_Monsilk.png";
import alfresco from "../assets/imageInnovation/Linksto_Alfresco.png";
import qvira from "../assets/imageInnovation/Linksto_Qvira.png";
import LoadingPage from '../components/LoadingPage';
import { Link } from 'react-router-dom';


function OurInnovation() {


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
                <div className='innovation'>
                    <section className='sectionInnovationTop'>
                        <div>
                            <p className='textinfirst'>The Carpet Maker has gained a reputation as the most reliable high-end bespoke carpet manufacturer. <br />
                                With more than 3 decades of experience, we know how to cover a floor. At The Carpet Maker, we’re not just <br />
                                known for our exceptional craftsmanship; we’re also at the forefront of carpet innovation, constantly pushing <br />
                                the boundaries of what’s possible.
                            </p>
                            <p className='textinsecon'>
                                The Carpet Maker has gained a reputation as the most reliable high-end bespoke carpet manufacturer.
                                With more than 3 decades of experience, we know how to cover a floor. At The Carpet Maker, we’re not just
                                known for our exceptional craftsmanship; we’re also at the forefront of carpet innovation, constantly pushing
                                the boundaries of what’s possible.
                            </p>
                        </div>
                        <hr />
                        <div>
                            <h3>Our innovative approach is evident in our materials and techniques, including</h3>
                        </div>
                    </section>
                    <section className='sectionInnovationBottom'>
                        <div className="contianerGrid">
                            <div className='contentImgTextinnovation'>
                                <div>
                                    <h1>MONSILK<label>™</label></h1>
                                    <p>Our revolutionary upcycling yarn <br />
                                        transforms plastic waste into <br />
                                        luxurious carpets, offering <br />
                                        unparalleled softness and durability <br />
                                        while reducing environmental impact.
                                    </p>
                                </div>
                                <Link to="/OurInnovation/Monsilk" className='boxImgInnovation'>
                                    <img src={monsilk} alt="" />
                                </Link>
                            </div>
                            <div className='contentImgTextinnovation'>
                                <div>
                                    <h1>Alfresco<label>™</label></h1>
                                    <p>
                                        Designed for outdoor spaces, our <br />
                                        Alfresco range combines style with <br />
                                        weather-resistant performance, <br />
                                        ensuring your carpets look great in any setting.
                                    </p>
                                </div>
                                <Link to="/OurInnovation/Alfresco" className='boxImgInnovation'>
                                    <img src={alfresco} alt="" />
                                </Link>
                            </div>
                            <div className='contentImgTextinnovation'>
                                <div>
                                    <h1>QVIRA</h1>
                                    <p>
                                        Meticulously handcrafted by skilled <br />
                                        artisans, our QVIRA carpets blend <br />
                                        traditional techniques with modern <br />
                                        design, creating truly unique and <br />
                                        exquisite pieces.
                                    </p>
                                </div>
                                <Link to="/OurInnovation/Qvira" className='boxImgInnovation'>
                                    <img src={qvira} alt="" />
                                </Link>
                            </div>
                        </div>
                    </section>
                    <section className='sectionFooterInnovation'>
                        <div>
                            <h1>With MONSILK<label>™</label>, Alfresco<label>™</label>, and QVIRA,</h1>
                            <p>we’re committed to offering our customers the best in quality, sustainability, and innovation.</p>
                        </div>
                    </section>
                </div>
            )}
        </>
    )
}

export default OurInnovation