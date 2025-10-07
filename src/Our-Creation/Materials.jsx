import React, { useEffect, useState } from 'react';
import "../css/Materials.css";
import bannerhead from "../assets/imageMaterials/Banner_OurHeritage-2_1920x600px (2).png";
import materialsOverall from "../assets/imageMaterials/Material_overall-light.png";
import Wool from "../assets/imageMaterials/Wool-1.png";
import Slik from "../assets/imageMaterials/Silk.png";
import cotton from "../assets/imageMaterials/Cotton.png";
import linen from "../assets/imageMaterials/linen-1.png";
import tencel from "../assets/imageMaterials/tencel-1.png";
import bamboo from "../assets/imageMaterials/Bamboo.png";
import sisal from "../assets/imageMaterials/Sisal.png";
import alfresco from "../assets/imageMaterials/Alfresco.png";
import nylon from "../assets/imageMaterials/Nylon-1.png";
import kSilk from "../assets/imageMaterials/K-Silk.png";
import upcycling from "../assets/imageMaterials/Upcycling.png";
import LoadingPage from '../components/LoadingPage';



function Materials() {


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
                <div className='Materials'>
                    <section className='contentMaterials'>
                        <div className="containerMaterials">
                            <div className="materialsBanner">
                                <img className='w-100' src={bannerhead} alt="" />
                            </div>
                            <div className="materialsDetailtop">
                                <p>
                                    At The Carpet Maker, we make design dreams reality through our extensive production expertise and limitless <br />
                                    color options. Our diverse range of materials, including those sourced from animals, plants, and synthetics, <br />
                                    expands the possibilities for carpet creation beyond that of our competitors.
                                </p>
                                <br />
                                <p>
                                    Partnering with us offers the advantage of unparalleled flexibility to fulfill all your specifications. We empower our <br />
                                    customers to customize every detail, starting with our wide selection of materials.
                                </p>
                            </div>
                            <hr />
                            <div className="boxMaterialsOverAll">
                                <img className='w-100' src={materialsOverall} alt="" />
                            </div>
                            <div className="animalMade">
                                <h1>Animal-Made Materials</h1>
                            </div>
                            <div className="containerBoxImageText">
                                <div className="boxImageTextMaterials">
                                    <img className='w-100' src={Wool} alt="" />
                                    <div>
                                        <h1>Wool</h1>
                                        <p>
                                            Our primary animal material is wool, the most commonly used fabric in carpet manufacturing. Sourced sustainably from sheep raised in spacious countryside environments, our wool is perfect for heavy-duty usage. Additionally, it is natural, renewable, and biodegradable.
                                        </p>
                                    </div>
                                </div>
                                <div className="boxImageTextMaterials reverFlex">
                                    <div className='textRigth'>
                                        <h1>Silk</h1>
                                        <p >
                                            in Thailand’s renowned silk-producing region, The Carpet Maker is synonymous with the world-famous Thai silk. Beyond its luxurious feel, silk offers numerous benefits: strong mold resistance, no static electricity buildup, and natural durability.
                                        </p>
                                    </div>
                                    <img className='w-100' src={Slik} alt="" />
                                </div>
                            </div>
                            <hr />
                            <div className="animalMade">
                                <h1>Plant-Made Materials</h1>
                            </div>
                            <div className="containerBoxImageText">
                                <div className="boxImageTextMaterials">
                                    <img className='w-100' src={cotton} alt="" />
                                    <div>
                                        <h1>Cotton</h1>
                                        <p>
                                            Cotton is a beloved choice for textile products, constituting 80% of clothing due to its softness and comfort. Its plant attributes allow it to absorb up to 27 times its weight in water, making it ideal for bathroom rugs that require frequent machine washing.
                                        </p>
                                    </div>
                                </div>
                                <div className="boxImageTextMaterials reverFlex">
                                    <div className='textRigth'>
                                        <h1>Linen</h1>
                                        <p>
                                            Linen, originating from flax, is among the earliest fibers used in carpet manufacturing, with records dating back to the Mesopotamian era. This easily dyed material absorbs large amounts of liquids and offers a dry, cool feel, making it ideal for hot climates.
                                        </p>
                                    </div>
                                    <img className='w-100' src={linen} alt="" />
                                </div>
                                <div className="boxImageTextMaterials">
                                    <img className='w-100' src={tencel} alt="" />
                                    <div>
                                        <h1>Tencel</h1>
                                        <p>
                                            The most environmentally-friendly material, Tencel (also known as lyocell), was developed by the Tencel fabric company and earned the “European Award for the Environment” for its 100% natural and biodegradable properties. Derived from decomposed tree farm wood pulp, Tencel is lightweight, softer than cotton, and highly mold-resistant, offering a dry and breathable feel.
                                        </p>
                                    </div>
                                </div>
                                <div className="boxImageTextMaterials reverFlex">
                                    <div className='textRigth'>
                                        <h1>Bamboo/Fine Bamboo</h1>
                                        <p>
                                            One of our finest plant fibers is bamboo, known for its prolific and renewable nature due to its rapid growth without the use of chemical fertilizers. It offers an incredibly soft touch akin to silk and shares silk’s elegant, shiny appearance.
                                        </p>
                                    </div>
                                    <img className='w-100' src={bamboo} alt="" />
                                </div>
                                <div className="boxImageTextMaterials">
                                    <img className='w-100' src={sisal} alt="" />
                                    <div>
                                        <h1>Sisal</h1>
                                        <p>
                                            A unique and durable natural material, Sisal creates a carpet with a natural look. The fibers are made from plants that grow in warm climates. Sisal are durable and have the properties to withstand heavy use in any environment.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <hr />
                            <div className="animalMade">
                                <h1>Man-Made Materials</h1>
                            </div>
                            <div className="containerBoxImageText">
                                <div className="boxImageTextMaterials">
                                    <img className='w-100' src={alfresco} alt="" />
                                    <div>
                                        <h1>Alfresco<label>™</label></h1>
                                        <p>
                                            High quality Indoor & Outdoor carpet with the special properties of Premium Acrylic, giving durability to battle the extreme elements, whether wet, cold or hot. Premium Acrylic with UV protection is also resistant to abrasion. Alfresco™ Indoor & Outdoor Carpets are available in any design or size, with a choice of 56 colors. <br />
                                            • Excellent Color Fastness to Sunlight for prolonged new look <br />
                                            • Resistant to Weathering for lasting strength and durability <br />
                                            • Resistant to Mechanical Abrasion <br />
                                            • Color Fastness to Action of Acid / Alkali for protection against chemicals <br />
                                            • 100% Non-Toxic in accordance with International Standards.
                                        </p>
                                    </div>
                                </div>
                                <div className="boxImageTextMaterials reverFlex">
                                    <div className='textRigth'>
                                        <h1>Nylon</h1>
                                        <p>
                                            Another common synthetic fiber is nylon, prized for its durability and ability to retain its shape even under heavy foot traffic. Ideal for high-traffic carpeted areas, nylon resists abrasion and is unaffected by mold or mildew.
                                        </p>
                                    </div>
                                    <img className='w-100' src={nylon} alt="" />
                                </div>
                                <div className="boxImageTextMaterials">
                                    <img className='w-100' src={kSilk} alt="" />
                                    <div>
                                        <h1>K-Silk</h1>
                                        <p>
                                            Innovating alongside the natural silkmaking process, The Carpet Maker introduced “K-Silk,” a 100% synthetic silk-like yarn. This advancement combines the benefits of synthetic fibers with the beauty of natural silk, showing care for silkworms while maintaining quality
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <hr />
                            <div className="boxContentBottom">
                                <div className="boxTitleContentBottom">
                                    <h1>Upcycling Materials</h1>
                                </div>
                                <div className="boxImageContentBottom">
                                    <img className='w-100' src={upcycling} alt="" />
                                </div>
                                <div className='boxTextfooterBottom'>
                                    <h1>MONSILK<label>™</label></h1>
                                    <p className='textMatfirst'>
                                        One of our next-in-class innovations that turns plastic waste into a carpet <br />
                                        masterpiece. MONSILK<label>™</label> carpet is made from 100% upcycled polyester from plastic <br />
                                        bottles. Thanks to the upcycling materials, MONSILK<label>™</label> Upcycling helps clean up the <br />
                                        planet without sacrificing luxury, craftsmanship, exquisite quality, creativity, and the <br />
                                        possibility to bring all design imaginations to life.
                                    </p>
                                    <p className='textMatsecon'>
                                        One of our next-in-class innovations that turns plastic waste into a carpet
                                        masterpiece. MONSILK<label>™</label> carpet is made from 100% upcycled polyester from plastic
                                        bottles. Thanks to the upcycling materials, MONSILK<label>™</label> Upcycling helps clean up the
                                        planet without sacrificing luxury, craftsmanship, exquisite quality, creativity, and the
                                        possibility to bring all design imaginations to life.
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

export default Materials