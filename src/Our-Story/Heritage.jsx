import React, { useEffect, useState } from 'react';
import bannerHeritage from "../assets/imageHeritage/Banner_OurHeritage-2_1920x600px.png";
import Buiding from "../assets/imageHeritage/CMT_New_Building.webp";
import employee from "../assets/imageHeritage/employee_2.png";
import menufacring from "../assets/imageHeritage/Manufacturing_CMT.png";
import mul from "../assets/imageHeritage/Mul_0.png";
import mul2 from "../assets/imageHeritage/OurHeritage_Image-02_500x750px.png";
import mul3 from "../assets/imageHeritage/OurHeritage_Image-01.png";
import "../css/Heritage.css";
// import "../css/Responsive.css";
import LoadingPage from '../components/LoadingPage';


function Heritage() {

    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate a loading delay (e.g., fetching data)
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1000); // 3 seconds

        // Cleanup the timeout when component unmounts
        return () => clearTimeout(timer);
    }, []);


useEffect(() => {
  const elements = document.querySelectorAll(".animate-left, .animate-right");
  if (elements.length === 0) return; // ถ้าไม่มี element ให้หยุด

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target); // เล่นครั้งเดียว
      }
    });
  }, { threshold: 0.2 });

  elements.forEach((el) => observer.observe(el));

  return () => observer.disconnect();
}, [isLoading]); // ให้รันหลังจากโหลดเสร็จ


    return (
        <>
            {isLoading ? (
                <LoadingPage />
            ) : (
                <div>
                    <div className='heritage'>
                        <section className='contentHerTop'>
                            <div>
                                <img className='imgHeritageTop' src={bannerHeritage} alt="" />
                            </div>
                            <div className='textBoxHeritage'>
                                <p>The Carpet Maker is renowned as a leading creator of high-end bespoke carpets, <br /> trusted for over 30 years.</p>
                            </div>
                            <hr />
                            <div className='boxContentFounded'>
                                <div className='gridBoxContentsFound'>
                                    <div className='animate-left'>
                                        <img src={Buiding} alt="" />
                                    </div>
                                    <div className='heritageTextFound animate-right'>
                                        <h1>Founded in 1986</h1>
                                        <p> by Mr. Soonthorn Kraitrakul, our journey began
                                            with a profound admiration for the meticulous
                                            craftsmanship of Northeastern Thai villagers.&nbsp; &nbsp;
                                            Mr. Soonthorn Kraitrakul carefully selected a
                                            22-acre site in Ban Phai, Khon Kaen province
                                            to establish our first hand-tufted carpet
                                            factory, starting with just 7 dedicated workers.</p>
                                    </div>
                                </div>
                            </div>
                        </section>
                        <section className='detailHeritage'>
                            <div className='textvis'>
                                <p>Committed to eliminating the scourge of child labor</p>
                                <p>and exploitation in Thailand, The Carpet Maker aimed to provide a secure</p>
                                <p>and nurturing work environment for the underprivileged citizens</p>
                                <p>of the northeastern provinces.</p>
                            </div>
                            <div className='texthiden'>
                                <p>Committed to eliminating the scourge of child labor and exploitation in Thailand, The Carpet Maker aimed to provide a secure and nurturing work environment for the underprivileged citizens
                                    of the northeastern provinces.
                                </p>
                            </div>
                        </section>
                        <section className=''>
                            <div className="containerContentBottom">
                                <div className='topContent'>
                                    <div className='textTopContents'>
                                        <p>This initiative not only created a new avenue for local
                                            craftsmen but also halted the long-standing trend of
                                            rural workers migrating to Bangkok, enabling them to
                                            stay close to their families while contributing to the
                                            growth of a thriving industry in their homeland.
                                        </p>
                                        <br />
                                        <p>This transformation significantly uplifted their quality of
                                            life, offering them fulfilling local job opportunities that
                                            could sustain their families and allow them to remain
                                            rooted in their communities.
                                        </p>
                                    </div>
                                    <div>
                                        <img src={employee} alt="" />
                                    </div>
                                </div>
                                <div className='bottomContent'>
                                    <div>
                                        <img src={menufacring} alt="" />
                                    </div>
                                    <div className='textBottomContents'>
                                        <h1>The Ban Phai area</h1>
                                        <p> has long been celebrated for its silk weaving
                                            craftsmanship, drawing tourists from far and wide to
                                            purchase these exquisite products. The unique designs
                                            and techniques passed down through generations
                                            among the silk weavers in Ban Phai district are a
                                            testament to the rich heritage of Thailand.
                                        </p>
                                    </div>
                                </div>
                                <div className='contentDetailBottom'>
                                    <p>Sericulture, the art of breeding silkworms, is an admired tradition in this region. It is
                                        customary for northeastern women to be skilled in nurturing these tiny creatures, which
                                        yield the precious silk that forms the foundation of our products.
                                    </p>
                                </div>
                            </div>
                        </section>
                        <section className='boxImageContent'>
                            <div className="containerBoxContentImg">
                                <div>
                                    <img src={mul} alt="" />
                                </div>
                                <div>
                                    <img src={mul2} alt="" />
                                </div>
                                <div>
                                    <img src={mul3} alt="" />
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            )}
        </>
    )
}

export default Heritage