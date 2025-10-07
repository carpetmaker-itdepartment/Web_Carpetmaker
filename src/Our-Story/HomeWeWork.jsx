import React, { useEffect, useState } from 'react';
import banner from "../assets/image/HowWeWork_Head-Banner.png";
import "../css/HomeWeWork.css";
import homwework1 from "../assets/image/CMT_HowWeWork_1.png";
import homwework2 from "../assets/image/CMT_HowWeWork_2.png";
import homwework3 from "../assets/image/CMT_HowWeWork_3.png";
import dyelap from "../assets/image/Carpetmaker_DyeLap.png";
import yarnColor from "../assets/image/Carpetmaker_YarnColors.png";
import expert from "../assets/image/Carving_ExpertTeam.png";
import imgGroup from "../assets/image/Group221.png";
import LoadingPage from '../components/LoadingPage';
import opening from "../assets/image/HowWeWork_OpeningWords.png";




function HomeWeWork() {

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
        <div className="homeWework">
          <section className='ourstory'>
            <div className="content-title">
              <div className="how-we-work">
                <img src={banner} alt="" />
              </div>
            </div>
            <div className="contents1">
              <p>At The Carpet Maker, we turn your vision into reality.</p>
            </div>
            <hr className='lineHr' />
            <div className="contents2">
              <img src={opening} alt="" />
            </div>
            <div className="contents3">
              <div className="contentsImage">
                <div>
                  <img src={homwework1} alt="" />
                </div>
                <div>
                  <img src={homwework2} alt="" />
                </div>
                <div>
                  <img src={homwework3} alt="" />
                </div>
              </div>
            </div>
            <div className="contents4">
              <div className="contentsImage1">
                <div>
                  <img src={dyelap} alt="" />
                </div>
                <div>
                  <img src={yarnColor} alt="" />
                </div>
              </div>
              <div className="textContents4">
                <p>Whether it’s a unique pattern or a complex design, <br /> our advanced dyeing process in our lab ensures unlimited color possibilities,</p>
                <h1>bringing your imagination to life.</h1>
              </div>
            </div>
            <div className="contents5">
              <div className="cardImg">
                <img className='card-img-left' src={expert} alt="" />
                <div className="card-body">
                  <h5 className="card-title">Our expert team,</h5>
                  <p className="card-text">with over 30 years of experience in tufting, meticulously
                    crafts each piece to the highest standards.
                    We pride ourselves on our exceptional craftsmanship
                    and dedication to quality, ensuring that every project
                    is a masterpiece.</p>
                </div>
              </div>
            </div>
            <div className="contents6">
              <div className='groupContents6'>
                <div className="titleContents6">
                  <h1>Let us help you <br /> start your project today</h1>
                  <p>and experience the artistry of <br /> The Carpet Maker.</p>
                </div>
                <div>
                  <img src={imgGroup} alt="" />
                </div>
              </div>
            </div>
          </section>
        </div>
      )}
    </>
  )
}

export default HomeWeWork