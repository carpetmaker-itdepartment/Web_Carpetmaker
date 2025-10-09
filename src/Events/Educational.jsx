import React, { useEffect, useState } from 'react';
import "../css/Educational.css";
import LoadingPage from '../components/LoadingPage';

//--- image
import banner from "../assets/imageEducational/Head Banner_1920x600px_Educational.webp";
import imageFactory from "../assets/imageEducational/Educational Institute-1.webp";
import imageFactory2 from "../assets/imageEducational/Educational Institute-2.webp";



function Educational() {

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
        <div className='containerEducation'>
          <div className="bannerEvents">
            <img className='w-100' src={banner} alt="" />
          </div>
          <div className="contentFactory">
            <img src={imageFactory} alt="" />
            <div className="textFactory">
              <h1>Factory Visit <br /> & Learning Journey</h1>
              <h3>19 SEPTEMBER, 2025</h3>
              <p>As part of this collaboration, Textile Design students and professors were invited to visit our factory in Khon Kaen, Ban Phai. During the visit, they had the opportunity to see the process behind our carpets up close.</p>
            </div>
          </div>
          <div className="bgEventtwo">
            <div className="containerEventtwo">
              <div className="textEventtwo">
                <p>The experience allowed them to connect classroom knowledge with real-world practices, gaining valuable insights into how traditional techniques and modern innovations work together to create world-class carpets.</p>
                <p>Beyond the technical process, the visit also highlighted our dedication to sustainability and community, offering students and professors a perspective of The Carpet Maker’s philosophy and values.</p>
              </div>
              <img src={imageFactory2} alt="" />
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Educational