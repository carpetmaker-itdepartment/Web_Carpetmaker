import React, { useEffect, useState } from 'react';
import "../css/Communitysupport.css";
import LoadingPage from '../components/LoadingPage';

//---- image community ---
import banner from "../assets/imageCommunitysupport/Banner.webp";
import romyen from "../assets/imageCommunitysupport/Community Support-1.webp";
import whatonce from "../assets/imageCommunitysupport/Community Support-2.webp";
import imagefinal1 from "../assets/imageCommunitysupport/Community Support-3.webp";
import imagefinal2 from "../assets/imageCommunitysupport/Community Support-4.webp";




function Communitysupport() {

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
        {isLoading ?(
            <LoadingPage/>
        ):(
            <div className='Events'>
                <section className='contentEvents'>
                    <div className='containerEventsCommu'>
                        <div className="bannerEvents">
                            <img className='w-100' src={banner} alt="" />
                        </div>
                        <div className='containerAllEvent'>
                            <div className='text-weaving'>
                                <h1>Weaving Opportunities, Sustaining Lives</h1>
                            </div>
                            <div className="contentsRomyen">
                                <div className="boxImageRomyen animate-right">
                                    <img src={romyen} alt="" />
                                </div>
                                <div className="textRomyen animate-left">
                                    <h1>The Carpet Maker <br/> joins hands with <br/> Romyen Group</h1>
                                    <p>to empower informal workers, seniors, <br/> single mothers, and the unemployed <br/> through the vision of Upcycling for <br/> livelihood and sustainability.</p>
                                </div>
                            </div>
                            
                            <div className='BgWhat'>
                                <div className="whatonce animate-left">
                                    <div className="textWhatonce">
                                        <h1>What once was Surplus Yarn from carpet production is now reborn as vibrant, </h1>
                                        <p>handcrafted keychains and crochet bags <br/> — designs that follow global color trends <br/> and win the hearts of both Thai and <br/> international customers.</p>
                                    </div>
                                    <div className="boximageWhatonce">
                                        <img src={whatonce} alt="" />
                                    </div>
                                </div>
                            </div>

                            <div className="textCollaboration animate-right">
                                <h1>This collaboration <br/> is more than just recycling materials.</h1>
                                <p>It’s about turning leftovers into livelihoods, sparking creativity, <br /> and weaving resilience into the very fabric of the community.</p>
                            </div>

                            <div className="eventcommuFinal animate-left">
                                <img src={imagefinal1} alt="" />
                                <img src={imagefinal2} alt="" />
                            </div>
                            
                            <hr />

                        </div>
                    </div>
                </section>
            </div>
        )}
    </>
  )
}

export default Communitysupport