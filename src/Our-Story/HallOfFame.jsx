import React, { useEffect, useState } from 'react';
import "../css/HallOfFane.css";
import bannerHall from "../assets/imageHallofFame/HallofFame_Head-Banner_1920x600px-2.png";
import wecare from "../assets/imageHallofFame/WeCare_OurQuality.png";
import prime from "../assets/imageHallofFame/Group 222.png";
import thaitust from "../assets/imageHallofFameEdit/Thailand_Trust_Mark__Thailands_Brand.png";
import sme from "../assets/imageHallofFameEdit/SME_new.png";
import sgs from "../assets/imageHallofFameEdit/hall-frame-3.png";
import imo from "../assets/imageHallofFameEdit/hall-frame-7.png";
import wordMaket from "../assets/imageHallofFameEdit/world-market-two.png";
import tiff from "../assets/imageHallofFameEdit/hall-frame-8.png";
import ecommic from "../assets/imageHallofFameEdit/2018_สวทช.png";
import bio from "../assets/imageHallofFameEdit/2021_BioPitch.png";
import wecareGreen from "../assets/imageHallofFame/WeCare_AquaticGreen_DMark.png";
import demark from "../assets/imageHallofFame/hall-frame-6.png";
import ourWord from "../assets/imageHallofFame/WeCare_OurWorld.png";
import greenLabel from "../assets/imageHallofFame/Green_Label_Plus.png";
import carbon from "../assets/imageHallofFame/hall-frame-4.png";
import greenIndusty from "../assets/imageHallofFame/Green_industry_logo.png";
import wecareEmp from "../assets/imageHallofFame/WeCare_CMT_Employee.png";
import labour from "../assets/imageHallofFame/OK_2018-2020-THAI_LABOUR__TLS_-8001-2010-Certificate_1.png";
import grove2014 from "../assets/imageHallofFame/2014_ good governance.png";
import KKcc from "../assets/imageHallofFame/2023_KKCC Award.png";
import skillDev from "../assets/imageHallofFame/Group 192.png";
import K2023 from "../assets/imageHallofFame/2023_ประกันสังคม.png";
import aso from "../assets/imageHallofFame/2010_กรมควบคุมโรค.png";
import K2010 from "../assets/imageHallofFame/2010_พัฒนาสังคม.png";
import LoadingPage from '../components/LoadingPage';
import globle from "../assets/imageHallofFame/global-recycled.png";




function HallOfFame() {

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
                <div className='halloffame'>
                    <section className='contentHallTop'>
                        <div className='containerHallTop'>
                            <div>
                                <img src={bannerHall} alt="" />
                            </div>
                            <div>
                                <p>On our journey in carpets and rugs production, The Carpet Maker has been honored with numerous awards and <br />
                                    certifications at both domestic and international levels. These achievements reflect our dedication to excellence and our <br />
                                    commitment to continuous improvement in our products and services.
                                </p>
                            </div>
                            <hr />
                        </div>
                    </section>
                    <section className='sectionContent1'>
                        <div className='containerSectionContent1'>
                            <div>
                                <img src={wecare} alt="" />
                            </div>
                            <div className='textDetailHall'>
                                <h1>We Care About Quality</h1>
                                <br />
                                <p className='textHallfrist'>The Carpet Maker is dedicated to developing quality and <br />
                                    creating new innovations for our customers, and we work <br />
                                    hard to ensure that we are certified both domestically <br />
                                    and internationally.
                                </p>
                                <p className='textHallsecon'>
                                    The Carpet Maker is dedicated to developing quality and
                                    creating new innovations for our customers, and we work
                                    hard to ensure that we are certified both domestically
                                    and internationally.
                                </p>
                            </div>
                        </div>
                    </section>
                    <section className='sectionContent2'>
                        <div className="containerSectionContent2">
                            <div className='contentPrime'>
                                <div className='boxImageHall'>
                                    <img src={prime} alt="" />
                                </div>
                                <div className='boxTextHall'>
                                    <h1>Prime Minister’s Export Awards <br />
                                        1998, 2002, 2017, 2023
                                    </h1>
                                    <p>The PM Export Awards recognize excellence in entrepreneurship and international trade. <br />
                                        We are honored to have received multiple accolades, including the Prime Minister’s Export Award for Distinctive <br />
                                        Thai-owned design. In 2023, we proudly received the Best BCG Exporter award, reflecting our commitment to <br />
                                        sustainable practices within the Bio-Circular-Green (BCG) economy model.
                                    </p>
                                </div>
                            </div>
                            <div className='contentAward'>
                                <div className='containerAward'>
                                    <div className="boxImageHallofFame">
                                        <img src={thaitust} alt="" />
                                    </div>
                                    <div>
                                        <h1>Thailand Trust Mark</h1>
                                        <p>Thailand Trust Mark represents high-quality exports, and is a <br />
                                            symbol of excellence and trusted quality, <br />
                                            adding distinctive value to Thai products and services.
                                        </p>
                                    </div>
                                </div>
                                <div className='containerAward'>
                                    <div className="boxImageHallofFame">
                                        <img src={sme} alt="" />
                                    </div>
                                    <div>
                                        <h1>Industry Award 2018</h1>
                                        <p>
                                            This prestigious recognition celebrates our achievements as an <br />
                                            SMEs, highlighting our role in pioneering entrepreneurship and <br />
                                            creative leadership.
                                        </p>
                                    </div>
                                </div>
                                <div className='containerAward'>
                                    <div className="boxImageHallofFame">
                                        <img src={sgs} alt="" />
                                    </div>
                                    <div>
                                        <h1>ISO 9001; 2015 System Certification</h1>
                                        <p>
                                            The Carpet Maker manufacturer has been certified by SGS for <br />
                                            ISO 9001, demonstrating our adherence to internationally <br />
                                            recognized quality management principles.
                                        </p>
                                    </div>
                                </div>
                                <div className='containerAward'>
                                    <div className="boxImageHallofFame">
                                        <img src={imo} alt="" />
                                    </div>
                                    <div>
                                        <h1>IMO-International Maritime Organization</h1>
                                        <p>
                                            Our Wool product is certified by IMO-International Code for <br />
                                            Application of Fire Test Procedure 2010, <br />
                                            ensuring its safety standards.
                                        </p>
                                    </div>
                                </div>
                                <div className='containerAward'>
                                    <div className="boxImageHallofFame">
                                        <img src={wordMaket} alt="" />
                                    </div>
                                    <div>
                                        <h1>World Market Center (WMCLV)</h1>
                                        <p>
                                            Our participation in the global arena, such as the World Market Center <br />
                                            Las Vegas, underscores our dedication to showcasing our potential <br />
                                            and engaging with the international community.
                                        </p>
                                    </div>
                                </div>
                                <div className='containerAward'>
                                    <div className="boxImageHallofFame">
                                        <img src={tiff} alt="" />
                                    </div>
                                    <div>
                                        <h1>TIFF 2005 Export Awards </h1>
                                        <p>
                                            Thailand International Furniture Fair (TIFF) is the most comprehensive <br />
                                            furniture exposition ever staged in Thailand. In 2005, our rug won TIFF <br />
                                            2005 Export Awards for Best New Classic Accessory.
                                        </p>
                                    </div>
                                </div>
                                <div className='containerAward'>
                                    <div className="boxImageHallofFame">
                                        <img src={ecommic} alt="" />
                                    </div>
                                    <div>
                                        <h1>Economic Development Award</h1>
                                        <p>
                                            Received a plaque as a leader in the tangible commercial <br />
                                            application of scientific and technological knowledge from the <br />
                                            Ministry of Science and Technology 2018.
                                        </p>
                                    </div>
                                </div>
                                <div className='containerAward'>
                                    <div className="boxImageHallofFame">
                                        <img src={bio} alt="" />
                                    </div>
                                    <div>
                                        <h1>Bio Pitch & Partner 2021</h1>
                                        <p>
                                            This accolade reflects our innovation in the Bio Asia Pacific <br />
                                            sector, particularly in healthcare technology and innovation.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <hr />
                    </section>
                    <section className='sectionContent3'>
                        <div className='containerSectionContent3'>
                            <div className='textDetailHall2'>
                                <h1>We Care About <br />
                                    The Beauty of Design
                                </h1>
                            </div>
                            <div>
                                <img src={wecareGreen} alt="" />
                            </div>
                        </div>
                    </section>
                    <section className='sectionContent4'>
                        <div className="containerSectionContent4">
                            <div className='detailContent4'>
                                <h1>In addition to our role <br /> in developing quality, <br /> our company also <br /> focuses on beauty to <br /> create limitless <br /> aesthetics.</h1>
                            </div>
                            <div className='contentDemark'>
                                <div className="boxImgContent4">
                                    <img src={demark} alt="" />
                                </div>
                                <div className='textContent4'>
                                    <h1>Design Excellence Award (DEmark)</h1>
                                    <p>This award, given by the Department of International Trade Promotion (DITP), <br />
                                        recognizes outstanding product design, supported by the Japan Industrial Design <br />
                                        Promotion Organization (JIDPO) and the Japan External Trade Organization (JETRO <br />
                                        Bangkok) Our Outdoor Carpets received the DEmark award in 2010 and 2011.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <hr />
                    </section>
                    <section className='sectionContent1'>
                        <div className='containerSectionContent1'>
                            <div>
                                <img src={ourWord} alt="" />
                            </div>
                            <div className='textDetailHall'>
                                <h1>We Care About Our World</h1>
                                <p>
                                    More than focusing on quality and beauty, we are also aware
                                    of the importance of the environment. We work hard and
                                    consistently to maintain the sustainability of our world.
                                </p>
                            </div>
                        </div>
                    </section>
                    <section className='sectionContent2'>
                        <div className="containerSectionContent2">
                            <div className='contentAward'>
                                <div className='containerAward'>
                                    <div className="boxImageHallofFame">
                                        <img src={greenLabel} alt="" />
                                    </div>
                                    <div>
                                        <h1 className=' fs-3'>CRI Green Label Plus</h1>
                                        <p>
                                            The Carpet and Rug Institute’s Green Label Indoor Air Quality <br />
                                            Standard identifies our products as among the lowest VOC- <br />
                                            emitting products in the market. Our carpets meet the <br />
                                            requirements of the Green Label Plus program for 25XPredyed <br />
                                            Wool with SB Latex Backing.
                                        </p>
                                    </div>
                                </div>
                                <div className='containerAward'>
                                    <div className="boxImageHallofFame">
                                        <img src={carbon} alt="" />
                                    </div>
                                    <div>
                                        <h1 className=' fs-3'>Carbon Footprint Label </h1>
                                        <p>
                                            Sustainability is a core value at The Carpet Maker. Our carpet mill has <br />
                                            been verified by The Industrial Environment Institute of The Federation of <br />
                                            Thai Industries, meeting the TGO Guidance of Carbon Footprint Standard.
                                        </p>
                                    </div>
                                </div>
                                
                                {/* <div className='containerAward'>
                                    <div className="boxImageHallofFame">
                                        <img src={globle} alt="" style={{ height: "180px" }} />
                                    </div>
                                    <div>
                                        <h1 className=' fs-3'>Control Union Certifications B.V</h1>
                                        <p>
                                            This certification demonstrates that our products meet the <br />
                                            Global Recycled Standard (GRS) Version 4.0, ensuring that we <br />
                                            are actively contributing to the reduction of plastic waste and <br />
                                            the conservation of our planet’s oceans.
                                        </p>
                                    </div>
                                </div> */}
                            </div>
                            <div className='containerAward w-100'>
                                    <div className='boxImageHallofFame'>
                                        <img className='greenIndust' src={greenIndusty} alt="" />
                                    </div>
                                    <div>
                                        <h1 className=' fs-3'>Green Industry: Green Activities Level 2</h1>
                                        <p>
                                            We have been awarded the “Green Industry Level 2: Green <br />
                                            Activities” certification from the Ministry of Industry, <br />
                                            demonstrating our commitment to sustainable growth and <br />
                                            environmentally responsible development.
                                        </p>
                                    </div>
                                </div>
                        </div>
                        <hr />
                    </section>
                    <section className='sectionContent1'>
                        <div className='containerSectionContent1'>
                            <div className='textDetailHall wecareTeam'>
                                <h1>We Care About Our Team</h1>
                                <br />
                                <p>
                                    The ultimate sustainability is that our company  <br />
                                    values ​​the quality of life of all employees and is <br />
                                    always responsible for society.
                                </p>
                            </div>
                            <div className='boxWecareImg'>
                                <img className='wecareTeamImg' src={wecareEmp} alt="" />
                            </div>
                        </div>
                    </section>
                    <section className='sectionContent2'>
                        <div className="containerSectionContent2">
                            <div className='contentPrime'>
                                <div className='boxImageHall labour'>
                                    <img src={labour} alt="" />
                                </div>
                                <div className='boxTextHall'>
                                    <h1>
                                        Thai Labour Standards Corporate Social Responsibility of Thai Business <br />
                                        TLS 8001-2010 Certified by The Ministry of Labour
                                    </h1>
                                    <p>
                                        Recognized by the Ministry of Labour, this certification reflects our commitment to creating a socially responsible workplace, committing to <br />
                                        philosophy in doing business, respecting human rights, and encouraging personal development to employee’s quality of life.
                                    </p>
                                </div>
                            </div>
                            <div className='contentAward'>
                                <div className='containerAward'>
                                    <div className="boxImageHallofFame">
                                        <img src={grove2014} alt="" />
                                    </div>
                                    <div className=' mt-5'>
                                        <p>
                                            Managing the environment <br />
                                            according to the principles of good governance 2014
                                        </p>
                                    </div>
                                </div>
                                <div className='containerAward'>
                                    <div className="boxImageHallofFame">
                                        <img src={KKcc} alt="" />
                                    </div>
                                    <div className=' mt-5'>
                                        <p>
                                            KKCC Award 2023 <br />
                                            Contribute to local communities
                                        </p>
                                    </div>
                                </div>
                                <div className='containerAward'>
                                    <div className="boxImageHallofFame">
                                        <img src={skillDev} alt="" />
                                    </div>
                                    <div className=' mt-5'>
                                        <p>
                                            Labor Skill Development year 2014, 2015
                                        </p>
                                    </div>
                                </div>
                                <div className='containerAward'>
                                    <div className="boxImageHallofFame">
                                        <img src={K2023} alt="" />
                                    </div>
                                    <div className=' mt-5'>
                                        <p>
                                            Certificate of Honor from the Social Security Office 2023
                                        </p>
                                    </div>
                                </div>
                                <div className='containerAward'>
                                    <div className="boxImageHallofFame">
                                        <img src={aso} alt="" />
                                    </div>
                                    <div className=' mt-5'>
                                        <p>
                                            Certified with health control and care standards for employees <br />
                                            from the Department of Public Health 2010
                                        </p>
                                    </div>
                                </div>
                                <div className='containerAward'>
                                    <div className="boxImageHallofFame">
                                        <img src={K2010} alt="" />
                                    </div>
                                    <div className=' mt-5'>
                                        <p>
                                            Certify SMEs’ social responsibility towards the quality of life of <br />
                                            their personnel and communities year 2010
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                    <section className='contentBottomHall'>
                        <div className="containerContentBottomHall">
                            <div>
                                <p>Throughout our journey, our commitment to continuous improvement <br />
                                    is evident and every step is reflected in our philosophy.
                                </p>
                                <h1>“We measure success by our customers’ delight <br />
                                    and our employees’ quality of life.”
                                </h1>
                            </div>
                        </div>
                    </section>
                </div>
            )}
        </>
    )
}

export default HallOfFame