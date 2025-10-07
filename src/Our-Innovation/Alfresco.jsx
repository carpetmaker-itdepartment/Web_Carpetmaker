import React, { useEffect, useState } from 'react';
import "../css/Alfresco.css";
import Headband from "../assets/imageAlfresco/Alfresco_Head-Banner_1920x600px.png";
import simulate from "../assets/imageAlfresco/Alfresco_Sky_Carpet_Simulate.png";
import alfrescoList from "../assets/imageAlfresco/Alfresco_Properties.png";
import imgCustomALF from "../assets/imageAlfresco/Alfresco_SaleKitCarpet_H1200.png";
import alfrescoColor from "../assets/imageAlfresco/Alfresco_Colors.png";
import LoadingPage from '../components/LoadingPage';




function Alfresco() {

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
                <div className='alfresco'>
                    <section className='sectionALFTop'>
                        <div className='containerALFTop'>
                            <div>
                                <img className='w-100' src={Headband} alt="" />
                            </div>
                            <div className="containerALFTextTop">
                                <div className=' my-5'>
                                    <h1>OUTDOOR LIVING IS THE NEW LUXURY</h1>
                                    <p>Even a small outdoor living space can add value to your home and improve your overall health</p>
                                </div>
                                <hr />
                                <div className=' my-5'>
                                    <h1>Premium Acrylic, Ultimate Durability</h1>
                                    <br />
                                    <p>
                                        Our Alfresco<label>™</label> Collection offers high-quality indoor and outdoor carpets crafted from premium acrylic with UV <br />
                                        protection. This unique combination provides exceptional durability whether it’s wet, cold, or hot making our <br />
                                        carpets resistant to extreme elements and abrasion.
                                    </p>
                                </div>
                                <div className='boxImageTextALFTop'>
                                    <div>
                                        <img src={simulate} alt="" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section className='sectionALFMid'>
                        <div>
                            <img className='w-100' src={alfrescoList} alt="" />
                        </div>
                        <div className="containerALFMid">
                            <div className='customDesignALF'>
                                <div className='flexCustomDesign'>
                                    <div className=' textCustomALF'>
                                        <h1>Customizable Designs</h1>
                                        <p>
                                            Available in any design and size, our Alfresco<label>™</label> <br />
                                            carpets offer versatility to suit any space. Choose <br />
                                            from our selection of 56 colors to create a carpet <br />
                                            that perfectly complements your environment.
                                        </p>
                                    </div>
                                    <div className='boxImgCustomALF'>
                                        <img src={imgCustomALF} alt="" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div>
                            <img className='w-100' src={alfrescoColor} alt="" />
                        </div>
                    </section>
                    <section className='sectionALFBottom'>
                        <div>
                            <h1>Experience the Alfresco<label>™</label> Difference</h1>
                            <p>
                                Discover the Alfresco<label>™</label> Collection and elevate your indoor and outdoor spaces <br />
                                with carpets that are as durable as they are stylish.
                            </p>
                        </div>
                    </section>
                </div>
            )}
        </>
    )
}

export default Alfresco