import React, { useEffect, useState } from 'react';
import "../css/Educational.css";
import LoadingPage from '../components/LoadingPage';

//video
import videoCmt from "../assets/videos/CMTVDO.mp4";

//--- image
import banner from "../assets/imageEducational/Head Banner_1920x600px_Educational.webp";
import imageFactory from "../assets/imageEducational/Educational Institute-1.webp";
import imageFactory2 from "../assets/imageEducational/Educational Institute-2.webp";
import imageFactory3 from "../assets/imageEducational/Educational Institute-3.webp";
import imageFactory4 from "../assets/imageEducational/Educational Institute-4.webp";
import imageFactory5 from "../assets/imageEducational/Educational Institute-5.webp";
import imageFactory6 from "../assets/imageEducational/Educational Institute-6.webp";
import imageFactory7 from "../assets/imageEducational/Educational Institute-7.webp";
import imageGrid1 from "../assets/imageEducational/Educational Institute-8.webp";
import imageGrid2 from "../assets/imageEducational/Educational Institute-9.webp";
import imageGrid3 from "../assets/imageEducational/Educational Institute-10.webp";
import imageGrid4 from "../assets/imageEducational/Educational Institute-11.webp";
import imageGrid5 from "../assets/imageEducational/Educational Institute-12.webp";
import imageGrid6 from "../assets/imageEducational/Educational Institute-13.webp";



import play from "../assets/imageEducational/TU_VDO_Thumbnail.png";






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
        <div className='containerEducation'>
          <div className="bannerEvents">
            <img className='w-100' src={banner} alt="" />
          </div>
          <div className="contentFactory">
            <img src={imageFactory} alt="" className='animate-left' />
            <div className="textFactory animate-right">
              <h1>Factory Visit <br /> & Learning Journey</h1>
              <h3>19 SEPTEMBER, 2025</h3>
              <p>As part of this collaboration, Textile Design students and professors were invited to visit our factory in Khon Kaen, Ban Phai. During the visit, they had the opportunity to see the process behind our carpets up close.</p>
            </div>
          </div>
          <div className="bgEventtwo">
            <div className="containerEventtwo">
              <div className="textEventtwo animate-left">
                <p>The experience allowed them to connect classroom knowledge with real-world practices, gaining valuable insights into how traditional techniques and modern innovations work together to create world-class carpets.</p>
                <p>Beyond the technical process, the visit also highlighted our dedication to sustainability and community, offering students and professors a perspective of The Carpet Maker’s philosophy and values.</p>
              </div>
              <img src={imageFactory2} alt="" className='animate-right' />
            </div>
          </div>
          <div className='boxTreeimage'>
            <img className='w-100 animate-left' src={imageFactory3} alt="" />
            <img className='w-100' src={imageFactory4} alt="" />
            <img className='w-100 animate-right' src={imageFactory5} alt="" />
          </div>
          <div className='videoEducational'>
            {!isPlaying && (
              <>
                <img src={play} alt="Cover" className="cover-image" />
                <button className="play-button" onClick={handlePlayQvira}>▶</button>
              </>
            )}
            <video width={1024} id='video' loop controls style={{ display: isPlaying ? 'block' : 'none' }}>
              <source src={videoCmt} type='video/mp4' />
            </video>
          </div>

          <hr />

          <div className="contentCollaborative">
            <div className="boximageCollaborative">
              <img src={imageFactory6} alt="" className='animate-left' />
            </div>
            <div className="textCollaborative animate-right">
              <h1>COLLABORATIVE <br /> CIRCULAR DESIGN <br /> PROJECT WITH <br /> THAMMASAT <br /> UNIVERSITY</h1>
              <h3>19 MAY, 2025</h3>
              <p>The Carpet Maker Thailand proudly joined hands with the Textile Design Department, Thammasat University, to launch the Collaborative Circular Design Project. This initiative was born from our belief that yarn is more than just a material for carpets—it is a medium of infinite creative potential.</p>
            </div>
          </div>

          <div className="bgEventtwo">
            <div className="containerEventtwo">
              <div className="textEventtwo animate-left">
                <p>Through this project, talented Textile Design students were invited to reimagine yarn beyond its traditional use, exploring new applications that transform it into innovative and practical creations. From experimental textiles to functional art, the designs showcased how circular thinking can spark fresh perspectives and sustainable solutions.</p>
              </div>
              <img src={imageFactory7} alt="" className='animate-right' />
            </div>
          </div>

          <div className="textCreativity">
            <h1>For The Carpet Maker, <br /> supporting young designers is not <br /> only about nurturing creativity</h1>
            <p>but also about encouraging a circular mindset—where materials are valued, reimagined, <br /> and given new life. By empowering the next generation, we aim to inspire bold ideas <br /> that bridge tradition, innovation, and sustainability.</p>
          </div>

          <div className="coontainerImageGrid">
            <div className="imageGridbox">
              <img src={imageGrid1} alt="" />
            </div>
            <div className="imageGridbox">
              <img src={imageGrid2} alt="" />
            </div>
            <div className="imageGridbox">
              <img src={imageGrid3} alt="" />
            </div>
            <div className="imageGridbox">
              <img src={imageGrid4} alt="" />
            </div>
            <div className="imageGridbox">
              <img src={imageGrid5} alt="" />
            </div>
            <div className="imageGridbox">
              <img src={imageGrid6} alt="" />
            </div>
          </div>


          <div className="textFooter">
            <p>We are honored to collaborate with Thammasat University and to witness how <br /> imagination, when paired with the right materials, can truly have no limits. <br /> This project reaffirms our ongoing commitment to craftsmanship, innovation, <br /> and a more sustainable future for design.</p>
          </div>

          <hr />

        </div>
      )}
    </>
  )
}

export default Educational