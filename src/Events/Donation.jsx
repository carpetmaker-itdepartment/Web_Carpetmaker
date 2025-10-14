import React, { useEffect, useState } from 'react';
import "../css/Donation.css";
import LoadingPage from '../components/LoadingPage';

//=== image ===
import banner from "../assets/imageDonation/Head Banner_1920x600px_Donation.webp";
import donation1 from "../assets/imageDonation/Donation-1.webp";
import donation2 from "../assets/imageDonation/Donation-2.webp";
import donation3 from "../assets/imageDonation/Donation-3.webp";
import donation4 from "../assets/imageDonation/Donation-4.webp";
import donation5 from "../assets/imageDonation/Donation-5.webp";
import donation6 from "../assets/imageDonation/Donation-6.webp";






function Donation() {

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
        <div className='containerDonation'>
          <div className="bannerDonation">
            <img src={banner} className='w-100' alt="" />
          </div>
          <div className="textHero">
            <h1>SUPPORTING OUR SOLDIERS WITH Q-VIRA MASKS</h1>
          </div>

          <div className="contentKhonkaen">
            <img src={donation1} alt="" className='animate-left' />
            <div className="textKhonkaen animate-right">
              <h1>8 AUGUST, 2025 <br /> - KHON KAEN </h1>
              <p>The Carpet Maker Thailand proudly <br /> donated 5,000 Q-VIRA antiviral <br /> protective masks, valued at <br /> 500,000 THB, to Khon Kaen Province.</p>
            </div>
          </div>

          <div className="bgEventtwo">
            <div className="containerInitiative">
              <div className="textInitiative animate-left">
                <h1>This initiative reflects <br /> our ongoing  commitment <br /> to safeguarding <br /> communities across <br /> Thailand,</h1>
                <p>providing essential protection to those who continue to serve and support the public in their daily lives.</p>
              </div>
              <img src={donation2} alt="" className='animate-right' />
            </div>
          </div>

          <div className='boxIntiativeimage'>
            <img className='w-100 animate-left' src={donation3} alt="" />
            <img className='w-100 animate-right' src={donation4} alt="" />
          </div>

          <hr />


          <div className="contentKhonkaen">
            <img src={donation5} alt="" className='animate-left' />
            <div className="textKhonkaen animate-right">
              <h1>13 AUGUST, 2025 <br /> - BANGKOK</h1>
              <p>Continuing this mission, The Carpet Maker Thailand <br /> extended our support to the nation’s defenders by <br /> donating 1,000 Q-VIRA antiviral protective masks, <br /> valued at 100,000 THB, to the brave soldiers <br /> stationed at the border of Thailand. These frontline <br /> protectors dedicate their lives to the safety and <br /> stability of our country, and we hope these masks <br /> will serve as an added shield as they carry out their vital duties.</p>
            </div>
          </div>


          <div className="bgEventtwo">
            <div className="containerInitiative">
              <div className="textInitiative animate-left">
                <h1>For over three decades,</h1>
                <p>The Carpet Maker Thailand has been deeply rooted in Thai heritage and craftsmanship. We believe that contributing to society and standing by those who safeguard our nation is not only our responsibility but also our honor.</p>
              </div>
              <img src={donation6} alt="" className='animate-right' />
            </div>
          </div>

          <div className="textCreativity">
            <h1>We extend our deepest gratitude <br /> and encouragement</h1>
            <p>to both the soldiers at the border and the communities of Khon Kaen. May these Q-VIRA<br />protective masks protect them, just as they protect us, with courage, sacrifice, and devotion.</p>
          </div>
          
          <hr />
          
        </div>
      )}
    </>
  )
}

export default Donation