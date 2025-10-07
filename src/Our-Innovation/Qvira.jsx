import React, { useEffect, useState } from 'react';
import "../css/Qvira.css";
import bannerHead from "../assets/imageQivira/Qvira_Head-Banner_1920x600px.png";
import qviraCarpet from "../assets/imageQivira/Qvira_Carpet.png";
import list1 from "../assets/imageQivira/Qvira_Antiviral.png";
import list2 from "../assets/imageQivira/Qvira_NanoZinc.png";
import list3 from "../assets/imageQivira/Qvira_NonToxic.png";
import qviraBottom1 from "../assets/imageQivira/Nelson_MSL_SGS_Certification_Sheet.png";
import qviraBottom2 from "../assets/imageQivira/SGS_Antifungal_Certification_Sheet.png";
import qviraBottom3 from "../assets/imageQivira/THTI_150washes_Certification_Sheet.png";
import gridlist1 from "../assets/imageQivira/standard-100-by-oeko-tex-logo-vector.png";
import gridlist2 from "../assets/imageQivira/REACH.png";
import gridlist3 from "../assets/imageQivira/ACTA.png";
import videoQvira from "../assets/videos/VDO Qvira Carpet.mp4";
import LoadingPage from '../components/LoadingPage';
import play from "../assets/videos/Qvira VDO Cover.png";




function Qvira() {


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
                <div className='qvira'>
                    <section className='qviraHero'>
                        <div className="containerBannerHero">
                            <img className='w-100' src={bannerHead} alt="" />
                        </div>
                    </section>
                    <section className='sectionQviraTop'>
                        <div>
                            <h1>QVIRA Anti-Microbial Yarn</h1>
                            <p>SMART PROTECTION WITH ZINC ION TECHNOLOGY</p>
                        </div>
                        <hr />
                        <div className='introducingQvira'>
                            <div className='containerInroducing'>
                                <div className='boxImgIntroducing'>
                                    <img src={qviraCarpet} alt="" />
                                </div>
                                <div className='textIntroducing'>
                                    <h1>Introducing QVIRA,</h1>
                                    <p>an innovative yarn</p>
                                    <p>
                                        that provides a revolutionary solution to combatting viruses and bacteria. Leveraging <span>Zinc Ion Technology, QVIRA</span> inhibits up to 99% of coronaviruses. This smart yarn contains positive ions that disrupt the virus’s protein spikes, rendering them inactive and preventing replication. Not only is it effective against various coronavirus variants, but <span>QVIRA</span> also targets bacteria, fungi, and odors, making it a versatile and essential addition to any space.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section className='sectionQviraMid'>
                        <div className='titleQvira'>
                            <h1>QVIRA Features</h1>
                        </div>
                        <div className='contentList'>
                            <div className='boxContentQviraMid'>
                                <div className='boxImgQiviraMid'>
                                    <img src={list1} alt="" />
                                </div>
                                <div className='boxTextQviraMid'>
                                    <h1>Rapid Action</h1>
                                    <p>
                                        QVIRA inactivates 70% of coronavirus <br /> on contact and achieves 99% <br />
                                        inactivation within 10 minutes.
                                    </p>
                                </div>
                            </div>
                            <div className='boxContentQviraMid'>
                                <div className='boxImgQiviraMid'>
                                    <img src={list2} alt="" />
                                </div>
                                <div className='boxTextQviraMid'>
                                    <h1>Durable Integration</h1>
                                    <p>
                                        Unlike other antiviral technologies <br />
                                        that rely on chemical coatings, QVIRA <br />
                                        blends its active ingredients into the <br />
                                        fiber itself. This ensures that the yarn <br />
                                        remains effective even after 150 <br />
                                        washes, outlasting many chemically <br />
                                        coated products.
                                    </p>
                                </div>
                            </div>
                            <div className='boxContentQviraMid'>
                                <div className='boxImgQiviraMid'>
                                    <img src={list3} alt="" />
                                </div>
                                <div className='boxTextQviraMid'>
                                    <h1>Non-Toxic Safety</h1>
                                    <p>
                                        QVIRA is non-toxic, ensuring it is safe <br />
                                        for babies and toddlers. Its safety and <br />
                                        effectiveness make it ideal for use in a <br />
                                        variety of environments, from <br />
                                        residential homes to high-traffic <br />
                                        public areas.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section className='sectionQviraBottom'>
                        <div className="containerQviraBottom">
                            <div className='titleQviraBottom'>
                                <h1>Certifications</h1>
                            </div>
                            <div className="qviraBottomlist">
                                <div className='imgQvira d-flex w-100 '>
                                    <img src={qviraBottom1} alt="" />
                                </div>
                                <div className='boxtextQviraBottom'>
                                    <h1>ISO 18184 Certification</h1>
                                    <br />
                                    <p>QVIRA’s antiviral activity has been rigorously <br />
                                        tested and certified by NELSON LABS USA, <br />
                                        MSL UK and SGS Hong Kong demonstrating <br />
                                        up to 99.37% effectiveness against Human <br />
                                        Coronavirus.</p>
                                </div>
                            </div>
                            <div className="qviraBottomlist qviraBottomlistCenter">
                                <div className='boxtextQviraBottomList'>
                                    <h1>SGS Anti-Fungal Certification</h1>
                                    <br />
                                    <p>
                                        QVIRA achieved a Grade 0 (No Growth) for <br />
                                        various fungi, including Aspergillus brasiliensis <br />
                                        and Penicillium funiculosum.
                                    </p>
                                </div>
                                <div className='imgQvira d-flex w-100 '>
                                    <img src={qviraBottom2} alt="" />
                                </div>
                            </div>
                            <div className="qviraBottomlist">
                                <div className='imgQvira d-flex w-100'>
                                    <img src={qviraBottom3} alt="" />
                                </div>
                                <div className='boxtextQviraBottom'>
                                    <h1>Effective after 150 washes</h1>
                                    <br />
                                    <p>
                                        99.9% bacteria inhibition, effective after 150 <br />
                                        washes. Certified by THTI (Thailand Textile Institute)
                                    </p>
                                </div>
                            </div>
                            <div className="qviraBottomGridList">
                                <div className="gridList">
                                    <div>
                                        <img src={gridlist1} alt="" />
                                    </div>
                                    <div>
                                        <h1>OEKO-TEX Standard 100</h1>
                                        <br />
                                        <p>
                                            Certified as non-toxic and safe, QVIRA <br />
                                            meets the stringent safety standards of <br />
                                            the OEKO-TEX® association, ensuring it <br />
                                            poses no harm to babies and toddlers.
                                        </p>
                                    </div>
                                </div>
                                <div className="gridList">
                                    <div>
                                        <img src={gridlist2} alt="" />
                                    </div>
                                    <div>
                                        <h1>REACH SVHC Certified</h1>
                                        <br />
                                        <p>
                                            Registration, Evaluation and Authorization of <br />
                                            Chemical Substances, provides assurance <br />
                                            that a product has been reviewed by a third <br />
                                            party and offers traceability of compliance.
                                        </p>
                                    </div>
                                </div>
                                <div className="gridList">
                                    <div>
                                        <img src={gridlist3} alt="" />
                                    </div>
                                    <div>
                                        <h1>Fully compliance with BPR legislation</h1>
                                        <br />
                                        <p>
                                            The Biocidal Products Regulation <br />
                                            introduces harmonized rules for <br />
                                            authorization of active substances and <br />
                                            biocidal products on the EU/EEA market.
                                        </p>
                                    </div>
                                </div>
                            </div>
                            <div className="contentVideoBottom">
                                {!isPlaying && (
                                    <>
                                        <img src={play} alt="Cover" className="cover-image" />
                                        <button className="play-button" onClick={handlePlayQvira}>▶</button>
                                    </>
                                )}
                                <video width={1024} id='video' loop controls style={{ display: isPlaying ? 'block' : 'none' }}>
                                    <source src={videoQvira} type='video/mp4' />
                                </video>
                            </div>
                        </div>
                    </section>
                </div>
            )}
        </>
    )
}

export default Qvira